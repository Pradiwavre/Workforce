// G1 INTERNS WORKFORCE MANAGEMENT PLATFORM - USER PROFILE ENGINE

let pendingPhotoBase64 = null;
let formIsDirty = false;

document.addEventListener('DOMContentLoaded', () => {
  loadUserProfile();
  initEditProfileListeners();
  initLogoutHandler();

  window.addEventListener('apexDataChanged', () => {
    loadUserProfile();
  });

  window.addEventListener('apexLangChanged', () => {
    loadUserProfile();
  });
});

/**
 * Load and display user profile information from central store
 */
function loadUserProfile() {
  const store = window.apexStore ? window.apexStore.get() : null;
  const profile = getUserProfileData(store);

  updateProfileUI(profile);
}

/**
 * Helper to fetch or initialize userProfile object from store
 */
function getUserProfileData(store) {
  if (store && store.settings && store.settings.userProfile && store.settings.userProfile.fullName) {
    return store.settings.userProfile;
  }
  
  return {
    id: 'EMP-001',
    fullName: 'Administrator',
    email: 'admin@g1interns.com',
    role: 'System Administrator',
    department: 'Executive Operations',
    companyName: 'G1 INTERNS',
    profilePhoto: null
  };
}

/**
 * Updates profile UI elements across the page
 */
function updateProfileUI(profile) {
  const nameEl = document.getElementById('profile-name');
  const roleEl = document.getElementById('profile-role');
  const avatarBox = document.getElementById('user-profile-avatar-box');

  if (nameEl) nameEl.textContent = profile.fullName;
  if (roleEl) roleEl.textContent = profile.role;

  const activePhoto = profile.profilePhoto;
  const initials = typeof getInitials === 'function' ? getInitials(profile.fullName) : 'AD';

  if (avatarBox) {
    if (activePhoto && String(activePhoto).startsWith('data:image')) {
      avatarBox.innerHTML = `<img id="user-profile-img" src="${activePhoto}" alt="${profile.fullName}" style="width: 100%; height: 100%; object-fit: cover; border-radius: 50%;">`;
    } else {
      avatarBox.style.background = 'linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%)';
      avatarBox.style.display = 'flex';
      avatarBox.style.alignItems = 'center';
      avatarBox.style.justifyContent = 'center';
      avatarBox.innerHTML = `<span style="font-size: 2.2rem; font-weight: 800; color: white;">${initials}</span>`;
    }
  }

  const dispName = document.getElementById('display-fullname');
  const dispRole = document.getElementById('display-role');
  const dispDept = document.getElementById('display-department');
  const dispId = document.getElementById('display-user-id');

  if (dispName) dispName.textContent = profile.fullName;
  if (dispRole) dispRole.textContent = profile.role || 'System Administrator';
  if (dispDept) dispDept.textContent = profile.department || 'Executive Operations';
  if (dispId) dispId.textContent = profile.id || 'EMP-001';

  if (typeof syncHeaderAvatar === 'function') {
    syncHeaderAvatar();
  }

  if (window.apexI18n) {
    window.apexI18n.applyTranslations();
  }
}

/**
 * Initialize event listeners for Edit Profile modal & forms
 */
function initEditProfileListeners() {
  const openBtn = document.getElementById('open-edit-profile-btn');
  const modal = document.getElementById('edit-profile-modal');
  const closeX = document.getElementById('close-edit-modal-x');
  const cancelBtn = document.getElementById('cancel-edit-profile-btn');
  const form = document.getElementById('edit-profile-form');
  const photoInput = document.getElementById('edit-profile-photo-input');

  const discardModal = document.getElementById('discard-changes-modal');
  const continueEditingBtn = document.getElementById('continue-editing-btn');
  const confirmDiscardBtn = document.getElementById('confirm-discard-btn');

  openBtn?.addEventListener('click', () => {
    openEditProfile();
  });

  closeX?.addEventListener('click', () => {
    cancelProfileEdit();
  });

  cancelBtn?.addEventListener('click', () => {
    cancelProfileEdit();
  });

  photoInput?.addEventListener('change', (e) => {
    handleProfilePhotoChange(e);
  });

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    saveProfileChanges();
  });

  form?.addEventListener('input', () => {
    formIsDirty = true;
  });
  form?.addEventListener('change', () => {
    formIsDirty = true;
  });

  continueEditingBtn?.addEventListener('click', () => {
    discardModal?.classList.remove('active');
  });

  confirmDiscardBtn?.addEventListener('click', () => {
    discardModal?.classList.remove('active');
    modal?.classList.remove('active');
    formIsDirty = false;
    pendingPhotoBase64 = null;
  });
}

window.openEditProfile = function() {
  const modal = document.getElementById('edit-profile-modal');
  const store = window.apexStore ? window.apexStore.get() : null;
  const profile = getUserProfileData(store);

  populateEditProfileForm(profile);
  formIsDirty = false;
  pendingPhotoBase64 = null;

  if (modal) {
    modal.classList.add('active');
    modal.style.display = 'flex';
    modal.style.opacity = '1';
    modal.style.pointerEvents = 'auto';
  }
};

function populateEditProfileForm(profile) {
  const nameInput = document.getElementById('edit-profile-fullname');
  const roleInput = document.getElementById('edit-profile-role');
  const deptSelect = document.getElementById('edit-profile-department');

  if (nameInput) nameInput.value = profile.fullName || '';
  if (roleInput) roleInput.value = profile.role || '';
  if (deptSelect && profile.department) deptSelect.value = profile.department;
}

function handleProfilePhotoChange(e) {
  const file = e.target.files[0];
  if (!file) return;

  const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
  if (!validTypes.includes(file.type.toLowerCase())) {
    window.showToast('Invalid File Type', 'Please upload a valid image file (JPG, PNG, or WEBP).', 'warning');
    return;
  }

  if (file.size > 5 * 1024 * 1024) {
    window.showToast('File Too Large', 'Profile photo size must be less than 5MB.', 'warning');
    return;
  }

  const reader = new FileReader();
  reader.onload = (evt) => {
    pendingPhotoBase64 = evt.target.result;
    formIsDirty = true;

    const previewImg = document.getElementById('edit-profile-photo-preview');
    if (previewImg) previewImg.src = pendingPhotoBase64;
    window.showToast('Photo Ready', 'Click "Save Changes" to apply your new profile photo.', 'info');
  };
  reader.readAsDataURL(file);
}

function saveProfileChanges() {
  const nameVal = document.getElementById('edit-profile-fullname')?.value.trim();
  const roleVal = document.getElementById('edit-profile-role')?.value.trim();
  const deptVal = document.getElementById('edit-profile-department')?.value;

  if (!nameVal) {
    window.showToast('Validation Error', 'Full Name is required.', 'warning');
    return;
  }

  const data = window.apexStore.get();
  if (!data.settings) data.settings = {};
  if (!data.settings.userProfile) data.settings.userProfile = {};

  data.settings.userProfile.fullName = nameVal;
  data.settings.userProfile.role = roleVal || 'System Administrator';
  data.settings.userProfile.department = deptVal || 'Executive Operations';

  if (pendingPhotoBase64) {
    data.settings.userProfile.profilePhoto = pendingPhotoBase64;
  }

  window.apexStore.save(data);
  window.apexStore.addSystemLog('Profile', 'Updated', `Updated user profile parameters for ${nameVal}.`);

  const modal = document.getElementById('edit-profile-modal');
  if (modal) {
    modal.classList.remove('active');
    modal.style.display = 'none';
    modal.style.opacity = '0';
  }
  formIsDirty = false;
  pendingPhotoBase64 = null;

  loadUserProfile();
  window.showToast('Profile Updated', 'Your profile details have been saved.', 'success');
}

function cancelProfileEdit() {
  const modal = document.getElementById('edit-profile-modal');
  const discardModal = document.getElementById('discard-changes-modal');

  if (formIsDirty) {
    if (discardModal) {
      discardModal.classList.add('active');
      discardModal.style.display = 'flex';
    }
  } else {
    if (modal) {
      modal.classList.remove('active');
      modal.style.display = 'none';
    }
    pendingPhotoBase64 = null;
  }
}

/**
 * Initialize Session Logout Handlers
 */
function initLogoutHandler() {
  const logoutBtn = document.getElementById('logout-btn');
  const logoutModal = document.getElementById('logout-modal');
  const cancelLogoutBtn = document.getElementById('cancel-logout-btn');
  const confirmLogoutBtn = document.getElementById('confirm-logout-btn');

  logoutBtn?.addEventListener('click', (e) => {
    e.preventDefault();
    if (logoutModal) {
      logoutModal.classList.add('active');
      logoutModal.style.display = 'flex';
      logoutModal.style.opacity = '1';
      logoutModal.style.pointerEvents = 'auto';
    } else {
      performLogoutRedirect();
    }
  });

  cancelLogoutBtn?.addEventListener('click', () => {
    if (logoutModal) {
      logoutModal.classList.remove('active');
      logoutModal.style.display = 'none';
      logoutModal.style.opacity = '0';
      logoutModal.style.pointerEvents = 'none';
    }
  });

  confirmLogoutBtn?.addEventListener('click', () => {
    performLogoutRedirect();
  });
}

function performLogoutRedirect() {
  if (window.apexStore && window.apexStore.logout) {
    window.apexStore.logout();
  } else {
    window.location.replace('login.html');
  }
}
