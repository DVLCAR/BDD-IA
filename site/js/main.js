/* ==========================================================================
   ASCENSIA - JavaScript Principal
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function() {
  // Initialize all modules
  initMobileMenu();
  initScrollAnimations();
  initFAQ();
  initUseCaseTabs();
  initSmoothScroll();
  initHeaderScroll();
  initCounterAnimation();
});

/* ==========================================================================
   MOBILE MENU
   ========================================================================== */

function initMobileMenu() {
  const toggle = document.querySelector('.header__mobile-toggle');
  const mobileMenu = document.querySelector('.mobile-menu');
  const closeBtn = document.querySelector('.mobile-menu__close');
  const menuLinks = document.querySelectorAll('.mobile-menu__link');

  if (!toggle || !mobileMenu) return;

  toggle.addEventListener('click', function() {
    mobileMenu.classList.add('active');
    document.body.style.overflow = 'hidden';
  });

  function closeMenu() {
    mobileMenu.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', closeMenu);
  }

  menuLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  // Close on escape key
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && mobileMenu.classList.contains('active')) {
      closeMenu();
    }
  });
}

/* ==========================================================================
   SCROLL ANIMATIONS
   ========================================================================== */

function initScrollAnimations() {
  const animatedElements = document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right, .scale-in');

  if (!animatedElements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  animatedElements.forEach(el => observer.observe(el));
}

/* ==========================================================================
   FAQ ACCORDION
   ========================================================================== */

function initFAQ() {
  const faqItems = document.querySelectorAll('.faq__item');

  if (!faqItems.length) return;

  faqItems.forEach(item => {
    const question = item.querySelector('.faq__question');

    question.addEventListener('click', function() {
      const isActive = item.classList.contains('active');

      // Close all other items
      faqItems.forEach(otherItem => {
        otherItem.classList.remove('active');
      });

      // Toggle current item
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });
}

/* ==========================================================================
   USE CASE TABS
   ========================================================================== */

function initUseCaseTabs() {
  const tabs = document.querySelectorAll('.use-cases__tab');
  const contents = document.querySelectorAll('.use-cases__content');

  if (!tabs.length || !contents.length) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', function() {
      const targetId = this.dataset.tab;

      // Update active tab
      tabs.forEach(t => t.classList.remove('active'));
      this.classList.add('active');

      // Update active content
      contents.forEach(content => {
        content.classList.remove('active');
        if (content.id === targetId) {
          content.classList.add('active');
        }
      });
    });
  });
}

/* ==========================================================================
   SMOOTH SCROLL
   ========================================================================== */

function initSmoothScroll() {
  const anchors = document.querySelectorAll('a[href^="#"]');

  anchors.forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');

      if (href === '#') return;

      const target = document.querySelector(href);

      if (target) {
        e.preventDefault();
        const headerHeight = document.querySelector('.header').offsetHeight;
        const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}

/* ==========================================================================
   HEADER SCROLL EFFECT
   ========================================================================== */

function initHeaderScroll() {
  const header = document.querySelector('.header');

  if (!header) return;

  let lastScrollY = window.scrollY;

  window.addEventListener('scroll', function() {
    const currentScrollY = window.scrollY;

    if (currentScrollY > 100) {
      header.style.background = 'rgba(0, 0, 0, 0.95)';
    } else {
      header.style.background = 'rgba(0, 0, 0, 0.9)';
    }

    lastScrollY = currentScrollY;
  });
}

/* ==========================================================================
   COUNTER ANIMATION
   ========================================================================== */

function initCounterAnimation() {
  const counters = document.querySelectorAll('.stat-card__number');

  if (!counters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => observer.observe(counter));
}

function animateCounter(element) {
  const text = element.textContent;
  const match = text.match(/([+<]?)(\d+)(\s*%?.*)/);

  if (!match) return;

  const prefix = match[1];
  const target = parseInt(match[2]);
  const suffix = match[3];

  let current = 0;
  const duration = 2000;
  const step = target / (duration / 16);

  function update() {
    current += step;

    if (current < target) {
      element.textContent = prefix + Math.floor(current) + suffix;
      requestAnimationFrame(update);
    } else {
      element.textContent = prefix + target + suffix;
    }
  }

  update();
}

/* ==========================================================================
   FORM HANDLING
   ========================================================================== */

function initContactForm() {
  const form = document.querySelector('.contact-form form');

  if (!form) return;

  form.addEventListener('submit', function(e) {
    e.preventDefault();

    // Get form data
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);

    // Basic validation
    if (!data.name || !data.email || !data.message) {
      showNotification('Veuillez remplir tous les champs obligatoires.', 'error');
      return;
    }

    if (!isValidEmail(data.email)) {
      showNotification('Veuillez entrer une adresse email valide.', 'error');
      return;
    }

    // Show success message (in production, this would send to a server)
    showNotification('Merci pour votre message ! Nous vous recontacterons rapidement.', 'success');
    form.reset();
  });
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function showNotification(message, type) {
  // Remove existing notifications
  const existing = document.querySelector('.notification');
  if (existing) existing.remove();

  const notification = document.createElement('div');
  notification.className = `notification notification--${type}`;
  notification.textContent = message;
  notification.style.cssText = `
    position: fixed;
    top: 100px;
    right: 20px;
    padding: 16px 24px;
    background-color: ${type === 'success' ? '#10b981' : '#ef4444'};
    color: white;
    border-radius: 8px;
    font-size: 14px;
    z-index: 1000;
    animation: slideIn 0.3s ease;
  `;

  document.body.appendChild(notification);

  setTimeout(() => {
    notification.style.opacity = '0';
    notification.style.transition = 'opacity 0.3s ease';
    setTimeout(() => notification.remove(), 300);
  }, 5000);
}

/* ==========================================================================
   CALENDLY INTEGRATION
   ========================================================================== */

function openCalendly(e) {
  if (e) e.preventDefault();

  // Check if Calendly script is loaded
  if (typeof Calendly !== 'undefined') {
    Calendly.initPopupWidget({
      url: 'https://calendly.com/ascensia/diagnostic'
    });
  } else {
    // Fallback: open in new tab
    window.open('https://calendly.com/ascensia/diagnostic', '_blank');
  }
}

// Expose to global scope for onclick handlers
window.openCalendly = openCalendly;

/* ==========================================================================
   UTILITIES
   ========================================================================== */

// Throttle function for scroll events
function throttle(func, limit) {
  let inThrottle;
  return function() {
    const args = arguments;
    const context = this;
    if (!inThrottle) {
      func.apply(context, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}

// Debounce function for resize events
function debounce(func, wait) {
  let timeout;
  return function() {
    const context = this;
    const args = arguments;
    clearTimeout(timeout);
    timeout = setTimeout(() => func.apply(context, args), wait);
  };
}
