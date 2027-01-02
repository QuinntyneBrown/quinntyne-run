#Requires -Version 7
# Build the last commit and install it on this Windows computer at https://run.local. scripts/deploy-local does it on a Mac.
#   npm run deploy:local               install or update. Does nothing when this commit is already deployed
#   npm run deploy:local -- --force    deploy again anyway
#   npm run remove:local               take run.local off this computer
# It uses the certificate authority that this computer already trusts for Tutti, and leaves Tutti's gateway alone.
# Only the hosts file needs an administrator: Windows asks once at the first install and once at removal.
param([switch]$Force, [switch]$Remove)
$ErrorActionPreference = 'Stop'
$PSNativeCommandUseErrorActionPreference = $true

$repo = Split-Path $PSScriptRoot
$site = 'run.local'
$address = '127.0.0.2'
$dest = Join-Path $env:LOCALAPPDATA 'Quinntyne Run'
$tls = Join-Path $dest 'tls'
$tuttiTls = Join-Path $env:LOCALAPPDATA 'Tutti\tls'
$task = 'Quinntyne Run'
$hosts = Join-Path $env:SystemRoot 'System32\drivers\etc\hosts'
$entry = "$address $site # Added by Quinntyne Run"

function Say($text) { Write-Host "deploy-local: $text" }
function Get-Deployed { try { "$(Invoke-RestMethod "https://$site/version.txt" -TimeoutSec 5)".Trim() } catch { '' } }
# The installed build is served whole: a file of each kind, for an old server may not know a new kind.
function Test-Served {
    foreach ($kind in Get-ChildItem "$dest\wwwroot" -Recurse -File | Group-Object Extension) {
        $path = [IO.Path]::GetRelativePath("$dest\wwwroot", $kind.Group[0].FullName).Replace('\', '/')
        try { [void](Invoke-WebRequest "https://$site/$path" -Method Head -TimeoutSec 5) } catch { return $false }
    }
    return $true
}
# Stopping the task ends only its console window's process, and the server itself would go on with its old files.
function Stop-Server {
    Stop-ScheduledTask $task
    Get-CimInstance Win32_Process -Filter "Name='node.exe'" |
        Where-Object { $_.CommandLine -and $_.CommandLine.Contains("$dest\serve-windows.mjs") } |
        ForEach-Object { Stop-Process -Id $_.ProcessId -Force -Confirm:$false }
}
function Test-Entry { (Get-Content $hosts) -contains $entry }
# Runs as administrator, after Windows has asked.
function Invoke-Elevated($script) {
    $encoded = [Convert]::ToBase64String([Text.Encoding]::Unicode.GetBytes("`$ErrorActionPreference='Stop'; $script"))
    $p = Start-Process pwsh -Verb RunAs -WindowStyle Hidden -Wait -PassThru -ArgumentList '-NoProfile', '-EncodedCommand', $encoded
    if ($p.ExitCode) { throw 'The hosts file could not be changed' }
}
# Deletes the link to node_modules by itself, so that nothing follows it into the repository.
function Remove-Stage {
    $link = Join-Path $stage 'src\node_modules'
    if (Test-Path $link) { [IO.Directory]::Delete($link, $false) }
    if (Test-Path $stage) { Remove-Item $stage -Recurse -Force }
}
# A certificate for run.local, signed by Tutti's authority. Returns whether a new one was made.
function Update-Certificate {
    $certFile = Join-Path $tls "$site.pem"
    $keyFile = Join-Path $tls "$site-key.pem"
    $ca = [Security.Cryptography.X509Certificates.X509Certificate2]::CreateFromPemFile("$tuttiTls\ca.pem", "$tuttiTls\ca-key.pem")
    if ((Test-Path $certFile) -and (Test-Path $keyFile)) {
        $old = [Security.Cryptography.X509Certificates.X509Certificate2]::CreateFromPem((Get-Content $certFile -Raw))
        $chain = [Security.Cryptography.X509Certificates.X509Chain]::new()
        $chain.ChainPolicy.RevocationMode = 'NoCheck'
        $chain.ChainPolicy.TrustMode = 'CustomRootTrust'
        [void]$chain.ChainPolicy.CustomTrustStore.Add($ca)
        if ($old.NotAfter -gt (Get-Date).AddDays(30) -and $chain.Build($old)) { return $false }
    }
    $key = [Security.Cryptography.RSA]::Create(2048)
    $request = [Security.Cryptography.X509Certificates.CertificateRequest]::new("CN=$site", $key, 'SHA256', [Security.Cryptography.RSASignaturePadding]::Pkcs1)
    $names = [Security.Cryptography.X509Certificates.SubjectAlternativeNameBuilder]::new()
    $names.AddDnsName($site)
    $use = [Security.Cryptography.OidCollection]::new()
    [void]$use.Add([Security.Cryptography.Oid]::new('1.3.6.1.5.5.7.3.1')) # a web server
    $request.CertificateExtensions.Add($names.Build())
    $request.CertificateExtensions.Add([Security.Cryptography.X509Certificates.X509EnhancedKeyUsageExtension]::new($use, $false))
    $request.CertificateExtensions.Add([Security.Cryptography.X509Certificates.X509BasicConstraintsExtension]::new($false, $false, 0, $false))
    $request.CertificateExtensions.Add([Security.Cryptography.X509Certificates.X509KeyUsageExtension]::new('DigitalSignature, KeyEncipherment', $true))
    $serial = [Security.Cryptography.RandomNumberGenerator]::GetBytes(16)
    $serial[0] = ($serial[0] -band 0x7F) -bor 1
    $now = [DateTimeOffset]::UtcNow
    $cert = $request.Create($ca, $now.AddMinutes(-5), $now.AddDays(820), $serial)
    New-Item -ItemType Directory -Force $tls | Out-Null
    Set-Content $keyFile $key.ExportPkcs8PrivateKeyPem()
    Set-Content $certFile $cert.ExportCertificatePem()
    return $true
}

if ($Remove) {
    if (Test-Entry) { Invoke-Elevated "Set-Content '$hosts' @(Get-Content '$hosts' | Where-Object { `$_ -ne '$entry' })" }
    if (Get-ScheduledTask $task -ErrorAction Ignore) { Stop-Server; Unregister-ScheduledTask $task -Confirm:$false }
    if (Test-Path $dest) { Remove-Item $dest -Recurse -Force }
    Say "https://$site is removed"
    exit 0
}

if (-not (Test-Path "$tuttiTls\ca-key.pem")) { throw "Tutti's local certificate authority is not installed on this computer" }

# One deploy at a time. A second one waits, then finds its commit deployed or deploys it.
$lock = [Threading.Mutex]::new($false, 'Local\QuinntyneRunDeploy')
try { [void]$lock.WaitOne() } catch [Threading.AbandonedMutexException] { }
Set-Location $repo
$commit = git rev-parse HEAD
if (-not $Force -and (Get-Deployed) -eq $commit -and (Test-Served)) { Say "$commit is already deployed"; exit 0 }

# Build exactly what is committed, away from the working tree.
$stage = Join-Path $dest 'build'
Remove-Stage
try {
    New-Item -ItemType Directory -Force "$stage\src" | Out-Null
    git archive -o "$stage\src.tar" $commit
    & "$env:SystemRoot\System32\tar.exe" -xf "$stage\src.tar" -C "$stage\src"
    try { npm ls --silent *> $null } catch { npm ci --no-audit --no-fund }
    New-Item -ItemType Junction "$stage\src\node_modules" -Target "$repo\node_modules" | Out-Null
    Say "building $commit"
    Push-Location "$stage\src"
    try { npm run --silent build -- --logLevel warn } finally { Pop-Location }
    Set-Content "$stage\src\dist\version.txt" $commit -NoNewline

    if (Test-Path "$dest\wwwroot.old") { Remove-Item "$dest\wwwroot.old" -Recurse -Force }
    if (Test-Path "$dest\wwwroot") { Move-Item "$dest\wwwroot" "$dest\wwwroot.old" }
    Move-Item "$stage\src\dist" "$dest\wwwroot"
    if (Test-Path "$dest\wwwroot.old") { Remove-Item "$dest\wwwroot.old" -Recurse -Force }

    # The server reads the build from disk, so it restarts only when its own files or the certificate change.
    $restart = Update-Certificate
    foreach ($file in "$stage\src\scripts\lib\route.mjs", "$PSScriptRoot\lib\serve-windows.mjs") {
        $installed = Join-Path $dest (Split-Path $file -Leaf)
        if (-not (Test-Path $installed) -or (Get-FileHash $file).Hash -ne (Get-FileHash $installed).Hash) {
            Copy-Item $file $installed
            $restart = $true
        }
    }
} finally { Remove-Stage }

# The server starts when this person signs in, without a window.
if (-not (Get-ScheduledTask $task -ErrorAction Ignore)) {
    $user = [Security.Principal.WindowsIdentity]::GetCurrent().Name
    $node = (Get-Command node.exe).Source
    Register-ScheduledTask $task `
        -Action (New-ScheduledTaskAction -Execute "$env:SystemRoot\System32\conhost.exe" -Argument "--headless `"$node`" `"$dest\serve-windows.mjs`"") `
        -Trigger (New-ScheduledTaskTrigger -AtLogOn -User $user) `
        -Principal (New-ScheduledTaskPrincipal -UserId $user -LogonType Interactive -RunLevel Limited) `
        -Settings (New-ScheduledTaskSettingsSet -ExecutionTimeLimit 0 -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries -RestartCount 3 -RestartInterval (New-TimeSpan -Minutes 1)) | Out-Null
}
# An old server answers too, but not for every file.
if ($restart -or ((Get-Deployed) -and -not (Test-Served))) { Stop-Server }
if ((Get-ScheduledTask $task).State -ne 'Running') { Start-ScheduledTask $task }

# The name: run.local is this computer, and only this computer.
if (-not (Test-Entry)) {
    Say 'Windows will ask for permission to add run.local to the hosts file'
    Invoke-Elevated "[IO.File]::AppendAllText('$hosts', [Environment]::NewLine + '$entry' + [Environment]::NewLine); ipconfig /flushdns"
}

# From now on each commit on main deploys itself.
git config core.hooksPath .githooks

foreach ($i in 1..30) {
    if ((Get-Deployed) -eq $commit -and (Test-Served)) { Say "https://$site is up ($commit)"; exit 0 }
    Start-Sleep 1
}
throw "https://$site did not answer with all of $commit"
