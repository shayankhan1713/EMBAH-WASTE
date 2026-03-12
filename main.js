/**
 * EMBAH WASTE - Main JavaScript
 * Mobile navigation and form validation
 */

document.addEventListener('DOMContentLoaded', function() {
  initMobileNav();
  initFormValidation();
  initActiveNav();
});

// Mobile navigation toggle
function initMobileNav() {
  const toggle = document.querySelector('.nav-toggle');
  const menu = document.querySelector('.nav-menu');
  if (toggle && menu) {
    toggle.addEventListener('click', function() {
      menu.classList.toggle('open');
      toggle.setAttribute('aria-expanded', menu.classList.contains('open'));
    });
    // Close menu when clicking a link (for single-page feel on mobile)
    menu.querySelectorAll('a').forEach(function(link) {
      link.addEventListener('click', function() {
        menu.classList.remove('open');
      });
    });
  }
}

// Set active nav link based on current page
function initActiveNav() {
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-menu a').forEach(function(link) {
    const href = link.getAttribute('href');
    if (href === currentPath || (currentPath === '' && href === 'index.html')) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

// Form validation
function initFormValidation() {
  const regForm = document.getElementById('registrationForm');
  const contactForm = document.getElementById('contactForm');

  if (regForm) {
    regForm.addEventListener('submit', function(e) {
      e.preventDefault();
      if (validateRegistrationForm()) {
        showSuccess('Registration submitted successfully! We will contact you shortly.', regForm);
        regForm.reset();
      }
    });
  }

  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      if (validateContactForm()) {
        showSuccess('Message sent successfully! We will respond within 24 hours.', contactForm);
        contactForm.reset();
      }
    });
  }
}

function validateRegistrationForm() {
  let valid = true;
  const fields = [
    { id: 'name', errorId: 'nameError', minLength: 2 },
    { id: 'phone', errorId: 'phoneError', minLength: 10 },
    { id: 'address', errorId: 'addressError', minLength: 5 }
  ];

  fields.forEach(function(field) {
    const input = document.getElementById(field.id);
    const errorEl = document.getElementById(field.errorId);
    if (!input || !errorEl) return;

    errorEl.textContent = '';
    const value = input.value.trim();
    if (field.required !== false && !value) {
      errorEl.textContent = 'This field is required.';
      valid = false;
    } else if (value.length < field.minLength) {
      errorEl.textContent = 'Please enter at least ' + field.minLength + ' characters.';
      valid = false;
    }
  });

  const email = document.getElementById('email');
  const emailError = document.getElementById('emailError');
  if (email && emailError && email.value.trim()) {
    if (!isValidEmail(email.value)) {
      emailError.textContent = 'Please enter a valid email address.';
      valid = false;
    }
  }

  return valid;
}

function validateContactForm() {
  let valid = true;
  const name = document.getElementById('contactName');
  const email = document.getElementById('contactEmail');
  const message = document.getElementById('contactMessage');

  clearErrors(['contactNameError', 'contactEmailError', 'contactMessageError']);

  if (!name || !name.value.trim()) {
    setError('contactNameError', 'Name is required.');
    valid = false;
  }
  if (!email || !email.value.trim()) {
    setError('contactEmailError', 'Email is required.');
    valid = false;
  } else if (!isValidEmail(email.value)) {
    setError('contactEmailError', 'Please enter a valid email address.');
    valid = false;
  }
  if (!message || !message.value.trim()) {
    setError('contactMessageError', 'Message is required.');
    valid = false;
  }

  return valid;
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function setError(id, msg) {
  const el = document.getElementById(id);
  if (el) el.textContent = msg;
}

function clearErrors(ids) {
  ids.forEach(function(id) {
    const el = document.getElementById(id);
    if (el) el.textContent = '';
  });
}

function showSuccess(message, formEl) {
  const existing = document.querySelector('.form-success');
  if (existing) existing.remove();

  const div = document.createElement('div');
  div.className = 'form-success';
  div.style.cssText = 'background: #2d6a4f; color: white; padding: 1rem; border-radius: 8px; margin-top: 1rem; text-align: center;';
  div.textContent = message;
  (formEl || document.querySelector('.contact-form'))?.parentNode?.appendChild(div);

  setTimeout(function() {
    div.remove();
  }, 5000);
}
