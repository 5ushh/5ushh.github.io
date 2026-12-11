const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Ticker: clone the group until the strip is wider than two screens,
// then scroll by exactly one group width so the loop has no seam or gap.
const tickerTrack = document.getElementById('tickerTrack');
function buildTicker(){
  const groups = tickerTrack.querySelectorAll('.ticker__group');
  groups.forEach((g, i) => { if (i > 0) g.remove(); });
  const first = tickerTrack.querySelector('.ticker__group');
  const groupWidth = first.getBoundingClientRect().width;
  if (!groupWidth) return;
  const copies = Math.max(2, Math.ceil((window.innerWidth * 2) / groupWidth) + 1);
  for (let i = 1; i < copies; i++){
    const clone = first.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    tickerTrack.appendChild(clone);
  }
  tickerTrack.style.setProperty('--ticker-shift', `-${groupWidth}px`);
  tickerTrack.style.setProperty('--ticker-speed', `${groupWidth / 55}s`); // ~55px per second
}
if (tickerTrack){
  document.fonts && document.fonts.ready ? document.fonts.ready.then(buildTicker) : buildTicker();
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(buildTicker, 200);
  });
}

// Typed roles in the hero
const typedEl = document.getElementById('typed');
const phrases = [
  'AI agents & LLM apps',
  'full-stack products',
  'data pipelines',
  'desktop apps with local LLMs',
  'things people actually use'
];
if (typedEl && !reduceMotion){
  let p = 0, c = phrases[0].length, deleting = true;
  function tick(){
    const word = phrases[p];
    typedEl.textContent = word.slice(0, c);
    let delay = deleting ? 40 : 75;
    if (deleting){
      c--;
      if (c < 0){ deleting = false; p = (p + 1) % phrases.length; c = 0; delay = 300; }
    } else {
      c++;
      if (c > phrases[p].length){ deleting = true; c = phrases[p].length; delay = 1800; }
    }
    setTimeout(tick, delay);
  }
  setTimeout(tick, 2200);
}

// Fullscreen menu toggle
const navToggle = document.getElementById('navToggle');
const menu = document.getElementById('menu');
const toggleText = navToggle.querySelector('.topnav__toggle-text');

function closeMenu(){
  document.body.classList.remove('menu-open');
  navToggle.setAttribute('aria-expanded', false);
  toggleText.textContent = 'MENU';
}
function openMenu(){
  document.body.classList.add('menu-open');
  navToggle.setAttribute('aria-expanded', true);
  toggleText.textContent = 'CLOSE';
}
navToggle.addEventListener('click', () => {
  document.body.classList.contains('menu-open') ? closeMenu() : openMenu();
});
menu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', closeMenu);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeMenu();
});

// Scroll reveal
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
revealEls.forEach(el => revealObserver.observe(el));

// Contact form -> mailto
const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const email = document.getElementById('fromEmail').value.trim();
  const message = document.getElementById('messageBody').value.trim();
  const subject = encodeURIComponent(`Portfolio contact from ${email}`);
  const body = encodeURIComponent(`${message}\n\nFrom: ${email}`);
  window.location.href = `mailto:sushmithavashiw@gmail.com?subject=${subject}&body=${body}`;
});
