function toggleNav() {
  const nav = document.querySelector('.nav-list');
  const toggle = document.querySelector('.nav-toggle');
  const expanded = toggle.getAttribute('aria-expanded') === 'true';
  nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(!expanded));
}
