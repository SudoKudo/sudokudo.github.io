// Progressive enhancement only: page content and links work without JavaScript.
(() => {
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('#site-nav');
  if (!toggle || !nav) return;
  const mobile = window.matchMedia('(max-width: 760px)');
  const indicator = toggle.querySelector('span');
  const close = () => {
    toggle.setAttribute('aria-expanded', 'false');
    toggle.firstChild.textContent = 'Menu ';
    if (indicator) indicator.textContent = '+';
  };
  const sync = () => { close(); toggle.hidden = !mobile.matches; };
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    toggle.firstChild.textContent = open ? 'Close ' : 'Menu ';
    if (indicator) indicator.textContent = open ? '−' : '+';
  });
  nav.addEventListener('click', event => { if (event.target.closest('a')) close(); });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') { close(); toggle.focus(); }
  });
  mobile.addEventListener('change', sync);
  document.documentElement.classList.add('nav-enhanced');
  sync();
})();
