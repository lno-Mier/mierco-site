// Root "/" language redirect (FR-12): saved choice → browser language → English.
// Without JavaScript the page shows plain links to /kk/, /ru/ and /en/.
(function () {
  'use strict';
  var supported = ['kk', 'ru', 'en'];
  var chosen = null;

  try {
    var saved = localStorage.getItem('lang');
    if (saved && supported.indexOf(saved) !== -1) chosen = saved;
  } catch (e) {
    /* storage blocked */
  }

  if (!chosen) {
    var tags = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language];
    for (var i = 0; i < tags.length; i++) {
      var base = String(tags[i] || '').toLowerCase().split('-')[0];
      if (base === 'kz') base = 'kk';
      if (supported.indexOf(base) !== -1) {
        chosen = base;
        break;
      }
    }
  }

  window.location.replace('/' + (chosen || 'en') + '/');
})();
