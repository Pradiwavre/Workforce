// G1 INTERNS WORKFORCE MANAGEMENT PLATFORM - AUTHENTICATION ENGINE

document.addEventListener('DOMContentLoaded', () => {
  initLoginLanguageSwitcher();
  initPasswordToggles();
  initFormValidationListeners();
  initSignInHandler();
  initRegisterModal();
  initForgotPasswordHandler();
});

/**
 * Multi-Language Selection Handler
 */
function initLoginLanguageSwitcher() {
  const langSelect = document.getElementById('lang-select');
  if (!langSelect || !window.apexI18n) return;

  langSelect.value = window.apexI18n.currentLang || 'en';
  
  if (window.apexI18n.applyTranslations) {
    window.apexI18n.applyTranslations();
  }

  langSelect.addEventListener('change', (e) => {
    const selectedLang = e.target.value;
    window.apexI18n.setLanguage(selectedLang);
  });
}

/**
 * Show / Hide Password Toggles
 */
function initPasswordToggles() {
  const toggleSignInPwd = document.getElementById('btn-toggle-pwd');
  const inputSignInPwd = document.getElementById('input-password');

  toggleSignInPwd?.addEventListener('click', () => {
    if (!inputSignInPwd) return;
    const isPwd = inputSignInPwd.type === 'password';
    inputSignInPwd.type = isPwd ? 'text' : 'password';
    toggleSignInPwd.textContent = isPwd ? '🙈' : '👁️';
  });

  const toggleRegPwd = document.getElementById('btn-toggle-reg-pwd');
  const inputRegPwd = document.getElementById('reg-password');

  toggleRegPwd?.addEventListener('click', () => {
    if (!inputRegPwd) return;
    const isPwd = inputRegPwd.type === 'password';
    inputRegPwd.type = isPwd ? 'text' : 'password';
    toggleRegPwd.textContent = isPwd ? '🙈' : '👁️';
  });
}

/**
 * Real-time Form Input Validation & Password Strength Meter
 */
function initFormValidationListeners() {
  document.querySelectorAll('.field-input').forEach(input => {
    input.addEventListener('input', () => {
      input.classList.remove('invalid-error');
      const errEl = input.closest('.field-group')?.querySelector('.field-error-msg');
      if (errEl) errEl.style.display = 'none';
      const alertBanner = document.getElementById('login-alert-banner');
      if (alertBanner) alertBanner.style.display = 'none';
    });
  });

  const regPwd = document.getElementById('reg-password');
  const strengthFill = document.getElementById('reg-strength-fill');

  regPwd?.addEventListener('input', (e) => {
    const val = e.target.value;
    if (!strengthFill) return;

    if (val.length === 0) {
      strengthFill.style.width = '0%';
      strengthFill.style.background = 'transparent';
    } else if (val.length < 6) {
      strengthFill.style.width = '30%';
      strengthFill.style.background = '#ef4444';
    } else if (val.length < 10) {
      strengthFill.style.width = '65%';
      strengthFill.style.background = '#f59e0b';
    } else {
      strengthFill.style.width = '100%';
      strengthFill.style.background = '#10b981';
    }
  });
}

/**
 * Sign In Form Submission Handler
 */
function initSignInHandler() {
  const signinForm = document.getElementById('signin-form');
  const emailInput = document.getElementById('input-email');
  const pwdInput = document.getElementById('input-password');
  const errEmail = document.getElementById('err-email');
  const errPwd = document.getElementById('err-password');
  const alertBanner = document.getElementById('login-alert-banner');
  const alertText = document.getElementById('alert-banner-text');

  signinForm?.addEventListener('submit', (e) => {
    e.preventDefault();

    let isValid = true;
    if (alertBanner) alertBanner.style.display = 'none';
    if (emailInput) emailInput.classList.remove('invalid-error');
    if (pwdInput) pwdInput.classList.remove('invalid-error');
    if (errEmail) errEmail.style.display = 'none';
    if (errPwd) errPwd.style.display = 'none';

    const emailVal = (emailInput?.value || '').trim().toLowerCase();
    const pwdVal = (pwdInput?.value || '').trim();

    // 1. Validate Email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailVal || !emailRegex.test(emailVal)) {
      if (emailInput) emailInput.classList.add('invalid-error');
      if (errEmail) errEmail.style.display = 'block';
      isValid = false;
    }

    // 2. Validate Password
    if (!pwdVal) {
      if (pwdInput) pwdInput.classList.add('invalid-error');
      if (errPwd) errPwd.style.display = 'block';
      isValid = false;
    }

    if (!isValid) return;

    if (!window.apexStore && typeof ApexDataStore === 'function') {
      window.apexStore = new ApexDataStore();
    }

    if (window.apexStore && window.apexStore.authenticate) {
      const authRes = window.apexStore.authenticate(emailVal, pwdVal);
      if (!authRes.success) {
        if (alertBanner && alertText) {
          alertText.textContent = authRes.message;
          alertBanner.style.display = 'flex';
        }
        return;
      }
    }

    if (window.apexStore && window.apexStore.addSystemLog) {
      window.apexStore.addSystemLog('Authentication', 'Login', `User "${emailVal}" signed in successfully.`);
    }

    localStorage.setItem('g1_session_active', 'true');

    // Instant Redirect to Dashboard
    window.location.href = 'index.html?loginSuccess=true';
  });
}

window.openRegisterModal = function() {
  const modalOverlay = document.getElementById('register-modal');
  if (modalOverlay) {
    modalOverlay.classList.add('active');
    modalOverlay.style.display = 'flex';
    modalOverlay.style.opacity = '1';
    modalOverlay.style.visibility = 'visible';
  }
};

window.closeRegisterModal = function() {
  const modalOverlay = document.getElementById('register-modal');
  if (modalOverlay) {
    modalOverlay.classList.remove('active');
    modalOverlay.style.display = 'none';
    modalOverlay.style.opacity = '0';
    modalOverlay.style.visibility = 'hidden';
  }
};

/**
 * Registration Modal & Create Account Handler
 */
function initRegisterModal() {
  const modalOverlay = document.getElementById('register-modal');
  const openBtn = document.getElementById('open-register-modal');
  const closeBtn = document.getElementById('close-register-modal');
  const regForm = document.getElementById('register-form');

  const nameInput = document.getElementById('reg-fullname');
  const companyInput = document.getElementById('reg-company');
  const emailInput = document.getElementById('reg-email');
  const pwdInput = document.getElementById('reg-password');
  const confirmInput = document.getElementById('reg-confirm-password');
  const termsInput = document.getElementById('reg-terms');

  openBtn?.addEventListener('click', window.openRegisterModal);
  closeBtn?.addEventListener('click', window.closeRegisterModal);

  modalOverlay?.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
      window.closeRegisterModal();
    }
  });

  regForm?.addEventListener('submit', (e) => {
    e.preventDefault();

    if (!nameInput || !emailInput || !pwdInput) return;

    let isValid = true;
    const nameVal = nameInput.value.trim();
    const companyVal = companyInput ? companyInput.value.trim() : 'G1';
    const emailVal = emailInput.value.trim().toLowerCase();
    const pwdVal = pwdInput.value.trim();
    const confirmVal = confirmInput ? confirmInput.value.trim() : '';

    document.querySelectorAll('#register-form .field-input').forEach(i => i.classList.remove('invalid-error'));
    document.querySelectorAll('#register-form .field-error-msg').forEach(m => m.style.display = 'none');

    if (!nameVal) {
      nameInput.classList.add('invalid-error');
      document.getElementById('err-reg-name').style.display = 'block';
      isValid = false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailVal || !emailRegex.test(emailVal)) {
      emailInput.classList.add('invalid-error');
      document.getElementById('err-reg-email').style.display = 'block';
      isValid = false;
    }

    if (!pwdVal || pwdVal.length < 6) {
      pwdInput.classList.add('invalid-error');
      document.getElementById('err-reg-password').style.display = 'block';
      isValid = false;
    }

    if (pwdVal !== confirmVal) {
      confirmInput.classList.add('invalid-error');
      document.getElementById('err-reg-confirm').style.display = 'block';
      isValid = false;
    }

    if (termsInput && !termsInput.checked) {
      document.getElementById('err-reg-terms').style.display = 'block';
      isValid = false;
    }

    if (!isValid) return;

    if (!window.apexStore && typeof ApexDataStore === 'function') {
      window.apexStore = new ApexDataStore();
    }

    if (window.apexStore && window.apexStore.registerAccount) {
      const regRes = window.apexStore.registerAccount({
        fullName: nameVal,
        companyName: companyVal,
        email: emailVal,
        password: pwdVal
      });

      if (!regRes.success) {
        const regAlert = document.getElementById('register-alert-banner');
        const regAlertText = document.getElementById('reg-alert-text');
        if (regAlert && regAlertText) {
          regAlertText.textContent = regRes.message;
          regAlert.style.display = 'flex';
        } else {
          alert(regRes.message);
        }
        return;
      }
    }

    if (window.apexStore && window.apexStore.addSystemLog) {
      window.apexStore.addSystemLog('Authentication', 'Registered', `New account registered for "${nameVal}".`);
    }

    localStorage.setItem('g1_session_active', 'true');
    window.location.href = 'index.html?signupSuccess=true';
  });
}

/**
 * Forgot Password Link Handler
 */
function initForgotPasswordHandler() {
  const trigger = document.getElementById('forgot-pwd-trigger');
  const emailInput = document.getElementById('input-email');

  trigger?.addEventListener('click', (e) => {
    e.preventDefault();
    const emailVal = emailInput?.value.trim();
    if (!emailVal) {
      alert('Please enter your corporate email address above, then click "Forgot Password?" again.');
      emailInput?.focus();
      emailInput?.classList.add('invalid-error');
      return;
    }

    alert(`Password reset link has been dispatched to: ${emailVal}\nPlease check your inbox.`);
  });
}
