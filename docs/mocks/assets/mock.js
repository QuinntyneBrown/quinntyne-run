/* Mock chrome only: ?chrome=0 hides the mock bar, and the product's buttons step between mocks. */
(function () {
  var root = document.documentElement;
  if (new URLSearchParams(location.search).get('chrome') === '0') root.dataset.chrome = 'off';

  var screen = (document.querySelector('meta[name="mock:screen"]') || {}).content;
  var kind = (document.querySelector('meta[name="mock:kind"]') || {}).content;
  var everywhere = { 'Settings': 'pages/settings/default', 'Trophy case': 'pages/trophy-case/default' };
  var byScreen = {
    'connect-band': {
      'Connect band': 'pages/connect-band/connecting', 'Use a simulated band': 'pages/connect-band/simulated',
      'Search every nearby device': 'pages/connect-band/connecting', 'Cancel': 'pages/connect-band/default',
      'Disconnect': 'pages/connect-band/default', 'Choose a course': 'pages/choose-course/default'
    },
    'choose-course': { 'Race this course': 'pages/race/line', 'Back to your band': 'pages/connect-band/connected' },
    'race': {
      'I’m ready': 'pages/race/countdown', 'Sound': 'dialogs/sound/default', 'Leave race': 'pages/choose-course/default',
      'Chase': 'pages/race/default', 'Side': 'pages/race/side', 'Sky': 'pages/race/sky'
    },
    'sound': { 'Done': 'pages/race/default', 'Close': 'pages/race/default' },
    'race-over': { 'Race again': 'pages/race/line', 'Choose a course': 'pages/choose-course/default' },
    'settings': { 'Done': 'pages/choose-course/default' },
    'trophy-case': { 'Done': 'pages/choose-course/default', 'Back': 'pages/choose-course/default' }
  };

  function go(path) {
    location.href = '../../' + path + '.html' + (root.dataset.chrome === 'off' ? '?chrome=0' : '');
  }
  document.addEventListener('click', function (event) {
    if (event.target.closest('[data-chrome-toggle]')) { root.dataset.chrome = 'off'; return; }
    var button = event.target.closest('button');
    if (!button || button.disabled || button.closest('.mock-bar')) return;
    event.preventDefault();
    var course = button.classList.contains('course');
    var name = course ? 'Race this course' : (button.getAttribute('aria-label') || button.textContent).replace(/\s+/g, ' ').trim();
    if (name.indexOf('Trophy case') === 0) name = 'Trophy case';
    var target = (byScreen[screen] || {})[name] || everywhere[name];
    if (target) go(target);
  });
  document.addEventListener('submit', function (event) { event.preventDefault(); });
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && kind === 'dialog') go('pages/race/default');
  });
})();
