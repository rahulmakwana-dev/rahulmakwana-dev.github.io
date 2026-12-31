// Mobile menu
const menuBtn = document.getElementById('menuBtn');
const menu = document.getElementById('menu');
const setMenu = open => {
  menu.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', String(open));
  menuBtn.textContent = open ? 'Close' : 'Menu';
};
menuBtn.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && menu.classList.contains('open')) { setMenu(false); menuBtn.focus(); }
});
document.addEventListener('click', e => {
  if (menu.classList.contains('open') && !e.target.closest('.nav')) setMenu(false);
});

// Mark the section being read in the menu
const links = new Map([...menu.querySelectorAll('a')].map(a => [a.hash.slice(1), a]));
const spy = new IntersectionObserver(entries => {
  entries.forEach(e => {
    const link = links.get(e.target.id);
    if (e.isIntersecting) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  });
}, { rootMargin: '-45% 0px -54% 0px' });
links.forEach((_, id) => spy.observe(document.getElementById(id)));

// Copy email address (the button only shows where copying is supported)
const copyBtn = document.getElementById('copyBtn');
if (navigator.clipboard) {
  copyBtn.hidden = false;
  let timer;
  copyBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(copyBtn.dataset.email);
      copyBtn.textContent = 'Address copied';
    } catch {
      copyBtn.textContent = "Couldn't copy, please select it above";
    }
    clearTimeout(timer);
    timer = setTimeout(() => { copyBtn.textContent = 'Copy address'; }, 2500);
  });
}
