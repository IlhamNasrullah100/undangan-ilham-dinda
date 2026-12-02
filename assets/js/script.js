const opening = document.getElementById('opening');
const openBtn = document.getElementById('openBtn');
const music = document.getElementById('music');
const musicBtn = document.getElementById('musicBtn');
let playing = false;

openBtn.addEventListener('click', async () => {
  try {
    await music.play();
    playing = true;
    musicBtn.classList.add('show');
    musicBtn.textContent = '♫';
    musicBtn.setAttribute('aria-label', 'Matikan musik');
  } catch (e) {
    musicBtn.classList.add('show');
  }
  opening.classList.add('hide');
  document.body.style.overflow = 'auto';
});
musicBtn.addEventListener('click', async () => {
  if (playing) {
    music.pause();
    playing = false;
    musicBtn.textContent = '♪';
    musicBtn.setAttribute('aria-label', 'Putar musik');
  } else {
    try {
      await music.play();
      playing = true;
      musicBtn.textContent = '♫';
      musicBtn.setAttribute('aria-label', 'Matikan musik');
    } catch (e) {}
  }
});
document.body.style.overflow = 'hidden';
