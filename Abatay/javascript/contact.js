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

function updateBodyScrollLock() {
  const hasOpenModal = document.querySelector('.modal-overlay.show');
  const mobileOverlay = document.getElementById('mobileOverlay');
  const mobileOpen = mobileOverlay && mobileOverlay.classList.contains('open');

  document.body.style.overflow = hasOpenModal || mobileOpen ? 'hidden' : '';
}

function toggleMobile() {
  const hamburger = document.getElementById('hamburger');
  const mobileOverlay = document.getElementById('mobileOverlay');

  if (!hamburger || !mobileOverlay) return;

  hamburger.classList.toggle('open');
  mobileOverlay.classList.toggle('open');
  updateBodyScrollLock();
}

function closeMobile() {
  const hamburger = document.getElementById('hamburger');
  const mobileOverlay = document.getElementById('mobileOverlay');

  if (hamburger) hamburger.classList.remove('open');
  if (mobileOverlay) mobileOverlay.classList.remove('open');
  updateBodyScrollLock();
}

function handleNavScroll() {
  const nav = document.getElementById('nav');
  if (nav) {
    nav.classList.toggle('scrolled', window.scrollY > 30);
  }
}

function handleBackToTopVisibility() {
  const backToTopBtn = document.getElementById('backToTopBtn');
  if (!backToTopBtn) return;

  backToTopBtn.classList.toggle('show', window.scrollY > 300);
}

function toggleFaq(el) {
  const item = el.parentElement;
  const answer = item.querySelector('.faq-a');
  const isOpen = item.classList.contains('open');

  document.querySelectorAll('.faq-item').forEach((i) => {
    i.classList.remove('open');
    const faqAnswer = i.querySelector('.faq-a');
    if (faqAnswer) {
      faqAnswer.style.maxHeight = '0';
    }
  });

  if (!isOpen) {
    item.classList.add('open');
    answer.style.maxHeight = answer.scrollHeight + 'px';
  }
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

function openSuccessModal() {
  const modal = document.getElementById('successModal');
  if (!modal) return;

  modal.classList.add('show');
  updateBodyScrollLock();
}

function closeSuccessModal() {
  const modal = document.getElementById('successModal');
  if (!modal) return;

  modal.classList.remove('show');
  updateBodyScrollLock();
}

function openSubscribeModal() {
  const modal = document.getElementById('subscribeModal');
  if (!modal) return;

  modal.classList.add('show');
  updateBodyScrollLock();
}

function closeSubscribeModal() {
  const modal = document.getElementById('subscribeModal');
  if (!modal) return;

  modal.classList.remove('show');
  updateBodyScrollLock();
}

function openMapModal() {
  const modal = document.getElementById('mapModal');
  if (!modal) return;

  modal.classList.add('show');
  updateBodyScrollLock();
}

function closeMapModal() {
  const modal = document.getElementById('mapModal');
  if (!modal) return;

  modal.classList.remove('show');
  updateBodyScrollLock();
}

function initSuccessModal() {
  const modal = document.getElementById('successModal');
  const closeBtn = document.getElementById('modalCloseBtn');
  const okBtn = document.getElementById('modalOkBtn');

  if (!modal) return;

  if (closeBtn) {
    closeBtn.addEventListener('click', closeSuccessModal);
  }

  if (okBtn) {
    okBtn.addEventListener('click', closeSuccessModal);
  }

  modal.addEventListener('click', function (e) {
    if (e.target === modal) {
      closeSuccessModal();
    }
  });
}

function initSubscribeModal() {
  const modal = document.getElementById('subscribeModal');
  const closeBtn = document.getElementById('subscribeModalCloseBtn');
  const okBtn = document.getElementById('subscribeModalOkBtn');

  if (!modal) return;

  if (closeBtn) {
    closeBtn.addEventListener('click', closeSubscribeModal);
  }

  if (okBtn) {
    okBtn.addEventListener('click', closeSubscribeModal);
  }

  modal.addEventListener('click', function (e) {
    if (e.target === modal) {
      closeSubscribeModal();
    }
  });
}

function initMapModal() {
  const openBtn = document.getElementById('openMapBtn');
  const modal = document.getElementById('mapModal');
  const closeBtn = document.getElementById('mapModalCloseBtn');

  if (openBtn) {
    openBtn.addEventListener('click', openMapModal);
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', closeMapModal);
  }

  if (modal) {
    modal.addEventListener('click', function (e) {
      if (e.target === modal) {
        closeMapModal();
      }
    });
  }
}

function initGlobalEscape() {
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeSuccessModal();
      closeSubscribeModal();
      closeMapModal();
    }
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

function initContactForm() {
  const form = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');
  const submitBtn = document.getElementById('formSubmitBtn');

  if (!form || !status || !submitBtn) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const fullName = document.getElementById('fullName').value.trim();
    const email = document.getElementById('email').value.trim();
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value.trim();

    if (!fullName || !email || !subject || !message) {
      status.textContent = 'Please complete all required fields.';
      status.className = 'form-status error';
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      status.textContent = 'Please enter a valid email address.';
      status.className = 'form-status error';
      return;
    }

    status.textContent = '';
    status.className = 'form-status';

    submitBtn.disabled = true;
    submitBtn.innerHTML = 'Sending Message...';

    form.reset();
    openSuccessModal();

    submitBtn.disabled = false;
    submitBtn.innerHTML = `
      Send Message
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" class="form-submit__icon">
        <path d="M5 12h14M12 5l7 7-7 7"></path>
      </svg>
    `;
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
  initSuccessModal();
  initSubscribeModal();
  initMapModal();
  initGlobalEscape();
  initBackToTop();
  initContactForm();
  initNewsletterForm();
  handleNavScroll();
});

window.addEventListener('scroll', handlePageScroll);
