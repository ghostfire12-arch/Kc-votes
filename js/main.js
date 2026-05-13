/* KC Votes — Main JS */

// Nav: add scrolled class + hamburger toggle
const nav = document.getElementById('nav');
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');

window.addEventListener('scroll', () => {
  nav.classList.toggle('nav--scrolled', window.scrollY > 40);
  document.getElementById('back-to-top').classList.toggle('is-visible', window.scrollY > 500);
}, { passive: true });

hamburger.addEventListener('click', () => {
  const isOpen = mobileMenu.classList.toggle('is-open');
  hamburger.setAttribute('aria-expanded', isOpen);
});

// Close mobile menu on nav link click
mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('is-open');
    hamburger.setAttribute('aria-expanded', false);
  });
});

// FAQ accordion
document.querySelectorAll('[data-faq]').forEach(item => {
  const btn = item.querySelector('.faq__question');
  const answer = item.querySelector('.faq__answer');

  // Wrap children in inner div for animation
  const inner = document.createElement('div');
  inner.className = 'faq__answer-inner';
  while (answer.firstChild) inner.appendChild(answer.firstChild);
  answer.appendChild(inner);

  btn.addEventListener('click', () => {
    const isOpen = item.classList.contains('is-open');

    // Close all others
    document.querySelectorAll('[data-faq].is-open').forEach(openItem => {
      if (openItem !== item) {
        openItem.classList.remove('is-open');
        openItem.querySelector('.faq__question').setAttribute('aria-expanded', false);
        openItem.querySelector('.faq__answer').style.maxHeight = '0';
      }
    });

    // Toggle current
    if (isOpen) {
      item.classList.remove('is-open');
      btn.setAttribute('aria-expanded', false);
      answer.style.maxHeight = '0';
    } else {
      item.classList.add('is-open');
      btn.setAttribute('aria-expanded', true);
      answer.style.maxHeight = answer.scrollHeight + 'px';
    }
  });
});

// State select updates lookup URL
const stateSelect = document.getElementById('state-select');
const lookupBtn = document.getElementById('lookup-btn');

const lookupUrls = {
  mo: 'https://voteroutreach.sos.mo.gov/PRD/voteroutreach/VoterSearch.aspx',
  ks: 'https://myvoteinfo.voteks.org/VoterView/PollingPlaceSearch.do'
};

if (stateSelect && lookupBtn) {
  stateSelect.addEventListener('change', () => {
    lookupBtn.href = lookupUrls[stateSelect.value] || lookupUrls.mo;
  });
}

// Back to top
document.getElementById('back-to-top').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Smooth anchor scroll with nav offset
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = 72;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

// Intersection Observer: fade-in on scroll
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.step-card, .calendar-card, .polling-detail-card, .county-card, .faq__item, .resource-card').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(16px)';
  el.style.transition = 'opacity 400ms ease, transform 400ms ease';
  observer.observe(el);
});

document.head.insertAdjacentHTML('beforeend', `
  <style>
    .in-view { opacity: 1 !important; transform: translateY(0) !important; }
  </style>
`);
