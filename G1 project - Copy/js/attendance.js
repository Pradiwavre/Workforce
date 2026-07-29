// G1 INTERNS WORKFORCE MANAGEMENT PLATFORM - ATTENDANCE MODULE ENGINE

let currentEditingLogId = null;
const _initNow = new Date();
let calCurrentYear = _initNow.getFullYear();
let calCurrentMonth = _initNow.getMonth();
let selectedFilterDate = '';

function getTodayLocalDateString() {
  const d = new Date();
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

document.addEventListener('DOMContentLoaded', () => {
  renderAttendanceLogs();
  initAttendanceControls();
  initDigitalCalendarPicker();
  initEditModal();
  initMarkAttendanceModal();

  window.addEventListener('apexDataChanged', () => {
    renderAttendanceLogs();
    populateEmployeeDropdowns();
  });

  window.addEventListener('apexLangChanged', () => {
    renderAttendanceLogs();
    populateEmployeeDropdowns();
  });
});

function parseTimeToMinutes(timeStr) {
  if (!timeStr) return null;
  const str = String(timeStr).trim().toUpperCase();
  if (str === 'IN PROGRESS' || str === 'ACTIVE') return null;

  const isPM = str.includes('PM');
  const isAM = str.includes('AM');

  const clean = str.replace(/AM|PM/g, '').trim();
  const parts = clean.split(':');
  if (parts.length < 2) return null;

  let hours = parseInt(parts[0], 10);
  const mins = parseInt(parts[1], 10);

  if (isNaN(hours) || isNaN(mins)) return null;

  if (isPM && hours < 12) hours += 12;
  if (isAM && hours === 12) hours = 0;

  return hours * 60 + mins;
}

function timeToMinutes(timeStr) {
  const m = parseTimeToMinutes(timeStr);
  return m !== null ? m : 0;
}

function calculateLiveHours(inStr, outStr) {
  const inMins = parseTimeToMinutes(inStr);
  const outMins = parseTimeToMinutes(outStr);

  if (inMins === null || outMins === null) return 0.0;

  let diffMins = outMins - inMins;
  if (diffMins < 0) {
    diffMins += 24 * 60; // Overnight shift calculation
  }

  const hrs = diffMins / 60;
  return Math.round(hrs * 100) / 100;
}

function hasOverlappingShift(logs, empId, empName, date, newCheckIn, newCheckOut, excludeLogId = null) {
  const newStart = timeToMinutes(newCheckIn);
  let newEnd = timeToMinutes(newCheckOut);
  if (newEnd <= newStart && newCheckOut !== 'In Progress') newEnd = newStart + 480;

  return logs.some(l => {
    if (excludeLogId && l.id === excludeLogId) return false;
    
    const sameEmp = (l.empId && l.empId === empId) || (l.empName && empName && l.empName.toLowerCase() === empName.toLowerCase());
    const sameDate = l.date === date;
    
    if (!sameEmp || !sameDate) return false;

    const existingStart = timeToMinutes(l.checkIn);
    let existingEnd = timeToMinutes(l.checkOut);
    if (existingEnd <= existingStart && l.checkOut !== 'In Progress') existingEnd = existingStart + 480;

    return (newStart < existingEnd && newEnd > existingStart);
  });
}

function populateEmployeeDropdowns() {
  const data = window.apexStore ? window.apexStore.get() : { employees: [] };
  const markEmpSelect = document.getElementById('mark-emp-select');
  if (!markEmpSelect) return;

  const employees = data.employees || [];
  if (employees.length === 0) {
    markEmpSelect.innerHTML = `<option value="">No employees found - Add employee first</option>`;
  } else {
    markEmpSelect.innerHTML = employees.map(e => `<option value="${e.id}">${e.name} (${e.department})</option>`).join('');
  }
}

function renderAttendanceLogs() {
  const tableBody = document.getElementById('attendance-table-body');
  if (!tableBody) return;

  const data = window.apexStore ? window.apexStore.get() : { attendanceLogs: [], employees: [] };
  let logs = [...(data.attendanceLogs || [])];

  const searchQ = document.getElementById('att-search')?.value.toLowerCase().trim() || '';

  if (searchQ) {
    logs = logs.filter(l => (l.empName && l.empName.toLowerCase().includes(searchQ)) || (l.status && l.status.toLowerCase().includes(searchQ)));
  }

  if (selectedFilterDate) {
    logs = logs.filter(l => l.date === selectedFilterDate);
  }

  if (logs.length === 0) {
    tableBody.innerHTML = `
      <tr>
        <td colspan="7" style="text-align: center; padding: 40px 20px; color: var(--text-muted);">
          <div style="font-size: 2.2rem; margin-bottom: 8px;">📋</div>
          <div style="font-weight: 700; color: white;">No Attendance Logs Found</div>
          <div style="font-size: 0.82rem; margin-top: 4px;">Click "+ Mark Attendance" to record a new shift entry.</div>
        </td>
      </tr>
    `;
    return;
  }

  tableBody.innerHTML = logs.map(l => {
    const computedHours = calculateLiveHours(l.checkIn, l.checkOut);
    const displayHours = computedHours > 0 ? computedHours : (parseFloat(l.totalHours) || 0.0);
    l.totalHours = displayHours;

    const isPaid = String(l.status || '').toLowerCase() === 'paid';
    const isAbsent = String(l.status || '').toLowerCase() === 'absent';
    const displayStatus = isPaid ? 'Paid' : (isAbsent ? 'Absent' : 'Unpaid');
    const badgeClass = isPaid ? 'badge-success' : (isAbsent ? 'badge-danger' : 'badge-warning');

    const empObj = (data.employees || []).find(e => e.id === l.empId || e.name === l.empName);
    const initials = (l.empName || 'W').split(' ').filter(Boolean).map(n=>n[0]).join('').toUpperCase() || 'W';

    return `
    <tr>
      <td style="font-weight: 700; color: white;">
        <div style="display: flex; align-items: center; gap: 10px;">
          <div style="width: 32px; height: 32px; border-radius: 50%; background: ${empObj?.avatarBg || '#3b82f6'}; color: white; display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 0.8rem; overflow: hidden; flex-shrink: 0;">
            ${empObj && empObj.avatarUrl ? `<img src="${empObj.avatarUrl}" alt="${l.empName}" style="width: 100%; height: 100%; object-fit: cover;">` : initials}
          </div>
          <div>
            <div>${l.empName || 'Worker'}</div>
            <div style="font-size: 0.72rem; color: #94a3b8; font-weight: 500;">ID: ${l.empId || 'EMP'}</div>
          </div>
        </div>
      </td>
      <td><span style="font-family: monospace; font-weight: 600; color: white;">${l.date || ''}</span></td>
      <td><span style="font-family: monospace; color: #cbd5e1;">${l.checkIn || ''}</span></td>
      <td><span style="font-family: monospace; color: #cbd5e1;">${l.checkOut || ''}</span></td>
      <td style="font-weight: 800; color: #06b6d4;">${displayHours} hrs</td>
      <td><span class="badge ${badgeClass}">${displayStatus}</span></td>
      <td style="text-align: right;">
        <button class="btn btn-secondary btn-sm" onclick="editTimesheetEntry('${l.id}')" style="margin-right: 6px; font-weight: 700;">✏️ Edit</button>
        <button class="btn btn-secondary btn-sm" style="border-color: var(--accent-danger); color: var(--accent-danger);" onclick="deleteAttendanceLog('${l.id}')" title="Delete Log Entry">🗑️ Delete</button>
      </td>
    </tr>
  `;
  }).join('');

  if (window.apexI18n) {
    window.apexI18n.applyTranslations();
  }
}

function initAttendanceControls() {
  document.getElementById('att-search')?.addEventListener('input', renderAttendanceLogs);

  document.getElementById('clear-date-btn')?.addEventListener('click', () => {
    selectedFilterDate = '';
    const dateInput = document.getElementById('att-date');
    if (dateInput) dateInput.value = '';
    renderAttendanceLogs();
    window.showToast('Date Filter Cleared', 'Displaying full attendance log history.', 'info');
  });

  document.getElementById('export-csv-btn')?.addEventListener('click', () => {
    const data = window.apexStore ? window.apexStore.get() : { attendanceLogs: [] };
    let csvContent = "data:text/csv;charset=utf-8,ID,Employee,Date,Check In,Check Out,Total Hours,Status\n";

    (data.attendanceLogs || []).forEach(l => {
      csvContent += `${l.id},"${l.empName}",${l.date},${l.checkIn},${l.checkOut},${l.totalHours},${l.status}\n`;
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `G1_Attendance_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    window.showToast('Export Complete', 'Timesheet data downloaded as CSV.', 'success');
  });
}

window.openDigitalCalendar = function() {
  const modal = document.getElementById('digital-calendar-modal');
  renderBookingCalendar();
  if (modal) {
    modal.classList.add('active');
    modal.style.display = 'flex';
    modal.style.opacity = '1';
    modal.style.pointerEvents = 'auto';
  }
};

function initDigitalCalendarPicker() {
  const dateTriggerInput = document.getElementById('att-date');
  const modal = document.getElementById('digital-calendar-modal');
  const btnPrev = document.getElementById('cal-prev-month');
  const btnNext = document.getElementById('cal-next-month');
  const btnToday = document.getElementById('cal-select-today-btn');
  const btnClear = document.getElementById('cal-clear-btn');

  const today = new Date();
  calCurrentYear = today.getFullYear();
  calCurrentMonth = today.getMonth();

  dateTriggerInput?.addEventListener('click', () => {
    window.openDigitalCalendar();
  });

  btnPrev?.addEventListener('click', () => {
    calCurrentMonth--;
    if (calCurrentMonth < 0) {
      calCurrentMonth = 11;
      calCurrentYear--;
    }
    renderBookingCalendar();
  });

  btnNext?.addEventListener('click', () => {
    calCurrentMonth++;
    if (calCurrentMonth > 11) {
      calCurrentMonth = 0;
      calCurrentYear++;
    }
    renderBookingCalendar();
  });

  btnToday?.addEventListener('click', () => {
    const t = new Date();
    calCurrentYear = t.getFullYear();
    calCurrentMonth = t.getMonth();
    const formatted = getTodayLocalDateString();
    selectDateFromCalendar(formatted);
  });

  btnClear?.addEventListener('click', () => {
    selectedFilterDate = '';
    if (dateTriggerInput) dateTriggerInput.value = '';
    if (modal) {
      modal.classList.remove('active');
      modal.style.display = 'none';
    }
    renderAttendanceLogs();
    window.showToast('Date Filter Cleared', 'Displaying full attendance log history.', 'info');
  });
}

function renderBookingCalendar() {
  const monthTitle = document.getElementById('cal-month-year-title');
  const grid = document.getElementById('cal-days-grid');
  if (!grid) return;

  const data = window.apexStore ? window.apexStore.get() : { attendanceLogs: [] };
  const logs = data.attendanceLogs || [];

  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  if (monthTitle) monthTitle.textContent = `${monthNames[calCurrentMonth]} ${calCurrentYear}`;

  const firstDayOfMonth = new Date(calCurrentYear, calCurrentMonth, 1);
  const daysInMonth = new Date(calCurrentYear, calCurrentMonth + 1, 0).getDate();

  let startDay = firstDayOfMonth.getDay() - 1;
  if (startDay < 0) startDay = 6;

  const todayStr = getTodayLocalDateString();
  grid.innerHTML = '';

  for (let i = 0; i < startDay; i++) {
    grid.innerHTML += `<div style="height: 44px;"></div>`;
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const monthStr = String(calCurrentMonth + 1).padStart(2, '0');
    const dayStr = String(day).padStart(2, '0');
    const fullDateStr = `${calCurrentYear}-${monthStr}-${dayStr}`;

    const dayLogs = logs.filter(l => l.date === fullDateStr);
    const hasShift = dayLogs.length > 0;
    const isSelected = selectedFilterDate === fullDateStr;
    const isToday = todayStr === fullDateStr;

    let borderStyle = 'border: 1px solid var(--border-color);';
    let bgStyle = 'background: rgba(255, 255, 255, 0.04);';
    let textColor = 'color: var(--text-primary);';

    if (isSelected) {
      borderStyle = 'border: 2px solid #06b6d4;';
      bgStyle = 'background: linear-gradient(135deg, rgba(6, 182, 212, 0.35) 0%, rgba(59, 130, 246, 0.35) 100%);';
      textColor = 'color: white; font-weight: 800;';
    } else if (isToday) {
      borderStyle = 'border: 1px solid #3b82f6;';
      bgStyle = 'background: rgba(59, 130, 246, 0.15);';
    }

    grid.innerHTML += `
      <div onclick="selectDateFromCalendar('${fullDateStr}')" style="height: 44px; ${bgStyle} ${borderStyle} border-radius: var(--radius-md); display: flex; flex-direction: column; align-items: center; justify-content: center; cursor: pointer; transition: all 0.2s ease; position: relative; ${textColor}">
        <span style="font-size: 0.85rem; font-weight: 700;">${day}</span>
        ${hasShift ? `<span style="width: 5px; height: 5px; border-radius: 50%; background: #06b6d4; margin-top: 2px; box-shadow: 0 0 6px #06b6d4;"></span>` : ''}
        ${isToday ? `<span style="font-size: 0.5rem; color: #3b82f6; font-weight: 800; position: absolute; top: 1px; right: 3px;">TODAY</span>` : ''}
      </div>
    `;
  }
}

window.selectDateFromCalendar = function(dateStr) {
  selectedFilterDate = dateStr;
  const triggerInput = document.getElementById('att-date');
  if (triggerInput) triggerInput.value = `📅 Date: ${dateStr}`;

  const modal = document.getElementById('digital-calendar-modal');
  if (modal) {
    modal.classList.remove('active');
    modal.style.display = 'none';
  }
  renderAttendanceLogs();
  window.showToast('Date Filter Applied', `Filtered attendance records for ${dateStr}.`, 'success');
};

window.openMarkAttendanceModal = function() {
  const modal = document.getElementById('mark-att-modal');
  const data = window.apexStore ? window.apexStore.get() : { employees: [] };
  if ((data.employees || []).length === 0) {
    if (confirm('No employees found in roster. Would you like to add an employee first?')) {
      window.location.href = 'employees.html';
      return;
    }
  }
  populateEmployeeDropdowns();
  const dateInput = document.getElementById('mark-date');
  if (dateInput) dateInput.value = getTodayLocalDateString();
  
  const checkInEl = document.getElementById('mark-checkin');
  const checkOutEl = document.getElementById('mark-checkout');
  const cin = checkInEl?.value || '09:00';
  const cout = checkOutEl?.value || '17:00';
  const hoursInput = document.getElementById('mark-hours');
  if (hoursInput) hoursInput.value = calculateLiveHours(cin, cout);

  if (modal) {
    modal.classList.add('active');
    modal.style.display = 'flex';
    modal.style.opacity = '1';
    modal.style.pointerEvents = 'auto';
  }
};

window.closeMarkAttendanceModal = function() {
  const modal = document.getElementById('mark-att-modal');
  if (modal) {
    modal.classList.remove('active');
    modal.style.display = 'none';
    modal.style.opacity = '0';
    modal.style.pointerEvents = 'none';
  }
};

function initMarkAttendanceModal() {
  const modal = document.getElementById('mark-att-modal');
  const openBtn = document.getElementById('open-mark-att-btn');
  const closeBtn = document.getElementById('close-mark-att-btn');
  const form = document.getElementById('mark-att-form');

  const checkInEl = document.getElementById('mark-checkin');
  const checkOutEl = document.getElementById('mark-checkout');

  function syncMarkHours() {
    const cin = checkInEl?.value || '09:00';
    const cout = checkOutEl?.value || '17:00';
    const hoursInput = document.getElementById('mark-hours');
    if (hoursInput) {
      hoursInput.value = calculateLiveHours(cin, cout);
    }
  }

  checkInEl?.addEventListener('input', syncMarkHours);
  checkInEl?.addEventListener('change', syncMarkHours);
  checkOutEl?.addEventListener('input', syncMarkHours);
  checkOutEl?.addEventListener('change', syncMarkHours);

  populateEmployeeDropdowns();

  openBtn?.addEventListener('click', window.openMarkAttendanceModal);
  closeBtn?.addEventListener('click', window.closeMarkAttendanceModal);

  form?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = window.apexStore ? window.apexStore.get() : { employees: [], attendanceLogs: [] };
    const empSelect = document.getElementById('mark-emp-select');
    const empId = empSelect ? empSelect.value : '';
    const emp = (data.employees || []).find(e => e.id === empId || String(e.id).toLowerCase() === String(empId).toLowerCase());

    if (!emp) {
      if (typeof window.showToast === 'function') window.showToast('Validation Error', 'Please select a valid employee from roster.', 'danger');
      return;
    }

    const date = document.getElementById('mark-date')?.value || getTodayLocalDateString();
    const checkIn = document.getElementById('mark-checkin')?.value || '09:00';
    const checkOut = document.getElementById('mark-checkout')?.value || '17:00';
    const totalHours = parseFloat(document.getElementById('mark-hours')?.value) || calculateLiveHours(checkIn, checkOut);
    const status = document.getElementById('mark-status-select')?.value || 'Unpaid';

    // OVERLAP GUARD
    if (hasOverlappingShift(data.attendanceLogs || [], emp.id, emp.name, date, checkIn, checkOut)) {
      if (typeof window.showToast === 'function') {
        window.showToast('Shift Overlap Error', `Worker ${emp.name} already has an attendance shift overlapping with ${checkIn} - ${checkOut} on ${date}.`, 'warning');
      }
      return;
    }

    const newLog = {
      id: `ATT-${Date.now()}`,
      empId: emp.id,
      empName: emp.name,
      date: date,
      checkIn: checkIn,
      checkOut: checkOut,
      totalHours: totalHours,
      status: status
    };

    try {
      await window.apexStore.logAttendance(newLog);
      window.closeMarkAttendanceModal();
      form.reset();
      renderAttendanceLogs();
      if (typeof window.showToast === 'function') {
        window.showToast('Attendance Marked', `Recorded shift for ${emp.name} on ${date} (${totalHours} hrs).`, 'success');
      }
    } catch(err) {
      if (typeof window.showToast === 'function') {
        window.showToast('Save Error', err.message || 'Failed to save attendance shift log.', 'danger');
      }
    }
  });
}

function initEditModal() {
  const modal = document.getElementById('edit-att-modal');
  const form = document.getElementById('edit-att-form');

  const editInEl = document.getElementById('edit-checkin');
  const editOutEl = document.getElementById('edit-checkout');

  function syncEditHours() {
    const cin = editInEl?.value;
    const cout = editOutEl?.value;
    const hoursInput = document.getElementById('edit-hours');
    if (hoursInput && cin && cout) {
      hoursInput.value = calculateLiveHours(cin, cout);
    }
  }

  editInEl?.addEventListener('input', syncEditHours);
  editInEl?.addEventListener('change', syncEditHours);
  editOutEl?.addEventListener('input', syncEditHours);
  editOutEl?.addEventListener('change', syncEditHours);

  form?.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!currentEditingLogId) return;

    const data = window.apexStore.get();
    const log = (data.attendanceLogs || []).find(l => l.id === currentEditingLogId);

    if (log) {
      const editDate = document.getElementById('edit-date').value || log.date;
      const editCheckIn = document.getElementById('edit-checkin').value;
      const editCheckOut = document.getElementById('edit-checkout').value;
      const computedHours = calculateLiveHours(editCheckIn, editCheckOut);

      // OVERLAP GUARD
      if (hasOverlappingShift(data.attendanceLogs, log.empId, log.empName, editDate, editCheckIn, editCheckOut, currentEditingLogId)) {
        if (typeof window.showToast === 'function') window.showToast('Shift Overlap Error', `Updated timesheet overlaps with an existing shift entry for ${log.empName} on ${editDate}.`, 'warning');
        return;
      }

      const updatedLog = {
        id: currentEditingLogId,
        empId: log.empId,
        empName: log.empName,
        date: editDate,
        checkIn: editCheckIn,
        checkOut: editCheckOut,
        totalHours: parseFloat(document.getElementById('edit-hours').value) || computedHours,
        status: document.getElementById('edit-status-select').value
      };

      try {
        await window.apexStore.logAttendance(updatedLog);
        if (modal) {
          modal.classList.remove('active');
          modal.style.display = 'none';
        }
        renderAttendanceLogs();
        if (typeof window.showToast === 'function') window.showToast('Timesheet Updated', `Attendance log for ${log.empName} updated.`, 'success');
      } catch(err) {
        if (typeof window.showToast === 'function') window.showToast('Save Failed', err.message, 'danger');
      }
    }
  });

  document.getElementById('edit-modal-delete-btn')?.addEventListener('click', () => {
    if (currentEditingLogId) {
      window.deleteAttendanceLog(currentEditingLogId);
    }
  });
}

window.editTimesheetEntry = function(logId) {
  currentEditingLogId = logId;
  const data = window.apexStore.get();
  const log = (data.attendanceLogs || []).find(l => l.id === logId);
  if (!log) return;

  const modal = document.getElementById('edit-att-modal');
  const nameEl = document.getElementById('edit-emp-name');
  if (nameEl) nameEl.textContent = log.empName;
  if (document.getElementById('edit-date')) document.getElementById('edit-date').value = log.date || '';
  
  const checkInInput = document.getElementById('edit-checkin');
  const checkOutInput = document.getElementById('edit-checkout');
  const hoursInput = document.getElementById('edit-hours');

  if (checkInInput) checkInInput.value = log.checkIn || '09:00';
  if (checkOutInput) checkOutInput.value = log.checkOut || '17:00';

  const computedHrs = calculateLiveHours(log.checkIn, log.checkOut);
  if (hoursInput) hoursInput.value = computedHrs > 0 ? computedHrs : (log.totalHours || 8.0);
  
  if (document.getElementById('edit-status-select')) document.getElementById('edit-status-select').value = log.status || 'Unpaid';

  if (modal) {
    modal.classList.add('active');
    modal.style.display = 'flex';
    modal.style.opacity = '1';
    modal.style.pointerEvents = 'auto';
  }
};

window.deleteAttendanceLog = async function(logId) {
  const data = window.apexStore ? window.apexStore.get() : { attendanceLogs: [] };
  const log = (data.attendanceLogs || []).find(l => l.id === logId);
  if (!log) return;

  if (confirm(`Are you sure you want to delete the attendance log entry for "${log.empName}" on ${log.date}?`)) {
    try {
      await window.apexStore.deleteAttendanceLog(logId);
      const modal = document.getElementById('edit-att-modal');
      if (modal) {
        modal.classList.remove('active');
        modal.style.display = 'none';
      }
      renderAttendanceLogs();
      if (typeof window.showToast === 'function') window.showToast('Attendance Deleted', `Removed attendance record for ${log.empName}.`, 'info');
    } catch(err) {
      if (typeof window.showToast === 'function') window.showToast('Delete Error', err.message || 'Failed to delete entry.', 'danger');
    }
  }
};
