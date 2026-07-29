// G1 INTERNS WORKFORCE MANAGEMENT PLATFORM - HISTORY & AUDIT LOG ENGINE

document.addEventListener('DOMContentLoaded', () => {
  renderHistoryKPIs();
  renderHistoryTable();
  initHistoryControls();

  window.addEventListener('apexDataChanged', () => {
    renderHistoryKPIs();
    renderHistoryTable();
  });

  window.addEventListener('apexLangChanged', () => {
    renderHistoryKPIs();
    renderHistoryTable();
  });
});

function renderHistoryKPIs() {
  const data = window.apexStore ? window.apexStore.get() : { systemLogs: [] };
  const logs = data.systemLogs || [];

  const totalEl = document.getElementById('kpi-total-logs');
  const workerEl = document.getElementById('kpi-worker-logs');
  const projectEl = document.getElementById('kpi-project-logs');
  const payrollEl = document.getElementById('kpi-payroll-logs');

  const workerCount = logs.filter(l => l.category === 'Worker' || l.category === 'Employees').length;
  const projectCount = logs.filter(l => l.category === 'Project' || l.category === 'Projects').length;
  const payrollCount = logs.filter(l => l.category === 'Payroll' || l.category === 'Attendance').length;

  if (totalEl) totalEl.textContent = logs.length;
  if (workerEl) workerEl.textContent = workerCount;
  if (projectEl) projectEl.textContent = projectCount;
  if (payrollEl) payrollEl.textContent = payrollCount;
}

function renderHistoryTable() {
  const tableBody = document.getElementById('history-table-body');
  const counterLabel = document.getElementById('history-counter-label');
  if (!tableBody) return;

  const data = window.apexStore ? window.apexStore.get() : { systemLogs: [] };
  let logs = [...(data.systemLogs || [])];

  const searchQ = document.getElementById('history-search')?.value.toLowerCase().trim() || '';
  const categoryFilter = document.getElementById('history-category-filter')?.value || 'ALL';
  const dateFilter = document.getElementById('history-date-filter')?.value || '';

  if (searchQ) {
    logs = logs.filter(l => 
      (l.description && l.description.toLowerCase().includes(searchQ)) ||
      (l.action && l.action.toLowerCase().includes(searchQ)) ||
      (l.category && l.category.toLowerCase().includes(searchQ)) ||
      (l.user && l.user.toLowerCase().includes(searchQ))
    );
  }

  if (categoryFilter !== 'ALL') {
    logs = logs.filter(l => l.category === categoryFilter || (l.category && l.category.toLowerCase() === categoryFilter.toLowerCase()));
  }

  if (dateFilter) {
    logs = logs.filter(l => l.date === dateFilter || (l.timestamp && l.timestamp.startsWith(dateFilter)));
  }

  if (counterLabel) {
    counterLabel.textContent = `Showing ${logs.length} log ${logs.length === 1 ? 'entry' : 'entries'}`;
  }

  if (logs.length === 0) {
    tableBody.innerHTML = `
      <tr>
        <td colspan="5" style="text-align: center; padding: 40px 20px; color: var(--text-muted);">
          <div style="font-size: 2.2rem; margin-bottom: 8px;">📜</div>
          <div style="font-weight: 700; color: white;">No Audit Log Entries Found</div>
          <div style="font-size: 0.82rem; margin-top: 4px;">System activity history will be recorded as actions are taken.</div>
        </td>
      </tr>
    `;
    return;
  }

  tableBody.innerHTML = logs.map(l => {
    let categoryBadgeClass = 'badge-primary';
    let categoryIcon = '📜';

    const catLower = String(l.category || '').toLowerCase();
    if (catLower.includes('employee') || catLower.includes('worker')) {
      categoryBadgeClass = 'badge-success';
      categoryIcon = '👷';
    } else if (catLower.includes('project')) {
      categoryBadgeClass = 'badge-warning';
      categoryIcon = '🏗️';
    } else if (catLower.includes('payroll')) {
      categoryBadgeClass = 'badge-success';
      categoryIcon = '💰';
    } else if (catLower.includes('attendance')) {
      categoryBadgeClass = 'badge-info';
      categoryIcon = '⏱️';
    } else if (catLower.includes('setting')) {
      categoryBadgeClass = 'badge-warning';
      categoryIcon = '⚙️';
    }

    const timeFormatted = l.timestamp ? new Date(l.timestamp).toLocaleString() : `${l.date || ''} ${l.time || ''}`;

    return `
      <tr>
        <td>
          <span style="font-family: monospace; font-weight: 700; color: white;">${timeFormatted}</span>
        </td>
        <td>
          <span class="badge ${categoryBadgeClass}">${categoryIcon} ${l.category || 'System'}</span>
        </td>
        <td>
          <span style="font-weight: 800; color: #06b6d4;">${l.action || 'Event'}</span>
        </td>
        <td style="color: var(--text-primary); font-size: 0.85rem; max-width: 360px;">
          ${l.description || ''}
        </td>
        <td>
          <div style="display: flex; align-items: center; gap: 6px;">
            <div style="width: 24px; height: 24px; border-radius: 50%; background: linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%); color: white; display: flex; align-items: center; justify-content: center; font-size: 0.7rem; font-weight: 800;">
              ${(l.user || 'P')[0].toUpperCase()}
            </div>
            <span style="font-size: 0.82rem; font-weight: 700; color: white;">${l.user || 'Pradip Wavre'}</span>
          </div>
        </td>
      </tr>
    `;
  }).join('');

  if (window.apexI18n) {
    window.apexI18n.applyTranslations();
  }
}

function initHistoryControls() {
  document.getElementById('history-search')?.addEventListener('input', renderHistoryTable);
  document.getElementById('history-category-filter')?.addEventListener('change', renderHistoryTable);
  document.getElementById('history-date-filter')?.addEventListener('change', renderHistoryTable);

  document.getElementById('history-clear-filter-btn')?.addEventListener('click', () => {
    const searchInput = document.getElementById('history-search');
    const categorySelect = document.getElementById('history-category-filter');
    const dateInput = document.getElementById('history-date-filter');

    if (searchInput) searchInput.value = '';
    if (categorySelect) categorySelect.value = 'ALL';
    if (dateInput) dateInput.value = '';

    renderHistoryTable();
    if (typeof window.showToast === 'function') window.showToast('Filters Reset', 'Displaying full system audit history trail.', 'info');
  });

  document.getElementById('export-history-btn')?.addEventListener('click', () => {
    const data = window.apexStore ? window.apexStore.get() : { systemLogs: [] };
    const logs = data.systemLogs || [];

    if (logs.length === 0) {
      if (typeof window.showToast === 'function') window.showToast('No Logs', 'There are no audit log entries to export.', 'warning');
      return;
    }

    let csvContent = 'data:text/csv;charset=utf-8,ID,Timestamp,Date,Time,Category,Action,Description,User\n';
    logs.forEach(l => {
      const cleanDesc = (l.description || '').replace(/"/g, '""');
      csvContent += `"${l.id}","${l.timestamp}","${l.date}","${l.time}","${l.category}","${l.action}","${cleanDesc}","${l.user || 'Pradip Wavre'}"\n`;
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `G1_Audit_History_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    if (typeof window.showToast === 'function') window.showToast('Audit Log Exported', 'Downloaded system activity history CSV file.', 'success');
  });

  document.getElementById('clear-history-btn')?.addEventListener('click', () => {
    if (confirm('Are you sure you want to clear all system audit log history entries?\nThis action cannot be undone.')) {
      if (window.apexStore) {
        window.apexStore.clearSystemLogs();
      }
      renderHistoryKPIs();
      renderHistoryTable();
      if (typeof window.showToast === 'function') window.showToast('History Cleared', 'Cleared all system audit log history entries.', 'info');
    }
  });
}
