// G1 INTERNS WORKFORCE MANAGEMENT PLATFORM - DASHBOARD ENGINE

document.addEventListener('DOMContentLoaded', () => {
  updateDashboardGreeting();
  initLiveClock();
  renderDashboardMetrics();
  initTimeClockWidget();
  initChartFilterListeners();
  renderWeeklyHoursChart();
  renderRecentActivity();

  // Auto-recalculate & refresh live on data or language changes
  window.addEventListener('apexDataChanged', () => {
    updateDashboardGreeting();
    renderDashboardMetrics();
    renderRecentActivity();
    renderWeeklyHoursChart();
  });

  window.addEventListener('apexLangChanged', () => {
    updateDashboardGreeting();
    renderDashboardMetrics();
    renderRecentActivity();
    renderWeeklyHoursChart();
  });
});

function updateDashboardGreeting() {
  const greetingEl = document.getElementById('dashboard-user-greeting');
  if (!greetingEl) return;

  const now = new Date();
  const hrs = now.getHours();
  let salutationKey = 'goodMorning';
  let fallbackSalutation = 'Good Morning';
  if (hrs >= 12 && hrs < 17) {
    salutationKey = 'goodAfternoon';
    fallbackSalutation = 'Good Afternoon';
  } else if (hrs >= 17 || hrs < 4) {
    salutationKey = 'goodEvening';
    fallbackSalutation = 'Good Evening';
  }

  const salutation = (window.apexI18n && window.apexI18n.t) 
    ? window.apexI18n.t(salutationKey) 
    : fallbackSalutation;

  const data = window.apexStore ? window.apexStore.get() : {};
  const profileName = data.settings?.userProfile?.fullName || 'System User';

  greetingEl.innerHTML = `${salutation}, ${profileName} 👋`;
}

let currentChartRange = 'thisweek';

function initChartFilterListeners() {
  const btnThisWeek = document.getElementById('chart-filter-thisweek');
  const btnLastWeek = document.getElementById('chart-filter-lastweek');
  const btnMonth = document.getElementById('chart-filter-month');

  btnThisWeek?.addEventListener('click', () => {
    currentChartRange = 'thisweek';
    setActiveFilterBtn(btnThisWeek);
    renderWeeklyHoursChart();
  });
  btnLastWeek?.addEventListener('click', () => {
    currentChartRange = 'lastweek';
    setActiveFilterBtn(btnLastWeek);
    renderWeeklyHoursChart();
  });
  btnMonth?.addEventListener('click', () => {
    currentChartRange = 'month';
    setActiveFilterBtn(btnMonth);
    renderWeeklyHoursChart();
  });
}

function setActiveFilterBtn(activeBtn) {
  [document.getElementById('chart-filter-thisweek'), document.getElementById('chart-filter-lastweek'), document.getElementById('chart-filter-month')].forEach(btn => btn?.classList.remove('active'));
  activeBtn?.classList.add('active');
}

function initLiveClock() {
  const clockEl = document.getElementById('live-timer');
  const dateEl = document.getElementById('live-date');
  const widgetTimerEl = document.getElementById('clock-widget-timer');
  const widgetDateEl = document.getElementById('clock-widget-date');

  function update() {
    const data = window.apexStore ? window.apexStore.get() : {};
    const is12Hour = data.settings?.clockFormat === '12';

    const now = new Date();
    let timeStr = '';
    if (is12Hour) {
      let hours = now.getHours();
      const ampm = hours >= 12 ? 'PM' : 'AM';
      hours = hours % 12 || 12;
      const mins = String(now.getMinutes()).padStart(2, '0');
      const secs = String(now.getSeconds()).padStart(2, '0');
      timeStr = `${String(hours).padStart(2, '0')}:${mins}:${secs} ${ampm}`;
    } else {
      const hours = String(now.getHours()).padStart(2, '0');
      const mins = String(now.getMinutes()).padStart(2, '0');
      const secs = String(now.getSeconds()).padStart(2, '0');
      timeStr = `${hours}:${mins}:${secs}`;
    }

    const dateOptions = { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' };
    const formattedDate = now.toLocaleDateString('en-US', dateOptions);

    if (clockEl) clockEl.textContent = timeStr;
    if (dateEl) dateEl.textContent = formattedDate;
    if (widgetTimerEl) widgetTimerEl.textContent = timeStr;
    if (widgetDateEl) widgetDateEl.textContent = formattedDate;

    updateDashboardGreeting();
  }

  update();
  setInterval(update, 1000);
}

function renderDashboardMetrics() {
  const data = window.apexStore ? window.apexStore.get() : { employees: [], attendanceLogs: [] };
  const employees = data.employees || [];
  const activeCount = employees.filter(e => String(e.status || '').toLowerCase() === 'active').length;
  
  const logs = data.attendanceLogs || [];
  const totalWorkedHours = logs.reduce((acc, l) => acc + (parseFloat(l.totalHours) || 0), 0);
  
  const totalPayroll = employees.reduce((acc, e) => {
    const rate = parseFloat(e.hourlyRate || e.wage) || 500;
    const empLogs = logs.filter(l => String(l.empId || l.emp_id).toLowerCase() === String(e.id).toLowerCase());
    const empHours = empLogs.reduce((hAcc, l) => hAcc + (parseFloat(l.totalHours) || 0), 0);
    return acc + (empHours * rate);
  }, 0);

  const formatCurrency = (val) => {
    const sym = window.apexStore ? window.apexStore.getCurrencySymbol() : '₹';
    return sym + Math.round(val).toLocaleString('en-IN');
  };

  const empEl = document.getElementById('metric-employees');
  const hrsEl = document.getElementById('metric-hours');
  const payEl = document.getElementById('metric-payroll');

  if (empEl) empEl.textContent = activeCount;
  if (hrsEl) hrsEl.textContent = `${totalWorkedHours.toFixed(1)} hrs`;
  if (payEl) payEl.textContent = formatCurrency(totalPayroll);
}

function initTimeClockWidget() {
  const clockBtn = document.getElementById('btn-clock-action');
  const statusBadge = document.getElementById('clock-status-badge');
  if (!clockBtn || !statusBadge) return;

  function updateWidgetUI() {
    const data = window.apexStore ? window.apexStore.get() : { employees: [] };
    const employees = data.employees || [];

    if (employees.length === 0) {
      statusBadge.className = 'clock-status clocked-out';
      statusBadge.textContent = '● No Active Staff';
      clockBtn.className = 'btn-clock in';
      clockBtn.innerHTML = '+ Add Employee';
      return;
    }

    statusBadge.className = 'clock-status clocked-in';
    statusBadge.textContent = `● Active Workforce (${employees.length})`;
    clockBtn.className = 'btn-clock in';
    clockBtn.innerHTML = '📋 Manage Roster';
  }

  updateWidgetUI();

  clockBtn.addEventListener('click', () => {
    window.location.href = 'employees.html';
  });
}

function renderWeeklyHoursChart() {
  const container = document.getElementById('dashboard-weekly-chart');
  if (!container) return;

  const data = window.apexStore ? window.apexStore.get() : { attendanceLogs: [] };
  const logs = data.attendanceLogs || [];

  if (logs.length === 0) {
    container.innerHTML = `
      <div style="text-align: center; padding: 40px 20px; color: #94a3b8;">
        <div style="font-size: 2.5rem; margin-bottom: 8px;">📊</div>
        <div style="font-weight: 700; font-size: 1rem; color: white;">No Shift Logs Recorded Yet</div>
        <div style="font-size: 0.85rem; margin-top: 4px;">Log attendance shifts to generate weekly workforce analytics.</div>
      </div>
    `;
    return;
  }

  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const daySums = [0, 0, 0, 0, 0, 0, 0];

  logs.forEach(l => {
    if (!l.date) return;
    const d = new Date(l.date);
    let dayIdx = d.getDay() - 1; // 0 = Mon, 6 = Sun
    if (dayIdx < 0) dayIdx = 6;
    daySums[dayIdx] += (parseFloat(l.totalHours) || 0);
  });

  const maxVal = Math.max(...daySums, 10);

  container.innerHTML = `
    <div style="display: flex; align-items: flex-end; justify-content: space-between; height: 180px; gap: 12px; padding-top: 20px;">
      ${days.map((day, idx) => {
        const hrs = daySums[idx];
        const pct = Math.min(100, Math.round((hrs / maxVal) * 100));
        return `
          <div style="flex: 1; display: flex; flex-direction: column; align-items: center; gap: 8px;">
            <div style="font-size: 0.75rem; font-weight: 700; color: #38bdf8;">${hrs > 0 ? hrs.toFixed(1) + 'h' : ''}</div>
            <div style="width: 100%; height: 120px; background: rgba(255,255,255,0.05); border-radius: 8px; display: flex; align-items: flex-end; overflow: hidden;">
              <div style="width: 100%; height: ${pct}%; background: linear-gradient(180deg, #38bdf8 0%, #3b82f6 100%); border-radius: 8px 8px 0 0; transition: height 0.4s ease;"></div>
            </div>
            <div style="font-size: 0.78rem; font-weight: 600; color: #94a3b8;">${day}</div>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

function renderRecentActivity() {
  const container = document.getElementById('recent-activity-list');
  if (!container) return;

  const data = window.apexStore ? window.apexStore.get() : { systemLogs: [] };
  const logs = (data.systemLogs || []).slice(0, 5);

  if (logs.length === 0) {
    container.innerHTML = `
      <div style="text-align: center; padding: 24px; color: #94a3b8; font-size: 0.9rem;">
        No recent activity logged yet.
      </div>
    `;
    return;
  }

  container.innerHTML = logs.map(l => `
    <div style="display: flex; align-items: center; gap: 14px; padding: 12px 0; border-bottom: 1px solid rgba(255,255,255,0.06);">
      <div style="width: 36px; height: 36px; border-radius: 50%; background: rgba(56,189,248,0.15); color: #38bdf8; display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 0.9rem; flex-shrink: 0;">
        ⚡
      </div>
      <div style="flex: 1; min-width: 0;">
        <div style="font-weight: 700; font-size: 0.88rem; color: white;">${l.description}</div>
        <div style="font-size: 0.75rem; color: #94a3b8; margin-top: 2px;">${l.user} • ${l.date || ''} ${l.time || ''}</div>
      </div>
    </div>
  `).join('');
}
