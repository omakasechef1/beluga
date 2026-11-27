// Cover/play overlay for the presentation film. Native controls and
// HTTP range requests handle scrubbing; this script only shows and hides
// the black-and-white cover and play/replay button.
(function () {
  const film = document.getElementById('presentation-film');
  const button = document.querySelector('.film-play');
  const cover = document.querySelector('.film-cover-image');
  if (!film || !button) return;

  const label = button.lastElementChild;
  const playLabel = 'Play presentation film';
  const replayLabel = 'Replay presentation film';
  const playAria = 'Play Sphere to Dyson presentation film';
  const replayAria = 'Replay Sphere to Dyson presentation film';

  function setIdle(isReplay) {
    button.hidden = false;
    button.disabled = false;
    button.setAttribute('aria-label', isReplay ? replayAria : playAria);
    if (label) label.textContent = isReplay ? replayLabel : playLabel;
    if (cover) cover.hidden = false;
    film.inert = true;
  }

  function setPlaying() {
    button.hidden = true;
    if (cover) cover.hidden = true;
    film.inert = false;
  }

  async function start() {
    button.disabled = true;
    try {
      if (film.ended || film.currentTime > 0 && film.paused && film.currentTime >= (film.duration || Infinity)) {
        film.currentTime = 0;
      }
      setPlaying();
      await film.play();
    } catch (error) {
      setIdle(false);
      if (label) label.textContent = 'Could not load film · tap to retry';
    } finally {
      button.disabled = false;
    }
  }

  button.addEventListener('click', start);
  if (cover) cover.addEventListener('click', start);
  film.addEventListener('play', setPlaying);
  film.addEventListener('ended', () => {
    setIdle(true);
    try { film.currentTime = 0; } catch (error) {}
  });
  setIdle(false);
})();
