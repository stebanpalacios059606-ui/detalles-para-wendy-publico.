const openBtn = document.getElementById('openBtn');
const gift = document.getElementById('gift');

openBtn.addEventListener('click', () => {
  gift.hidden = false;
  openBtn.hidden = true;
  gift.scrollIntoView({ behavior: 'smooth', block: 'start' });
});