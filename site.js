// Keep a reader's place when changing languages.
const links = [...document.querySelectorAll('.bar nav a')];
const sections = links.map(a => document.querySelector(a.hash));
const language = document.querySelector('#language');
const other = new URL(language.href);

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
