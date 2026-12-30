const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
}));
document.getElementById('year').textContent = new Date().getFullYear();
document.getElementById('contactForm').addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const message = `Hello THE SAIDI!%0AName: ${encodeURIComponent(data.get('name'))}%0AContact: ${encodeURIComponent(data.get('reply'))}%0AMessage: ${encodeURIComponent(data.get('message'))}`;
  window.open(`https://wa.me/254746279916?text=${message}`, '_blank', 'noopener');
});