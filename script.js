/* ─── FocusDev — script.js ─── */

/* ── Cursor Glow ── */
const cursorGlow = document.getElementById('cursorGlow');
let mouseX = window.innerWidth / 2, mouseY = window.innerHeight / 2;
let glowX = mouseX, glowY = mouseY;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
});

// Smooth lerp follow
function lerpGlow() {
  glowX += (mouseX - glowX) * 0.08;
  glowY += (mouseY - glowY) * 0.08;
  cursorGlow.style.left = glowX + 'px';
  cursorGlow.style.top  = glowY + 'px';
  requestAnimationFrame(lerpGlow);
}
lerpGlow();

/* ── Navbar Scroll State ── */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 24);
}, { passive: true });

/* ── Hamburger / Mobile Menu ── */
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  // Animate hamburger lines
  const spans = hamburger.querySelectorAll('span');
  const isOpen = navLinks.classList.contains('open');
  spans[0].style.transform = isOpen ? 'translateY(7px) rotate(45deg)' : '';
  spans[1].style.opacity   = isOpen ? '0' : '';
  spans[2].style.transform = isOpen ? 'translateY(-7px) rotate(-45deg)' : '';
});

// Close on link click
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.querySelectorAll('span').forEach(s => {
      s.style.transform = '';
      s.style.opacity   = '';
    });
  });
});

/* ── Typewriter Effect ── */
const typedEl = document.getElementById('typedText');
const words   = ['One place.', 'One focus.', 'Pure flow.', 'Zero clutter.', 'Total control.'];
let   wIndex  = 0, cIndex = 0, deleting = false;

function type() {
  const word    = words[wIndex];
  const display = deleting ? word.slice(0, cIndex - 1) : word.slice(0, cIndex + 1);
  typedEl.textContent = display;

  if (!deleting) {
    cIndex++;
    if (cIndex > word.length) {
      deleting = true;
      setTimeout(type, 1600);
      return;
    }
    setTimeout(type, 90);
  } else {
    cIndex--;
    if (cIndex < 0) {
      deleting = false;
      wIndex   = (wIndex + 1) % words.length;
      setTimeout(type, 400);
      return;
    }
    setTimeout(type, 45);
  }
}
setTimeout(type, 800);

/* ── Intersection Observer — Scroll Reveal ── */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el    = entry.target;
      const delay = el.dataset.delay ? parseInt(el.dataset.delay) : 0;
      setTimeout(() => el.classList.add('visible'), delay);
      revealObserver.unobserve(el);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll(
  '.reveal-up, .reveal-left, .reveal-right, .reveal-card, .reveal-scale'
).forEach(el => revealObserver.observe(el));

/* ── Counter Animation ── */
function animateCounter(el, target) {
  const duration = 1800;
  const start    = performance.now();
  const isLarge  = target > 100;

  function update(now) {
    const elapsed  = now - start;
    const progress = Math.min(elapsed / duration, 1);
    // Ease out cubic
    const ease     = 1 - Math.pow(1 - progress, 3);
    const current  = Math.round(ease * target);

    el.textContent = isLarge
      ? current.toLocaleString()
      : current;

    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el     = entry.target;
      const target = parseInt(el.dataset.target);
      animateCounter(el, target);
      counterObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-num').forEach(el => counterObserver.observe(el));

/* ── Parallax Orbs on Scroll ── */
const orb1 = document.querySelector('.orb-1');
const orb2 = document.querySelector('.orb-2');

window.addEventListener('scroll', () => {
  const y = window.scrollY;
  if (orb1) orb1.style.transform = `translateY(${y * 0.15}px)`;
  if (orb2) orb2.style.transform = `translateY(${-y * 0.1}px)`;
}, { passive: true });

/* ── CTA Form ── */
const ctaForm = document.getElementById('ctaForm');
const toast   = document.getElementById('toast');

if (ctaForm) {
  ctaForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = ctaForm.querySelector('button');
    btn.innerHTML = '<span>✓ You\'re on the list!</span>';
    btn.style.background = 'linear-gradient(135deg,#10B981,#06B6D4)';
    btn.style.boxShadow  = '0 4px 24px rgba(16,185,129,0.45)';
    btn.disabled = true;
    ctaForm.querySelector('input').value = '';

    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 4000);
  });
}

/* ── Sidebar Icon Toggle (Preview) ── */
document.querySelectorAll('.sidebar-icon').forEach(icon => {
  icon.addEventListener('click', () => {
    document.querySelectorAll('.sidebar-icon').forEach(i => i.classList.remove('active'));
    icon.classList.add('active');

    // Randomly swap a code line highlight for micro-interaction
    const lines = document.querySelectorAll('.code-line');
    lines.forEach(l => l.classList.remove('active'));
    const rand = Math.floor(Math.random() * lines.length);
    lines[rand].classList.add('active');
  });
});

/* ── Ripple Effect on Buttons ── */
function addRipple(e) {
  const btn  = e.currentTarget;
  const rect = btn.getBoundingClientRect();
  const x    = e.clientX - rect.left;
  const y    = e.clientY - rect.top;

  const ripple = document.createElement('span');
  ripple.style.cssText = `
    position:absolute;
    border-radius:50%;
    background:rgba(255,255,255,0.25);
    width:10px; height:10px;
    left:${x - 5}px; top:${y - 5}px;
    transform:scale(0);
    pointer-events:none;
    animation:rippleAnim 0.55s ease-out forwards;
  `;

  if (!document.querySelector('#ripple-style')) {
    const style = document.createElement('style');
    style.id = 'ripple-style';
    style.textContent = `
      @keyframes rippleAnim {
        to { transform: scale(30); opacity: 0; }
      }
    `;
    document.head.appendChild(style);
  }

  btn.appendChild(ripple);
  ripple.addEventListener('animationend', () => ripple.remove());
}

document.querySelectorAll('.btn-primary, .btn-nav').forEach(btn => {
  btn.style.overflow = 'hidden';
  btn.addEventListener('click', addRipple);
});

/* ── Feature Card Tilt Effect ── */
document.querySelectorAll('.feature-card, .testi-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect   = card.getBoundingClientRect();
    const x      = (e.clientX - rect.left) / rect.width  - 0.5;
    const y      = (e.clientY - rect.top)  / rect.height - 0.5;
    const tiltX  = y * -6;
    const tiltY  = x * 6;
    card.style.transform = `translateY(-4px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
    card.style.transition = 'transform 0.1s ease';
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'all 0.35s cubic-bezier(0.4,0,0.2,1)';
  });
});

/* ── App Card Hover Glow Spread ── */
document.querySelectorAll('.app-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x    = ((e.clientX - rect.left) / rect.width)  * 100;
    const y    = ((e.clientY - rect.top)  / rect.height) * 100;
    card.style.setProperty('--mouse-x', x + '%');
    card.style.setProperty('--mouse-y', y + '%');
  });
});

/* ── Active Nav Highlight on Scroll ── */
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-links a');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navItems.forEach(a => {
        a.classList.toggle('active-nav', a.getAttribute('href') === `#${id}`);
      });
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });

sections.forEach(s => sectionObserver.observe(s));

// Add active nav style dynamically
const activeNavStyle = document.createElement('style');
activeNavStyle.textContent = `.nav-links a.active-nav { color: #fff !important; }
.nav-links a.active-nav::after { width: 100% !important; }`;
document.head.appendChild(activeNavStyle);

/* ── Smooth Anchor Scroll ── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* ── Keyboard shortcut easter egg: Cmd/Ctrl + K to focus CTA input ── */
document.addEventListener('keydown', (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
    e.preventDefault();
    const input = document.querySelector('.cta-form input');
    if (input) {
      input.focus();
      document.querySelector('#cta').scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }
});
