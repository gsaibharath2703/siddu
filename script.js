gsap.registerPlugin(ScrollTrigger);

const sections = [
  { src: 'images/insta.mp4', title: 'Solar Panels', subtitle: 'Engineering Renewable Energy Solutions.',btnExp:'Explore' },
  { src: 'images/insta.mp4', title: 'Batteries', subtitle: 'The Heart of Your Electric Journey.',btnExp:'Discover'},
  { src: 'images/images/modern-house-design-with-solar-panels-and-balcony-2025-10-16-04-56-04-utc.mp4', title: 'Services', subtitle: 'Solar plant efficiency redefined.',btnExp:'Explore'  },
  { src: 'vedios/About.mp4', title: 'About', subtitle: 'Engineering the future of solar innovation.' ,btnExp:'Discover'}
];

const slots = Array.from(document.querySelectorAll('.slot'));
const titleEl = document.getElementById('title');
const btnExp1 = document.getElementById('btnExp');
const subtitleEl = document.getElementById('subtitle');
const overlay = document.getElementById('overlay');
const navBtns = Array.from(document.querySelectorAll('.nav-btn'));
const len = slots.length;

let active = 0;
let isAnimating = false;

slots.forEach((v, i) => {
  v.src = sections[i].src;
  v.loop = true;
  v.muted = true;
  v.playsInline = true;
  v.play().catch(() => {});
});

function setInitial() {
  slots.forEach((s, i) => {
    const rel = (i - active + len) % len;
    gsap.set(s, getState(rel));
  });
  titleEl.textContent = sections[active].title;
  btnExp1.textContent = sections[active].btnExp;
  subtitleEl.textContent = sections[active].subtitle;
  overlay.style.opacity = 1;
  updateButtons();
}
setInitial();

// state positions
function getState(rel) {
  if (rel === 0) return { yPercent: 0, scale: 1, opacity: 1, zIndex: 30, filter: 'brightness(0.45) blur(0px)' };
  if (rel === 1) return { yPercent: 120, scale: 0.7, opacity: 0, zIndex: 10, filter: 'brightness(0.5) blur(5px)' };
  if (rel === len - 1) return { yPercent: -120, scale: 0.7, opacity: 0, zIndex: 10, filter: 'brightness(0.5) blur(5px)' };
  return { yPercent: rel < len / 2 ? 240 : -240, scale: 0.6, opacity: 0, zIndex: 5, filter: 'brightness(0.5) blur(10px)' };
}


function updateButtons() {
  navBtns.forEach((b, i) => b.classList.toggle('active', i === active));
}

// 🌟 smooth continuous transition
function rotateTo(target) {
  if (isAnimating || target === active) return;
  target = (target + len) % len;
  const forward = (target - active + len) % len;
  const backward = (active - target + len) % len;
  const dir = forward <= backward ? 1 : -1;
  const steps = dir === 1 ? forward : backward;

  isAnimating = true;
  gsap.to(overlay, { opacity: 0, duration: 0.3 });

  const tl = gsap.timeline({
    defaults: { ease: 'power2.inOut' },
    onComplete: () => {
      active = target;
      titleEl.textContent = sections[active].title;
      subtitleEl.textContent = sections[active].subtitle;
      btnExp1.textContent = sections[active].btnExp;
      gsap.to(overlay, { opacity: 1, duration: 0.6 });
      updateButtons();
      isAnimating = false;
    }
  });

  const stepDuration = 0.7; 

  for (let step = 1; step <= steps; step++) {
    const next = (active + dir * step + len) % len;

    tl.to(slots, {
      duration: stepDuration,
      yPercent: (i) => getState((i - next + len) % len).yPercent,
      scale: (i) => getState((i - next + len) % len).scale,
      opacity: (i) => getState((i - next + len) % len).opacity,
      filter: (i) => getState((i - next + len) % len).filter,
      zIndex: (i) => getState((i - next + len) % len).zIndex
    });
  }
}


navBtns.forEach((btn, i) => btn.addEventListener('click', () => rotateTo(i)));

let wheelLock = false;
window.addEventListener('wheel', e => {
  e.preventDefault();
  if (wheelLock) return;
  wheelLock = true;
  setTimeout(() => (wheelLock = false), 1000);
  e.deltaY > 0 ? rotateTo(active + 1) : rotateTo(active - 1);
}, { passive: false });

let startY = 0;
window.addEventListener('touchstart', e => (startY = e.touches[0].clientY));
window.addEventListener('touchend', e => {
  const dy = e.changedTouches[0].clientY - startY;
  if (Math.abs(dy) > 50) {
    dy < 0 ? rotateTo(active + 1) : rotateTo(active - 1);
  }
});

const menuToggle = document.getElementById('menu-toggle');
    const sidebar = document.getElementById('sidebar');
    const closeSidebar = document.getElementById('close-sidebar');
    const overlayBg = document.getElementById('overlay-bg');

    menuToggle.addEventListener('click', () => {
      sidebar.classList.add('open');
      overlayBg.classList.add('active');
    });

    closeSidebar.addEventListener('click', () => {
      sidebar.classList.remove('open');
      overlayBg.classList.remove('active');
    });

    overlayBg.addEventListener('click', () => {
      sidebar.classList.remove('open');
      overlayBg.classList.remove('active');
    });