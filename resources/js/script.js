'use strict';

/* ==========================================================================
   1. ELEMENT REFERENCES
   ========================================================================== */
const openModalBtn = document.getElementById('openModalBtn');
const closeModalBtn = document.getElementById('closeModalBtn');
const modalOverlay = document.getElementById('modalOverlay');
const callbackForm = document.getElementById('callbackForm');
const formSuccess = document.getElementById('formSuccess');

/* ==========================================================================
   2. MODAL OPEN / CLOSE
   ========================================================================== */
function openModal() {
  modalOverlay.classList.add('is-open');
  document.body.classList.add('no-scroll');
  // Move focus to first field for accessibility
  const firstField = document.getElementById('fullName');
  if (firstField) firstField.focus();
}

function closeModal() {
  modalOverlay.classList.remove('is-open');
  document.body.classList.remove('no-scroll');
}

openModalBtn.addEventListener('click', openModal);
closeModalBtn.addEventListener('click', closeModal);

// Close when clicking outside the modal box (on the overlay itself)
modalOverlay.addEventListener('click', (event) => {
  if (event.target === modalOverlay) {
    closeModal();
  }
});

// Close on ESC key
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && modalOverlay.classList.contains('is-open')) {
    closeModal();
  }
});

/* ==========================================================================
   3. VALIDATION HELPERS
   ========================================================================== */
function setError(fieldId, message) {
  const group = document.getElementById(fieldId).closest('.form-group');
  const errorEl = document.getElementById(`err-${fieldId}`);
  group.classList.add('has-error');
  errorEl.textContent = message;
}

function clearError(fieldId) {
  const group = document.getElementById(fieldId).closest('.form-group');
  const errorEl = document.getElementById(`err-${fieldId}`);
  group.classList.remove('has-error');
  errorEl.textContent = '';
}

function isValidEmail(value) {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailPattern.test(value);
}

function isValidPhone(value) {
  const phonePattern = /^\d{10}$/;
  return phonePattern.test(value);
}

/* ==========================================================================
   4. FIELD-LEVEL VALIDATORS
   ========================================================================== */
const validators = {
  fullName: () => {
    const value = document.getElementById('fullName').value.trim();
    if (!value) return 'Please enter your full name.';
    if (value.length < 2) return 'Name looks too short.';
    return '';
  },
  phone: () => {
    const value = document.getElementById('phone').value.trim();
    if (!value) return 'Phone number is required.';
    if (!isValidPhone(value)) return 'Enter a valid 10-digit phone number.';
    return '';
  },
  email: () => {
    const value = document.getElementById('email').value.trim();
    if (!value) return 'Email address is required.';
    if (!isValidEmail(value)) return 'Enter a valid email address.';
    return '';
  },
  destination: () => {
    const value = document.getElementById('destination').value;
    if (!value) return 'Please select a destination.';
    return '';
  },
  departure: () => {
    const value = document.getElementById('departure').value;
    if (!value) return 'Please select a departure city.';
    return '';
  },
  travelDate: () => {
    const value = document.getElementById('travelDate').value;
    if (!value) return 'Please choose a travel date.';
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const selectedDate = new Date(value);
    if (selectedDate < today) return 'Travel date cannot be in the past.';
    return '';
  },
  travellers: () => {
    const value = document.getElementById('travellers').value;
    if (!value) return 'Please enter number of travellers.';
    if (Number(value) < 1) return 'At least 1 traveller is required.';
    return '';
  }
};

function validateField(fieldId) {
  const message = validators[fieldId]();
  if (message) {
    setError(fieldId, message);
    return false;
  }
  clearError(fieldId);
  return true;
}

/* Validate on blur for immediate feedback */
Object.keys(validators).forEach((fieldId) => {
  const field = document.getElementById(fieldId);
  field.addEventListener('blur', () => validateField(fieldId));
  field.addEventListener('input', () => {
    // Clear error as soon as the user starts fixing it
    if (field.closest('.form-group').classList.contains('has-error')) {
      validateField(fieldId);
    }
  });
});

/* Restrict phone input to digits only */
document.getElementById('phone').addEventListener('input', (event) => {
  event.target.value = event.target.value.replace(/\D/g, '').slice(0, 10);
});

/* ==========================================================================
   5. FORM SUBMISSION
   ========================================================================== */
callbackForm.addEventListener('submit', (event) => {
  event.preventDefault();
  formSuccess.classList.remove('is-visible');

  const fieldIds = Object.keys(validators);
  const results = fieldIds.map((fieldId) => validateField(fieldId));
  const isFormValid = results.every(Boolean);

  if (!isFormValid) {
    // Focus the first invalid field
    const firstInvalid = fieldIds.find((fieldId, index) => !results[index]);
    if (firstInvalid) {
      document.getElementById(firstInvalid).focus();
    }
    return;
  }

  // Simulate a successful submission (replace with real API call as needed)
  formSuccess.classList.add('is-visible');
  callbackForm.reset();
  document.getElementById('destination').value = 'Mauritius';

  // Auto-close the modal after a short delay
  setTimeout(() => {
    closeModal();
    formSuccess.classList.remove('is-visible');
  }, 2200);
});
