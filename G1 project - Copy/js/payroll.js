// G1 INTERNS WORKFORCE MANAGEMENT PLATFORM - PAYROLL ENGINE

document.addEventListener('DOMContentLoaded', async () => {
  renderPayrollSummaryCards();
  renderPayrollTable();
  initPayrollActions();

  window.addEventListener('apexDataChanged', () => {
    renderPayrollSummaryCards();
    renderPayrollTable();
  });

  window.addEventListener('apexLangChanged', () => {
    renderPayrollSummaryCards();
    renderPayrollTable();
  });
});

function formatIndianCurrency(val) {
  const sym = window.apexStore ? window.apexStore.getCurrencySymbol() : '₹';
  const rounded = Math.round(val);
  return sym + rounded.toLocaleString('en-IN');
}

function getEmployeeUnpaidWorkedHours(data, empId) {
  const logs = data.attendanceLogs || [];
  return logs
    .filter(l => 
      String(l.empId || l.employeeId || l.emp_id).toLowerCase() === String(empId).toLowerCase() && 
      String(l.status || '').toLowerCase() !== 'paid' &&
      String(l.status || '').toLowerCase() !== 'absent'
    )
    .reduce((acc, l) => acc + (parseFloat(l.totalHours) || 0), 0);
}

function renderPayrollSummaryCards() {
  const data = window.apexStore ? window.apexStore.get() : { employees: [], attendanceLogs: [] };
  const employees = data.employees || [];

  let totalGross = 0;
  let activeCount = 0;

  employees.forEach(emp => {
    const unpaidHours = getEmployeeUnpaidWorkedHours(data, emp.id);
    const rate = parseFloat(emp.hourlyRate || emp.wage) || 0;
    const net = unpaidHours * rate;
    
    if (net > 0) activeCount++;
    totalGross += net;
  });

  const grossEl = document.getElementById('summary-gross-pay');
  const netEl = document.getElementById('summary-net-pay');
  const countEl = document.getElementById('summary-staff-count');

  if (grossEl) grossEl.textContent = formatIndianCurrency(totalGross);
  if (netEl) netEl.textContent = formatIndianCurrency(totalGross);
  if (countEl) countEl.textContent = `${activeCount} Pending Payouts`;
}

function renderPayrollTable() {
  const tableBody = document.getElementById('payroll-table-body');
  if (!tableBody) return;

  const data = window.apexStore ? window.apexStore.get() : { employees: [], attendanceLogs: [] };
  const employees = data.employees || [];
  const sym = window.apexStore ? window.apexStore.getCurrencySymbol() : '₹';

  // Filter ONLY employees with unpaid worked hours > 0
  const pendingEmployees = employees.filter(emp => getEmployeeUnpaidWorkedHours(data, emp.id) > 0);

  if (employees.length === 0) {
    tableBody.innerHTML = `
      <tr>
        <td colspan="5" style="text-align: center; padding: 36px; color: #94a3b8;">
          No workforce records in database. Add employees to generate payroll.
        </td>
      </tr>
    `;
    return;
  }

  if (pendingEmployees.length === 0) {
    tableBody.innerHTML = `
      <tr>
        <td colspan="5" style="text-align: center; padding: 40px 20px;">
          <div style="font-size: 2.5rem; margin-bottom: 8px;">🎉</div>
          <div style="font-weight: 800; font-size: 1.1rem; color: white;">All Payroll Payouts Settled</div>
          <div style="font-size: 0.84rem; color: #94a3b8; margin-top: 4px;">There are currently no pending unpaid shifts in this payroll batch. All paid entries have been settled.</div>
        </td>
      </tr>
    `;
    return;
  }

  tableBody.innerHTML = pendingEmployees.map(emp => {
    const unpaidHours = getEmployeeUnpaidWorkedHours(data, emp.id);
    const rate = parseFloat(emp.hourlyRate || emp.wage) || 500;
    const net = unpaidHours * rate;
    const initials = (emp.name || 'W').split(' ').filter(Boolean).map(n => n[0]).join('').toUpperCase() || 'W';

    return `
      <tr>
        <td>
          <div style="display: flex; align-items: center; gap: 10px;">
            <div style="width: 36px; height: 36px; border-radius: 50%; background: ${emp.avatarBg || '#3b82f6'}; color: white; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 0.85rem; overflow: hidden; flex-shrink: 0;">
              ${emp.avatarUrl ? `<img src="${emp.avatarUrl}" alt="${emp.name}" style="width: 100%; height: 100%; object-fit: cover;">` : initials}
            </div>
            <div>
              <div style="font-weight: 700; color: white;">${emp.name}</div>
              <div style="font-size: 0.75rem; color: #94a3b8;">${emp.department || 'Operations'} • ${emp.role || 'Staff'}</div>
            </div>
          </div>
        </td>
        <td><span style="font-weight: 800; color: #06b6d4;">${unpaidHours.toFixed(1)} hrs</span></td>
        <td style="font-weight: 700; color: white;">${sym}${rate} / hr</td>
        <td style="font-weight: 800; color: #10b981;">${formatIndianCurrency(net)}</td>
        <td style="display: flex; gap: 6px;">
          <button class="btn btn-primary btn-sm" style="background: linear-gradient(135deg, #10b981 0%, #059669 100%); border: none; font-weight: 800; cursor: pointer;" onclick="markEmployeePaid('${emp.id}')" title="Settle Payout & Clear Attendance Entry">
            💰 Mark Paid
          </button>
          <button class="btn btn-secondary btn-sm" style="font-weight: 700; cursor: pointer;" onclick="viewPayStub('${emp.id}')" title="View Calculation Details">
            🔍 Details
          </button>
        </td>
      </tr>
    `;
  }).join('');
}

function initPayrollActions() {
  window.markEmployeePaid = async function(empId) {
    const data = window.apexStore ? window.apexStore.get() : { employees: [], attendanceLogs: [] };
    const emp = (data.employees || []).find(e => e.id === empId);
    if (!emp) return;

    const unpaidLogs = (data.attendanceLogs || []).filter(l => 
      String(l.empId || l.employeeId || l.emp_id).toLowerCase() === String(empId).toLowerCase()
    );

    if (unpaidLogs.length === 0) {
      if (typeof window.showToast === 'function') {
        window.showToast('Already Settled', `${emp.name} has no attendance logs.`, 'info');
      }
      return;
    }

    try {
      // Remove all attendance entries for this employee upon payment settlement
      data.attendanceLogs = (data.attendanceLogs || []).filter(l => 
        String(l.empId || l.employeeId || l.emp_id).toLowerCase() !== String(empId).toLowerCase()
      );
      
      window.apexStore.save(data);
      window.apexStore.addSystemLog('Payroll', 'Paid & Cleared', `Payment completed for ${emp.name}. Attendance log entries removed.`);

      renderPayrollSummaryCards();
      renderPayrollTable();

      if (typeof window.showToast === 'function') {
        window.showToast('Payment Completed', `Payment settled for ${emp.name}. Attendance entry removed.`, 'success');
      }
    } catch(err) {
      if (typeof window.showToast === 'function') {
        window.showToast('Payout Error', err.message || 'Failed to process payment.', 'danger');
      }
    }
  };

  window.viewPayStub = function(empId) {
    const data = window.apexStore ? window.apexStore.get() : { employees: [], attendanceLogs: [] };
    const emp = (data.employees || []).find(e => e.id === empId);
    if (!emp) return;

    const modal = document.getElementById('pay-stub-modal');
    const nameEl = document.getElementById('stub-emp-name');
    const detailsEl = document.getElementById('stub-details');
    if (!modal || !detailsEl) return;

    const sym = window.apexStore ? window.apexStore.getCurrencySymbol() : '₹';
    const rate = parseFloat(emp.hourlyRate || emp.wage) || 500;
    
    const logs = (data.attendanceLogs || []).filter(l => 
      String(l.empId || l.employeeId || l.emp_id).toLowerCase() === String(empId).toLowerCase()
    );

    const pendingLogs = logs.filter(l => String(l.status || '').toLowerCase() !== 'paid' && String(l.status || '').toLowerCase() !== 'absent');
    const totalHours = pendingLogs.reduce((acc, l) => acc + (parseFloat(l.totalHours) || 0), 0);
    const grossPay = totalHours * rate;
    const netPay = grossPay;

    if (nameEl) nameEl.textContent = emp.name;

    const initials = (emp.name || 'W').split(' ').filter(Boolean).map(n => n[0]).join('').toUpperCase() || 'W';

    detailsEl.innerHTML = `
      <!-- Employee Profile Header -->
      <div style="display: flex; align-items: center; justify-content: space-between; background: rgba(255,255,255,0.03); padding: 16px 20px; border-radius: 12px; border: 1px solid rgba(255,255,255,0.08); margin-bottom: 20px;">
        <div style="display: flex; align-items: center; gap: 14px;">
          <div style="width: 48px; height: 48px; border-radius: 50%; background: ${emp.avatarBg || '#3b82f6'}; color: white; display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 1.1rem; overflow: hidden; flex-shrink: 0;">
            ${emp.avatarUrl ? `<img src="${emp.avatarUrl}" alt="${emp.name}" style="width: 100%; height: 100%; object-fit: cover;">` : initials}
          </div>
          <div>
            <div style="font-weight: 800; font-size: 1.05rem; color: white;">${emp.name}</div>
            <div style="font-size: 0.78rem; color: #06b6d4; font-weight: 700;">${emp.department || 'Operations'} • ${emp.role || 'Staff'}</div>
            <div style="font-size: 0.72rem; color: #94a3b8; font-family: monospace;">Worker ID: ${emp.id}</div>
          </div>
        </div>
        <div style="text-align: right;">
          <div style="font-size: 0.72rem; color: #94a3b8; text-transform: uppercase; font-weight: 700;">Hourly Wage Rate</div>
          <div style="font-size: 1.25rem; font-weight: 800; color: white;">${sym}${rate} / hr</div>
        </div>
      </div>

      <!-- Itemized Shift Logs Table -->
      <div style="margin-bottom: 20px;">
        <div style="font-size: 0.82rem; font-weight: 800; color: white; margin-bottom: 10px; text-transform: uppercase; letter-spacing: 0.05em; display: flex; align-items: center; justify-content: space-between;">
          <span>Shift Work Logs (${pendingLogs.length} shifts)</span>
          <span style="color: #06b6d4;">${totalHours.toFixed(1)} Total Worked Hours</span>
        </div>
        <div style="max-height: 180px; overflow-y: auto; border: 1px solid rgba(255,255,255,0.08); border-radius: 10px; background: rgba(0,0,0,0.2);">
          <table class="data-table" style="font-size: 0.8rem;">
            <thead>
              <tr style="background: rgba(255,255,255,0.04);">
                <th>Date</th>
                <th>Check In</th>
                <th>Check Out</th>
                <th>Hours</th>
                <th>Shift Pay</th>
              </tr>
            </thead>
            <tbody>
              ${pendingLogs.length === 0 ? `
                <tr><td colspan="5" style="text-align: center; color: #94a3b8; padding: 20px;">No shift logs for this worker.</td></tr>
              ` : pendingLogs.map(l => `
                <tr>
                  <td style="font-weight: 700; color: white;">${l.date || 'Today'}</td>
                  <td>${l.checkIn || l.check_in || '09:00 AM'}</td>
                  <td>${l.checkOut || l.check_out || '05:00 PM'}</td>
                  <td><span style="font-weight: 800; color: #06b6d4;">${parseFloat(l.totalHours || 8).toFixed(1)} hrs</span></td>
                  <td style="font-weight: 800; color: #10b981;">${sym}${(parseFloat(l.totalHours || 8) * rate).toLocaleString('en-IN')}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>

      <!-- Wage Calculation Breakdown -->
      <div style="background: linear-gradient(135deg, rgba(6, 182, 212, 0.08) 0%, rgba(59, 130, 246, 0.08) 100%); border: 1px solid rgba(6, 182, 212, 0.25); border-radius: 12px; padding: 18px; display: flex; flex-direction: column; gap: 10px;">
        <div style="font-size: 0.82rem; font-weight: 800; color: #06b6d4; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 4px;">🧮 Wage Calculation Breakdown</div>
        
        <div style="display: flex; justify-content: space-between; font-size: 0.85rem;">
          <span style="color: #cbd5e1;">Base Worked Hours Logged:</span>
          <span style="font-weight: 700; color: white;">${totalHours.toFixed(1)} hours</span>
        </div>
        
        <div style="display: flex; justify-content: space-between; font-size: 0.85rem;">
          <span style="color: #cbd5e1;">Hourly Pay Rate:</span>
          <span style="font-weight: 700; color: white;">${sym}${rate}.00 per hour</span>
        </div>

        <div style="display: flex; justify-content: space-between; font-size: 0.85rem;">
          <span style="color: #cbd5e1;">Calculation Formula:</span>
          <span style="font-family: monospace; color: #06b6d4; font-weight: 700;">${totalHours.toFixed(1)} hrs × ${sym}${rate}</span>
        </div>

        <div style="height: 1px; background: rgba(255,255,255,0.1); margin: 4px 0;"></div>

        <div style="display: flex; justify-content: space-between; align-items: center;">
          <span style="font-weight: 800; font-size: 0.95rem; color: white;">TOTAL NET PAYABLE WAGE:</span>
          <span style="font-size: 1.4rem; font-weight: 900; color: #10b981; text-shadow: 0 0 12px rgba(16,185,129,0.3);">${formatIndianCurrency(netPay)}</span>
        </div>
      </div>
    `;

    modal.classList.add('active');
  };
}
