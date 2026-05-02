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
  const hamburger = document.getElementById('hamburger');
  const mobileOverlay = document.getElementById('mobileOverlay');

  if (hamburger) hamburger.classList.remove('open');
  if (mobileOverlay) mobileOverlay.classList.remove('open');
  document.body.style.overflow = '';
}

window.addEventListener('scroll', function () {
  const nav = document.getElementById('nav');
  if (nav) {
    nav.classList.toggle('scrolled', window.scrollY > 30);
  }

  handleBackToTopVisibility();
});

function handleBackToTopVisibility() {
  const backToTopBtn = document.getElementById('backToTopBtn');
  if (!backToTopBtn) return;

  backToTopBtn.classList.toggle('show', window.scrollY > 300);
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
  document.body.style.overflow = 'hidden';
}

function closeSuccessModal() {
  const modal = document.getElementById('successModal');
  if (!modal) return;

  modal.classList.remove('show');
  document.body.style.overflow = '';
}

function initModal() {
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

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modal.classList.contains('show')) {
      closeSuccessModal();
    }
  });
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

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modal.classList.contains('show')) {
      closeSubscribeModal();
    }
  });
}

function initApplicationForm() {
  const form = document.getElementById('applicationForm');
  const status = document.getElementById('formStatus');
  const submitBtn = document.getElementById('applicationSubmitBtn');

  if (!form || !status || !submitBtn) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const firstName = document.getElementById('firstName').value.trim();
    const lastName = document.getElementById('lastName').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const birthDate = document.getElementById('birthDate').value;
    const sex = document.getElementById('sex').value;
    const address = document.getElementById('address').value.trim();
    const school = document.getElementById('school').value.trim();
    const strand = document.getElementById('strand').value.trim();
    const entryTerm = document.getElementById('entryTerm').value;
    const statement = document.getElementById('statement').value.trim();

    if (!firstName || !lastName || !email || !phone || !birthDate || !sex || !address || !school || !strand || !entryTerm || !statement) {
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
    submitBtn.innerHTML = 'Submitting Application...';

    setTimeout(function () {
      form.reset();
      openSuccessModal();

      submitBtn.disabled = false;
      submitBtn.innerHTML = `
        Submit Application
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" class="form-submit__icon">
          <path d="M5 12h14M12 5l7 7-7 7"></path>
        </svg>
      `;
    }, 600);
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

document.addEventListener('DOMContentLoaded', function () {
  initReveal();
  initModal();
  initSubscribeModal();
  initApplicationForm();
  initNewsletterForm();
  initBackToTop();
});
