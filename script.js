const openBtn = document.getElementById('openBtn');
const gift = document.getElementById('gift');

openBtn.addEventListener('click', () => {
  gift.hidden = false;
  openBtn.hidden = true;
  gift.scrollIntoView({ behavior: 'smooth', block: 'start' });
});

// Pequeñas estrellas que suben suavemente por el fondo.
const starfield = document.createElement('div');
starfield.className = 'starfield';
starfield.setAttribute('aria-hidden', 'true');
document.body.prepend(starfield);

for (let i = 0; i < 24; i++) {
  const star = document.createElement('span');
  star.className = 'floating-star';
  star.textContent = i % 4 === 0 ? '✦' : '✧';
  star.style.left = (Math.random() * 100) + '%';
  star.style.setProperty('--size', (10 + Math.random() * 13) + 'px');
  star.style.setProperty('--duration', (7 + Math.random() * 8) + 's');
  star.style.setProperty('--delay', (-Math.random() * 14) + 's');
  star.style.setProperty('--drift', ((Math.random() * 100) - 50) + 'px');
  starfield.appendChild(star);
}
