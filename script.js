const loader = document.getElementById('loader');
const burger = document.getElementById('burger');
const nav = document.getElementById('nav');
const closeNavBtn = document.getElementById('closeNav');
const modal = document.getElementById('modal');
const modalClose = document.getElementById('modalClose');

let backdrop = document.querySelector('.nav-backdrop');
if (nav && !backdrop) {
  backdrop = document.createElement('div');
  backdrop.className = 'nav-backdrop';
  document.body.appendChild(backdrop);
}

// Loader: hide as soon as the page is ready (don't wait for every image and the video)
function hideLoader() {
  if (!loader || loader.classList.contains('hide')) return;
  loader.classList.add('hide');
  setTimeout(() => loader.remove(), 600);
}

if (loader) {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(hideLoader, 400));
  } else {
    setTimeout(hideLoader, 400);
  }
  setTimeout(hideLoader, 2500); // safety net
}

// Mobile menu
function setNavOpen(open) {
  if (!nav || !burger) return;
  const header = burger.closest('.header');
  nav.classList.toggle('open', open);
  nav.setAttribute('aria-hidden', open ? 'false' : 'true');
  burger.setAttribute('aria-expanded', open ? 'true' : 'false');
  if (header) header.classList.toggle('nav-open', open);
  if (backdrop) backdrop.classList.toggle('show', open);
  document.body.style.overflow = open ? 'hidden' : '';
}

function closeNav() {
  setNavOpen(false);
}

if (burger && nav) {
  burger.addEventListener('click', (e) => {
    e.stopPropagation();
    setNavOpen(!nav.classList.contains('open'));
  });

  if (closeNavBtn) closeNavBtn.addEventListener('click', closeNav);
  if (backdrop) backdrop.addEventListener('click', closeNav);

  document.querySelectorAll('.nav a').forEach(a => {
    a.addEventListener('click', closeNav);
  });
}

// Fade in sections when they scroll into view
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if ('IntersectionObserver' in window && !reduceMotion) {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
} else {
  document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
}

// Event photos for the "Show More" popup
const eventData = {
  'tokyo-kuma': {
    title: 'Sujan Chapagain',
    images: ['pic/IMG_0064.jpg', 'pic/IMG_0067.jpg', 'pic/IMG_0068.jpg', 'pic/sujan.jpg']
  },
  'past-01': {
    title: 'Kuma Sagar and the Khwopa',
    images: ['pic/IMG_0078.jpg', 'pic/IMG_0079.jpg', 'pic/IMG_0088.jpg', 'pic/IMG_0080.jpg']
  },
  'past-02': {
    title: 'Kandara',
    images: ['pic/IMG_0083.jpg', 'pic/IMG_0084.jpg', 'pic/IMG_0085.jpg', 'pic/IMG_0082.jpg']
  },
  'past-03': {
    title: 'Sajjan Raj Vaidya',
    images: ['pic/sajan.jpg', 'pic/IMG_0060.jpg', 'pic/IMG_0075.jpg', 'pic/IMG_0076.jpg']
  },
  'past-04': {
    title: 'John Rai',
    images: ['pic/john.jpg', 'pic/IMG_0069.jpg', 'pic/IMG_0070.jpg', 'pic/IMG_0072.jpg']
  }
};

let lastButton = null;

function openModal(btn) {
  const data = eventData[btn.dataset.event];
  if (!data || !modal) return;

  // The card's own text is used for the popup, so the two always match
  const card = btn.closest('.event-card, .past-card');
  const cardText = card ? card.querySelector('p') : null;

  document.getElementById('modalTitle').textContent = data.title;
  document.getElementById('modalDescription').textContent = cardText ? cardText.textContent : '';

  data.images.forEach((src, i) => {
    const img = document.getElementById('modalImg' + (i + 1));
    if (img) {
      img.src = src;
      img.alt = data.title + ' photo ' + (i + 1);
    }
  });

  const details = document.getElementById('modalDetails');
  if (details) details.hidden = true;

  lastButton = btn;
  modal.classList.add('show');
  document.body.style.overflow = 'hidden';
  if (modalClose) modalClose.focus();
}

function closeModal() {
  if (!modal || !modal.classList.contains('show')) return;
  modal.classList.remove('show');
  document.body.style.overflow = '';
  if (lastButton) lastButton.focus();
}

document.querySelectorAll('.show-more-btn').forEach(btn => {
  btn.addEventListener('click', () => openModal(btn));
});

if (modalClose) modalClose.addEventListener('click', closeModal);

if (modal) {
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
}

document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  closeModal();
  closeNav();
});
