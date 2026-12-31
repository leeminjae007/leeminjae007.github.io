// Keep a reader's place and open summaries when changing languages.
const links = [...document.querySelectorAll('.bar nav a')];
const sections = links.map(a => document.querySelector(a.hash));
const language = document.querySelector('#language');
const other = new URL(language.href);
const buttons = [...document.querySelectorAll('button[aria-controls]')];

function expand(button, open) {
  document.getElementById(button.getAttribute('aria-controls')).hidden = !open;
  button.setAttribute('aria-expanded', String(open));
}
const requested = new URLSearchParams(location.search).get('show')?.split(',') || [];
for (const button of buttons) {
  if (requested.includes(button.closest('article').id)) expand(button, true);
  button.addEventListener('click', () => {
    expand(button, button.getAttribute('aria-expanded') !== 'true');
    setPosition();
  });
}

const landmarks = [...document.querySelectorAll('main > section, .paper')];
function setPosition() {
  const threshold = document.querySelector('header').offsetHeight + 55;
  const reachedEnd = Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight - 3;
  const index = reachedEnd ? links.length - 1 : Math.max(0, sections.findLastIndex(el => el.getBoundingClientRect().top <= threshold));
  links.forEach((a, i) => {
    if (index === i) a.setAttribute('aria-current', 'location');
    else a.removeAttribute('aria-current');
  });
  const here = landmarks.findLast(el => el.getBoundingClientRect().top <= threshold - 20);
  const open = buttons.filter(btn => btn.getAttribute('aria-expanded') === 'true').map(btn => btn.closest('article').id);
  other.search = open.length ? '?show=' + open.join(',') : '';
  other.hash = reachedEnd ? 'projects' : here && here.id !== 'about' ? here.id : '';
  if (language.href !== other.href) language.href = other.href;
}
let ticking = false;
function update() {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => { setPosition(); ticking = false; });
}
addEventListener('scroll', update, {passive: true});
addEventListener('resize', update);
addEventListener('pageshow', update);
setPosition();
