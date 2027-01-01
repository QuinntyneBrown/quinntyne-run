let audio: AudioContext | null = null;

/** Browsers allow sound only after a press, so call this from one. */
export function wakeSound(): void {
  audio ??= new AudioContext();
  void audio.resume();
}

export function beep(hertz: number, seconds: number): void {
  if (!audio || audio.state !== 'running') return;
  const tone = audio.createOscillator();
  const volume = audio.createGain();
  tone.frequency.value = hertz;
  tone.type = 'triangle';
  volume.gain.setValueAtTime(0.25, audio.currentTime);
  volume.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + seconds);
  tone.connect(volume).connect(audio.destination);
  tone.start();
  tone.stop(audio.currentTime + seconds);
}
