function navigateTo(page) {
  const routes = {
    home: 'index.html',
    about: 'about.html',
    program: 'program.html',
    gallery: 'gallery.html',
    contact: 'contact.html',
    'apply-now': 'apply-now.html'
  };

  closeMobile();

  if (routes[page]) {
    window.location.href = routes[page];
  }
}

function toggleMobile() {
  const hamburger = document.getElementById('hamburger');
  const mobileOverlay = document.getElementById('mobileOverlay');
  const isOpen = mobileOverlay.classList.contains('open');

  hamburger.classList.toggle('open');
  mobileOverlay.classList.toggle('open');
  document.body.style.overflow = isOpen ? '' : 'hidden';
}

function closeMobile() {
  document.getElementById('hamburger').classList.remove('open');
  document.getElementById('mobileOverlay').classList.remove('open');
  document.body.style.overflow = '';
}

function handleNavScroll() {
  document.getElementById('nav').classList.toggle('scrolled', window.scrollY > 30);
}

function filterGallery(btn, category) {
  document.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
  btn.classList.add('active');

  document.querySelectorAll('.gallery-item').forEach((item) => {
    const itemCategory = item.getAttribute('data-category');

    if (category === 'all' || itemCategory === category) {
      item.classList.remove('hide');
    } else {
      item.classList.add('hide');
    }
  });
}

function handleBackToTopVisibility() {
  const backToTopBtn = document.getElementById('backToTopBtn');
  if (!backToTopBtn) return;

  backToTopBtn.classList.toggle('show', window.scrollY > 300);
}

function initReveal() {
  const elements = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    {
      threshold: 0.08,
      rootMargin: '0px 0px -30px 0px'
    }
  );

  elements.forEach((element) => {
    observer.observe(element);
  });
}

function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
}

function initBackToTop() {
  const backToTopBtn = document.getElementById('backToTopBtn');
  if (!backToTopBtn) return;

  backToTopBtn.addEventListener('click', scrollToTop);
  handleBackToTopVisibility();
}

function openSubscribeModal() {
  const modal = document.getElementById('subscribeModal');
  if (!modal) return;

  modal.classList.add('show');
  document.body.style.overflow = 'hidden';
}

function closeSubscribeModal() {
  const modal = document.getElementById('subscribeModal');
  if (!modal) return;

  modal.classList.remove('show');
  document.body.style.overflow = '';
}

function initSubscribeModal() {
  const modal = document.getElementById('subscribeModal');
  const closeBtn = document.getElementById('subscribeModalCloseBtn');
  const okBtn = document.getElementById('subscribeModalOkBtn');

  if (!modal) return;

  if (closeBtn) closeBtn.addEventListener('click', closeSubscribeModal);
  if (okBtn) okBtn.addEventListener('click', closeSubscribeModal);

  modal.addEventListener('click', function (e) {
    if (e.target === modal) {
      closeSubscribeModal();
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modal.classList.contains('show')) {
      closeSubscribeModal();
    }
  });
}

function initNewsletterForm() {
  const form = document.getElementById('newsletterForm');
  const emailInput = document.getElementById('newsletterEmail');

  if (!form || !emailInput) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    emailInput.value = emailInput.value.trim();

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    form.reset();
    openSubscribeModal();
  });
}

function handlePageScroll() {
  handleNavScroll();
  handleBackToTopVisibility();
}

document.addEventListener('DOMContentLoaded', function () {
  initReveal();
  handleNavScroll();
  initBackToTop();
  initSubscribeModal();
  initNewsletterForm();
});

window.addEventListener('scroll', handlePageScroll);
