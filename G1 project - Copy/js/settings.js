// ApexWork Ultimate Settings Script Logic - Grid Layout & Master Save Handler

document.addEventListener('DOMContentLoaded', () => {
  loadSettingsOptions();
  window.addEventListener('apexLangChanged', () => {
    if (window.apexI18n) window.apexI18n.applyTranslations();
  });
});

function loadSettingsOptions() {
  const data = window.apexStore.get();
  const settings = data.settings || {};

  const currencySelect = document.getElementById('setting-currency');
  const clockFormatSelect = document.getElementById('setting-clock-format');
  const masterForm = document.getElementById('settings-master-form');

  // Load current values
  if (currencySelect) currencySelect.value = settings.currency || 'INR ₹';
  if (clockFormatSelect) clockFormatSelect.value = settings.clockFormat || '24';

  if (window.apexI18n) {
    window.apexI18n.applyTranslations();
  }

  masterForm?.addEventListener('submit', (e) => {
    e.preventDefault();

    const currency = currencySelect?.value || 'INR ₹';
    const clockFormat = clockFormatSelect?.value || '24';

    // Save into ApexStore
    data.settings = data.settings || {};
    data.settings.currency = currency;
    data.settings.clockFormat = clockFormat;

    window.apexStore.save(data);
    window.apexStore.addSystemLog('Settings', 'Updated', `Updated system configuration preferences (Currency: ${currency}, Clock: ${clockFormat}h).`);
    window.showToast('Settings Saved', 'Currency preference and clock format updated successfully across the website!', 'success');
  });
}
