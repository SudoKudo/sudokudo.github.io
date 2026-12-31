// Progressive enhancement only: page content and links work without JavaScript.
(() => {
  // Only the two static Featured pages have a destination. Ignore incoming
  // parameters and replace this entry so Back goes straight to the referring page.
  const section = document.currentScript?.dataset.section;
  if (section) {
    window.location.replace(section);
    return;
  }

  // Resolve the saved choice in the head before the page is painted.
  const key = 'portfolio-theme';
  const system = window.matchMedia('(prefers-color-scheme: dark)');
  const darkBar = document.querySelector('meta[name="theme-color"][media]');
  let preference = 'system';
  let picker;

  function applyTheme() {
    const dark = preference === 'dark' || (preference === 'system' && system.matches);
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    if (darkBar) darkBar.media = dark ? 'all' : 'not all';
    if (picker) {
      picker.value = preference;
      picker.title = 'Color theme: ' + picker.selectedOptions[0].text;
    }
  }

  function restoreTheme() {
    try {
      const stored = localStorage.getItem(key);
      preference = stored === 'dark' || stored === 'light' ? stored : 'system';
    } catch { /* Storage is optional. Keep the in-page choice. */ }
    applyTheme();
  }

  restoreTheme();
  system.addEventListener('change', applyTheme);
  window.addEventListener('storage', event => {
    if (event.key === key || event.key === null) restoreTheme();
  });
  window.addEventListener('pageshow', event => {
    if (event.persisted) restoreTheme();
  });
  document.addEventListener('DOMContentLoaded', () => {
    picker = document.querySelector('#theme');
    if (!picker) return;
    applyTheme();
    picker.closest('.theme-picker').hidden = false;
    picker.addEventListener('change', () => {
      preference = picker.value;
      applyTheme();
      try {
        if (preference === 'system') localStorage.removeItem(key);
        else localStorage.setItem(key, preference);
      } catch { /* Switching themes still works without storage. */ }
    });
  });
})();

document.addEventListener('DOMContentLoaded', () => {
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
});
