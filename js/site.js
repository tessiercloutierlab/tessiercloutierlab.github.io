// Moving pictures: each one plays only while it is on screen, has a pause button,
// and stays still for visitors who asked their device to reduce motion or save data.
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var saveData = !!(navigator.connection && navigator.connection.saveData);
  // Button wording follows the page language (the French page is in /fr/).
  var french = (document.documentElement.lang || '').toLowerCase().indexOf('fr') === 0;
  var words = french
    ? { play: 'Lecture', pause: 'Pause', playLabel: "Lire l'animation", pauseLabel: "Mettre l'animation en pause" }
    : { play: 'Play', pause: 'Pause', playLabel: 'Play animation', pauseLabel: 'Pause animation' };

  document.querySelectorAll('[data-loop]').forEach(function (wrap) {
    var video = wrap.querySelector('video');
    var button = wrap.querySelector('.motion-toggle');
    if (!video || !button) return;
    var label = button.querySelector('.motion-toggle__label');
    var stopped = reduce.matches || saveData; // the visitor's choice; starts as the device's
    var onScreen = false;

    function show() {
      var playing = !video.paused;
      button.dataset.state = playing ? 'playing' : 'paused';
      button.setAttribute('aria-label', playing ? words.pauseLabel : words.playLabel);
      if (label) label.textContent = playing ? words.pause : words.play;
    }
    function apply() {
      if (!stopped && onScreen) {
        var p = video.play();
        if (p && p.catch) p.catch(function () {});
      } else {
        video.pause();
      }
    }

    button.addEventListener('click', function () {
      stopped = !video.paused;
      apply();
    });
    video.addEventListener('play', show);
    video.addEventListener('pause', show);

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        onScreen = entries[0].isIntersecting;
        apply();
      }, { threshold: 0.2 }).observe(wrap);
    } else {
      onScreen = true;
      apply();
    }
    show();
  });
})();
