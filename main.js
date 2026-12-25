const root = document.documentElement;
const header = document.querySelector('.mast');
const menu = document.querySelector('.menu');
const links = [...document.querySelectorAll('nav a')];
const sections = links.map(link => document.querySelector(link.hash));
const navigation = [...links, document.querySelector('.contact-link')];
const languages = document.querySelectorAll('.languages button');
const translated = [...document.querySelectorAll('[data-az], [data-label]')].map(el => {
  let attr;
  if (el.hasAttribute('data-label')) attr = 'aria-label';
  else if (el.matches('meta')) attr = 'content';
  else if (el.matches('img')) attr = 'alt';
  return {el, attr, en: attr ? el.getAttribute(attr) : el.textContent, az: el.dataset.az ?? el.dataset.label};
});
const delay = document.querySelector('#delay');
const output = document.querySelector('output');

function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  header.classList.toggle('open', open);
}
menu.addEventListener('click', () => setMenu(!header.classList.contains('open')));
document.addEventListener('click', e => {
  if (!menu.contains(e.target) && header.classList.contains('open')) setMenu(false);
});
matchMedia('(max-width: 960px)').addEventListener('change', () => setMenu(false));
header.addEventListener('focusout', e => {
  if (!header.contains(e.relatedTarget)) setMenu(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && header.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});

function trackPage() {
  header.classList.toggle('scrolled', scrollY > 24);
  const atEnd = scrollY + innerHeight >= root.scrollHeight - 3;
  const current = atEnd ? sections.length - 1 :
    sections.findLastIndex(section => section.getBoundingClientRect().top < innerHeight * .36);
  for (const link of navigation) {
    const selected = sections[current]?.id === link.hash.slice(1);
    if (selected && !link.hasAttribute('aria-current')) link.setAttribute('aria-current', 'location');
    if (!selected && link.hasAttribute('aria-current')) link.removeAttribute('aria-current');
  }
}
window.addEventListener('scroll', trackPage, {passive:true});
window.addEventListener('resize', trackPage);

// Both views follow the same circular motion, seen at an angle.
// A 1200 ms simulated lap takes 4.8 seconds on screen.
const lap = 1200;
const radiansPerMs = 2 * Math.PI / lap;
const tilt = -6 * Math.PI / 180;
const comparison = document.querySelector('#model .comparison');
const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
const snapshots = document.getElementById('snapshots');
const last = document.getElementById('last');
const next = document.getElementById('next');
const gap = document.getElementById('gap');
const trail = document.getElementById('trail');
let frame = null;
let elapsed = lap * .75;
let packetPhase = .75;
let previousTime = null;
let inView = !('IntersectionObserver' in window);

function orbit(time) {
  const angle = time * radiansPerMs;
  const x = 260 * Math.cos(angle);
  const y = 76 * Math.sin(angle);
  const tangent = Math.atan2(76 * Math.cos(angle), -260 * Math.sin(angle));
  return {
    x: 320 + x * Math.cos(tilt) - y * Math.sin(tilt),
    y: 125 + x * Math.sin(tilt) + y * Math.cos(tilt),
    heading: (tangent + tilt) * 180 / Math.PI
  };
}
function place(marker, position) {
  marker.setAttribute('transform',
    `translate(${position.x} ${position.y}) rotate(${position.heading})`);
}
function drawComparison() {
  const interval = Number(delay.value);
  // A still frame near the end of a packet gap also explains the difference.
  const age = interval * (motionPreference.matches ? .9 : packetPhase);
  const received = elapsed - age;
  place(last, orbit(received));
  const predicted = orbit(received + age);
  place(next, predicted);
  snapshots.style.opacity = Math.min(1, interval / 75);
  gap.style.opacity = Math.min(1, interval / 75);
  if (!interval) return;

  const history = snapshots.children;
  for (let i = 0; i < history.length; i++) {
    place(history[i], orbit(received - (history.length - i) * interval));
  }

  // Keep the recent prediction trail continuous across packet and lap boundaries.
  const tail = orbit(elapsed - Math.min(270, interval * 2));
  trail.setAttribute('x1', tail.x);
  trail.setAttribute('y1', tail.y);
  trail.setAttribute('x2', predicted.x);
  trail.setAttribute('y2', predicted.y);
  gap.setAttribute('d', `M${tail.x} ${tail.y} A260 76 -6 0 1 ${predicted.x} ${predicted.y}`);
}
function tick(now) {
  const delta = Math.min(now - (previousTime ?? now), 64) / 4;
  previousTime = now;
  elapsed = (elapsed + delta) % lap;
  // Packet timing is independent of the lap, even for non-divisible delays.
  const interval = Number(delay.value);
  if (interval) packetPhase = (packetPhase + delta / interval) % 1;
  drawComparison();
  frame = requestAnimationFrame(tick);
}
function syncComparison() {
  if (inView && !document.hidden && !motionPreference.matches) {
    if (frame === null) frame = requestAnimationFrame(tick);
    return;
  }
  cancelAnimationFrame(frame);
  frame = null;
  previousTime = null;
  if (motionPreference.matches) drawComparison();
}
function updateDemo() {
  const ms = Number(delay.value);
  output.value = ms + ' ms';
  const unit = root.lang === 'az' ? ' millisaniyə' : ' milliseconds';
  const coincident = root.lang === 'az' ? ', mövqelər üst-üstə düşür' : ', positions coincide';
  delay.setAttribute('aria-valuetext', ms + unit + (ms === 0 ? coincident : ''));
  delay.style.setProperty('--progress', 100 * ms / delay.max + '%');
  // Resample both views at the same instant without restarting the loop.
  drawComparison();
}
delay.addEventListener('input', updateDemo);
motionPreference.addEventListener('change', syncComparison);
document.addEventListener('visibilitychange', syncComparison);

if ('IntersectionObserver' in window) {
  const visibility = new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    syncComparison();
  });
  visibility.observe(comparison);

  const reveal = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('arrived');
      reveal.unobserve(entry.target);
    }
  }, {threshold:.06});
  document.querySelectorAll('#model .kicker, #how, #model .lab').forEach(el => reveal.observe(el));
}
syncComparison();

function changeLanguage(lang) {
  root.lang = lang;
  for (const {el, attr, en, az} of translated) {
    const text = lang === 'az' ? az : en;
    if (attr) el.setAttribute(attr, text);
    else el.textContent = text;
  }
  languages.forEach(button => button.setAttribute('aria-pressed', String(button.lang === lang)));
  updateDemo();
  trackPage();
}
languages.forEach(button => button.addEventListener('click', () => {
  changeLanguage(button.lang);
  try { localStorage.setItem('netghost-language',button.lang); } catch {}
}));
let initialLang = 'en';
try { if (localStorage.getItem('netghost-language') === 'az') initialLang = 'az'; } catch {}
changeLanguage(initialLang);
