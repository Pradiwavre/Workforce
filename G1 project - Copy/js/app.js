function purgeAnalyticsFromDOM() {
  try {
    document.querySelectorAll('a[href*="analytics"], button[data-target*="analytics"], [data-nav="analytics"]').forEach(el => el.remove());
    document.querySelectorAll('a, button, li, .nav-item, .sidebar-link, .menu-item, .nav-link').forEach(el => {
      const text = (el.textContent || '').trim().toLowerCase();
      if (text === 'analytics' || text.includes('analytics')) {
        const tag = el.tagName.toLowerCase();
        if (tag === 'a' || tag === 'button' || tag === 'li' || el.classList.contains('nav-item') || el.classList.contains('sidebar-link') || el.classList.contains('menu-item')) {
          el.remove();
        }
      }
    });
  } catch (e) {}
}

(function autoPurgeAnalytics() {
  purgeAnalyticsFromDOM();
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', purgeAnalyticsFromDOM);
  } else {
    purgeAnalyticsFromDOM();
  }
  setInterval(purgeAnalyticsFromDOM, 200);
})();

function bootAppShell() {
  try {
    initAppShell();
  } catch (e) {
    console.error('Error in initAppShell:', e);
  }
  try {
    initThemeEngine();
  } catch (e) {
    console.error('Error in initThemeEngine:', e);
  }
  try {
    initPersonaSwitcher();
  } catch (e) {
    console.error('Error in initPersonaSwitcher:', e);
  }
  try {
    initLanguageSwitcher();
  } catch (e) {
    console.error('Error in initLanguageSwitcher:', e);
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootAppShell);
} else {
  bootAppShell();
}

function getActiveProfilePhoto() {
  try {
    const saved = localStorage.getItem('g1_user_profile_photo');
    if (saved) return saved;
    const store = (window.apexStore && window.apexStore.get) ? window.apexStore.get() : {};
    return store.settings?.userProfile?.profilePhoto || 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80';
  } catch (e) {
    return 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80';
  }
}

function initAppShell() {
  // Immediately purge any lingering analytics navigation elements from the DOM
  document.querySelectorAll('a[href*="analytics"], .action-chip-btn[href*="analytics"]').forEach(el => el.remove());

  const layout = document.getElementById('app-layout');
  if (!layout) return;

  const mainWrapper = layout.querySelector('.main-wrapper');
  if (!mainWrapper) return;

  // Sync avatar images immediately
  syncHeaderAvatar();

  // Prevent duplicate header injection
  if (mainWrapper.querySelector('.top-header')) {
    mainWrapper.querySelectorAll('a[href*="analytics"]').forEach(el => el.remove());
    syncHeaderAvatar();
    return;
  }

  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  const activePhoto = getActiveProfilePhoto();

  const navItems = [
    { label: 'Dashboard', icon: '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>', url: 'index.html' },
    { label: 'Employees', icon: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>', url: 'employees.html' },
    { label: 'Projects', icon: '<path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/><line x1="12" y1="11" x2="12" y2="17"/><line x1="9" y1="14" x2="15" y2="14"/>', url: 'projects.html' },
    { label: 'Attendance', icon: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>', url: 'attendance.html' },
    { label: 'Payroll', icon: '<line x1="12" x2="12" y1="2" y2="22"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>', url: 'payroll.html' },
    { label: 'Settings', icon: '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.38a2 2 0 0 0-.73-2.73l-.15-.1a2 2 0 0 1-1-1.72v-.51a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>', url: 'settings.html' },
    { label: 'History', icon: '<path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>', url: 'history.html' }
  ];

  const topHeaderHTML = `
    <header class="top-header">
      <div class="header-brand">
        <div class="brand-title-group" style="display: flex; flex-direction: column; justify-content: center; line-height: 1;">
          <div class="brand-name" style="font-size: 1.25rem; font-weight: 900; color: white; letter-spacing: 0.06em; line-height: 1;">G1</div>
          <div class="brand-subtext" style="font-size: 0.62rem; font-weight: 800; color: #06b6d4; letter-spacing: 0.16em; text-transform: uppercase; margin-top: 1px;">INTERNS</div>
        </div>
      </div>

      <nav class="top-nav">
        ${navItems.map(item => `
          <a href="${item.url}" class="nav-item ${currentPath === item.url || (currentPath === '' && item.url === 'index.html') ? 'active' : ''}">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">${item.icon}</svg>
            <span>${item.label}</span>
            ${item.badge ? `<span class="nav-badge">${item.badge}</span>` : ''}
          </a>
        `).join('')}
      </nav>

      <div class="header-right">
        <!-- Professional Language Switcher -->
        <div class="lang-switcher-wrap">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color: var(--accent-primary); flex-shrink: 0;"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>
          <select id="lang-select">
            <option value="en">🇬🇧 English</option>
            <option value="mr">🇮🇳 Marathi (मराठी)</option>
            <option value="hi">🇮🇳 Hindi (हिंदी)</option>
            <option value="ta">🇮🇳 Tamil (தமிழ்)</option>
            <option value="te">🇮🇳 Telugu (తెలుగు)</option>
            <option value="kn">🇮🇳 Kannada (ಕನ್ನಡ)</option>
            <option value="bn">🇮🇳 Bengali (বাংলা)</option>
            <option value="gu">🇮🇳 Gujarati (ગુજરાતી)</option>
            <option value="ml">🇮🇳 Malayalam (മലയാളം)</option>
            <option value="pa">🇮🇳 Punjabi (ਪੰਜਾਬੀ)</option>
            <option value="es">🇪🇸 Spanish (Español)</option>
            <option value="fr">🇫🇷 French (Français)</option>
            <option value="de">🇩🇪 German (Deutsch)</option>
            <option value="ja">🇯🇵 Japanese (日本語)</option>
          </select>
        </div>

        <button class="header-btn" id="theme-toggle-btn" title="Toggle Theme">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>
        </button>

        <a href="profile.html" class="user-avatar" id="current-user-avatar" title="View User Profile & Account Settings" style="text-decoration: none; cursor: pointer; display: flex; align-items: center; justify-content: center; overflow: hidden; background: linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%);"></a>
      </div>
    </header>
  `;

  const headerContainer = document.createElement('div');
  headerContainer.innerHTML = topHeaderHTML;
  mainWrapper.prepend(headerContainer.firstElementChild);

  // Sync user profile photo from store if updated
  syncHeaderAvatar();
  window.addEventListener('apexDataChanged', syncHeaderAvatar);

  // Toast Container
  if (!document.getElementById('toast-container')) {
    const toastBox = document.createElement('div');
    toastBox.id = 'toast-container';
    document.body.appendChild(toastBox);
  }
}

function getInitials(name) {
  if (!name) return 'AD';
  const parts = String(name).trim().split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }
  return parts[0].substring(0, Math.min(2, parts[0].length)).toUpperCase();
}

function syncHeaderAvatar() {
  try {
    const photo = localStorage.getItem('g1_user_profile_photo');
    const store = (window.apexStore && window.apexStore.get) ? window.apexStore.get() : {};
    const profile = store.settings?.userProfile || {};
    const activePhoto = photo || (profile.profilePhoto && String(profile.profilePhoto).startsWith('data:image') ? profile.profilePhoto : null);
    const fullName = profile.fullName || 'Administrator';
    const initials = getInitials(fullName);

    const avatarEls = document.querySelectorAll('#current-user-avatar, .user-avatar-box');
    avatarEls.forEach(box => {
      if (!box) return;
      if (activePhoto) {
        box.innerHTML = `<img src="${activePhoto}" alt="${fullName}" style="width: 100%; height: 100%; object-fit: cover;">`;
      } else {
        box.style.background = 'linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%)';
        box.style.color = '#ffffff';
        box.style.display = 'flex';
        box.style.alignItems = 'center';
        box.style.justifyContent = 'center';
        box.style.fontWeight = '800';
        box.style.fontSize = '0.95rem';
        box.innerHTML = `<span>${initials}</span>`;
      }
    });
  } catch (e) {
    console.error('Error syncing header avatar:', e);
  }
}

function initThemeEngine() {
  const store = (window.apexStore && window.apexStore.get) ? window.apexStore.get() : { settings: {} };
  const theme = store.settings?.theme || 'dark';
  document.documentElement.setAttribute('data-theme', theme);

  const themeBtn = document.getElementById('theme-toggle-btn');
  themeBtn?.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme') || 'dark';
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    
    if (window.apexStore && window.apexStore.get) {
      const data = window.apexStore.get();
      if (!data.settings) data.settings = {};
      data.settings.theme = next;
      window.apexStore.save(data);
    }
    
    showToast('Theme Updated', `Switched to ${next} theme mode.`, 'info');
  });
}

function initPersonaSwitcher() {
  const personaSelect = document.getElementById('persona-select');
  if (!personaSelect) return;

  const data = window.apexStore.get();
  personaSelect.value = data.settings.activePersona || 'admin';

  personaSelect.addEventListener('change', (e) => {
    const persona = e.target.value;
    data.settings.activePersona = persona;
    window.apexStore.save(data);

    let name = 'Sarah Jenkins';
    let role = 'Administrator';
    if (persona === 'manager') { name = 'Aaliyah Patel'; role = 'HR Manager'; }
    if (persona === 'employee') { name = 'James Harrison'; role = 'Frontend Developer'; }

    document.getElementById('current-user-name').textContent = name;
    document.getElementById('current-user-role').textContent = role;
    document.getElementById('current-user-avatar').textContent = name.split(' ').map(n=>n[0]).join('');

    showToast('Persona Changed', `Now acting as ${name} (${role}).`, 'success');
  });
}

function initLanguageSwitcher() {
  const langSelect = document.getElementById('lang-select');
  if (!langSelect || !window.apexI18n) return;

  langSelect.value = window.apexI18n.currentLang || 'en';
  window.apexI18n.applyTranslations();

  langSelect.addEventListener('change', (e) => {
    const selectedLang = e.target.value;
    window.apexI18n.setLanguage(selectedLang);
    const langNames = {
      en: 'English', mr: 'Marathi (मराठी)', hi: 'Hindi (हिंदी)',
      ta: 'Tamil (தமிழ்)', te: 'Telugu (తెలుగు)', kn: 'Kannada (ಕನ್ನಡ)',
      bn: 'Bengali (বাংলা)', gu: 'Gujarati (ગુજરાતી)', ml: 'Malayalam (മലയാളം)',
      pa: 'Punjabi (ਪੰਜਾਬੀ)', es: 'Spanish (Español)', fr: 'French (Français)',
      de: 'German (Deutsch)', ja: 'Japanese (日本語)'
    };
    showToast('Language Changed', `Switched display language to ${langNames[selectedLang] || selectedLang}.`, 'success');
  });

  // Re-apply translations reactively whenever dynamic data renders
  window.addEventListener('apexDataChanged', () => {
    setTimeout(() => {
      if (window.apexI18n) window.apexI18n.applyTranslations();
    }, 50);
  });
}

// Global Toast Notification Helper
window.showToast = function(title, message, type = 'info') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast';

  const iconColors = {
    success: '#10b981',
    danger: '#f43f5e',
    warning: '#f59e0b',
    info: '#6366f1'
  };

  toast.style.borderColor = iconColors[type] || '#6366f1';
  toast.innerHTML = `
    <div style="width: 10px; height: 10px; border-radius: 50%; background: ${iconColors[type]};"></div>
    <div>
      <div style="font-weight: 700; font-size: 0.85rem;">${title}</div>
      <div style="font-size: 0.75rem; color: var(--text-secondary);">${message}</div>
    </div>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100%)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
};
