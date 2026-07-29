// G1 INTERNS WORKFORCE MANAGEMENT PLATFORM - EMPLOYEE MODULE ENGINE

let currentViewMode = 'grid';
let activeTargetEmpId = null;
let editSelectedPhotoDataUrl = null;

function getEmployeeInitials(name) {
  if (!name || typeof name !== 'string') return 'W';
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'W';
  
  if (parts.length === 1) {
    const word = parts[0];
    if (word.length === 1) return word.toUpperCase();
    return (word[0] + word[word.length - 1]).toUpperCase();
  }
  
  const firstLetter = parts[0][0];
  const lastLetter = parts[parts.length - 1][0];
  return (firstLetter + lastLetter).toUpperCase();
}

document.addEventListener('DOMContentLoaded', () => {
  renderEmployeeList();
  initFilters();
  initAddEmployeeModal();
  initEditEmployeeModal();
  initDeleteConfirmModal();

  window.addEventListener('apexDataChanged', () => {
    renderEmployeeList();
  });

  window.addEventListener('apexLangChanged', () => {
    renderEmployeeList();
  });

  document.addEventListener('click', (e) => {
    const cardOrRow = e.target.closest('[data-emp-id]');
    if (cardOrRow && !e.target.closest('button') && !e.target.closest('.badge')) {
      const id = cardOrRow.getAttribute('data-emp-id');
      if (id) window.openEmployeeProfile(id);
    }
  });
});

function populateProjectDropdowns() {
  const data = window.apexStore ? window.apexStore.get() : { projects: [] };
  const projects = data.projects || [];

  const newPrjSelect = document.getElementById('new-emp-project');
  const editPrjSelect = document.getElementById('edit-emp-project-select');

  const optionsHTML = projects.map(p => `<option value="${p.name}">${p.name} (${p.siteLocation || 'Site'})</option>`).join('');

  if (newPrjSelect) {
    newPrjSelect.innerHTML = `<option value="" disabled selected>-- Select Project / Site --</option>` + optionsHTML;
  }
  if (editPrjSelect) {
    editPrjSelect.innerHTML = `<option value="" disabled>-- Select Project / Site --</option>` + optionsHTML;
  }
}

function renderEmployeeList() {
  const container = document.getElementById('employee-list-container');
  if (!container) return;

  const data = window.apexStore ? window.apexStore.get() : { employees: [] };
  let employees = [...(data.employees || [])];

  const searchQ = document.getElementById('filter-search')?.value.toLowerCase().trim() || '';
  const deptFilter = document.getElementById('filter-dept')?.value || 'all';
  const statusFilter = document.getElementById('filter-status')?.value || 'all';

  if (searchQ) {
    employees = employees.filter(e => 
      (e.name && e.name.toLowerCase().includes(searchQ)) || 
      (e.id && e.id.toLowerCase().includes(searchQ)) || 
      (e.role && e.role.toLowerCase().includes(searchQ)) || 
      (e.department && e.department.toLowerCase().includes(searchQ))
    );
  }

  if (deptFilter !== 'all') {
    employees = employees.filter(e => e.department === deptFilter);
  }
  if (statusFilter !== 'all') {
    employees = employees.filter(e => String(e.status || '').toLowerCase() === String(statusFilter).toLowerCase());
  }

  if (!data.employees || data.employees.length === 0) {
    container.className = 'glass-card';
    container.innerHTML = `
      <div class="empty-state-box" style="text-align: center; padding: 40px 20px;">
        <div class="empty-state-icon" style="font-size: 3rem; margin-bottom: 12px;">👥</div>
        <h3 class="empty-state-title" style="color: white; font-weight: 800; font-size: 1.25rem;">No Employees Added Yet</h3>
        <p class="empty-state-text" style="color: #94a3b8; margin-bottom: 16px;">Your workforce database is currently clean. Add your first employee to populate analytics.</p>
        <button class="btn btn-primary" onclick="openAddEmployeeModal()" style="font-weight: 700;">+ Add Employee</button>
      </div>
    `;
    return;
  }

  if (employees.length === 0) {
    container.className = 'glass-card';
    container.innerHTML = `
      <div class="empty-state-box" style="text-align: center; padding: 40px 20px;">
        <div class="empty-state-icon" style="font-size: 3rem; margin-bottom: 12px;">🔍</div>
        <h3 class="empty-state-title" style="color: white; font-weight: 800;">No Employees Found</h3>
        <p class="empty-state-text" style="color: #94a3b8;">No workforce records match your search criteria. Try adjusting your search query or filters.</p>
      </div>
    `;
    return;
  }

  if (currentViewMode === 'grid') {
    container.className = 'grid-3';
    container.innerHTML = employees.map(emp => {
      const isAct = String(emp.status || 'active').toLowerCase() === 'active';
      const activeTxt = isAct ? '● Active' : '○ Inactive';
      const initials = getEmployeeInitials(emp.name);
      const hasPhoto = emp.avatarUrl && String(emp.avatarUrl).trim().length > 0;

      return `
        <div class="glass-card glow-card" data-emp-id="${emp.id}" style="display: flex; flex-direction: column; padding: 22px; cursor: pointer; position: relative; transition: all 0.25s ease;" onclick="window.openEmployeeProfile('${emp.id}')" title="Click to view detailed profile of ${emp.name}">
          
          <div style="display: flex; align-items: flex-start; justify-content: space-between; margin-bottom: 16px;">
            <div style="width: 64px; height: 64px; border-radius: 50%; background: ${emp.avatarBg || '#3b82f6'}; color: white; display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 1.3rem; overflow: hidden; flex-shrink: 0; border: 3px solid rgba(255,255,255,0.25); box-shadow: 0 4px 14px rgba(0,0,0,0.35);">
              ${hasPhoto ? `<img src="${emp.avatarUrl}" alt="${emp.name}" style="width: 100%; height: 100%; object-fit: cover; border-radius: 50%; display: block;">` : initials}
            </div>
            
            <span class="badge ${isAct ? 'badge-success' : 'badge-warning'}" style="cursor: pointer; user-select: none; font-size: 0.8rem; padding: 6px 12px;" onclick="event.stopPropagation(); window.toggleEmployeeStatus(event, '${emp.id}')">
              ${activeTxt}
            </span>
          </div>

          <div>
            <h3 style="font-size: 1.15rem; font-weight: 800; color: white; margin: 0 0 3px 0;">${emp.name}</h3>
            <div style="font-size: 0.85rem; color: #38bdf8; font-weight: 700; margin-bottom: 6px;">${emp.role || 'Staff Member'}</div>
            <div style="display: flex; align-items: center; gap: 8px; font-size: 0.78rem; color: #94a3b8;">
              <span>ID: ${emp.id}</span>
              <span>•</span>
              <span>🏢 ${emp.department || 'Operations'}</span>
            </div>
          </div>

        </div>
      `;
    }).join('');
  } else {
    container.className = 'glass-card';
    container.innerHTML = `
      <div class="table-responsive">
        <table class="data-table">
          <thead>
            <tr>
              <th>Profile</th>
              <th>Employee Name & ID</th>
              <th>Role</th>
              <th>Department</th>
              <th>Status</th>
              <th style="text-align: right;">Actions</th>
            </tr>
          </thead>
          <tbody>
            ${employees.map(emp => {
              const isAct = String(emp.status || 'active').toLowerCase() === 'active';
              const activeTxt = isAct ? '● Active' : '○ Inactive';
              const initials = getEmployeeInitials(emp.name);
              const hasPhoto = emp.avatarUrl && String(emp.avatarUrl).trim().length > 0;

              return `
                <tr data-emp-id="${emp.id}" style="cursor: pointer;" onclick="window.openEmployeeProfile('${emp.id}')" title="Click to view full profile">
                  <td style="width: 50px;">
                    <div style="width: 42px; height: 42px; border-radius: 50%; background: ${emp.avatarBg || '#3b82f6'}; color: white; display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 0.95rem; overflow: hidden; flex-shrink: 0;">
                      ${hasPhoto ? `<img src="${emp.avatarUrl}" alt="${emp.name}" style="width: 100%; height: 100%; object-fit: cover; border-radius: 50%; display: block;">` : initials}
                    </div>
                  </td>
                  <td>
                    <div style="font-weight: 800; font-size: 0.95rem; color: white;">${emp.name}</div>
                    <div style="font-size: 0.78rem; color: #94a3b8;">ID: ${emp.id}</div>
                  </td>
                  <td style="font-size: 0.88rem; font-weight: 600; color: #38bdf8;">${emp.role || 'Staff Member'}</td>
                  <td style="font-size: 0.88rem; color: #cbd5e1;">🏢 ${emp.department || 'Operations'}</td>
                  <td>
                    <span class="badge ${isAct ? 'badge-success' : 'badge-warning'}" style="cursor: pointer; user-select: none; font-size: 0.8rem; padding: 5px 12px; display: inline-block;" onclick="event.stopPropagation(); window.toggleEmployeeStatus(event, '${emp.id}')">
                      ${activeTxt}
                    </span>
                  </td>
                  <td style="text-align: right;">
                    <button class="btn btn-secondary btn-sm" onclick="event.stopPropagation(); window.openEmployeeProfile('${emp.id}')" style="margin-right: 6px; font-weight: 700;">View Profile</button>
                    <button class="btn btn-secondary btn-sm" onclick="event.stopPropagation(); window.openEditEmployeeModal('${emp.id}')" style="margin-right: 6px;">✏️</button>
                    <button class="btn btn-danger btn-sm" onclick="event.stopPropagation(); window.promptRemoveEmployee('${emp.id}')">🗑️</button>
                  </td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>
    `;
  }
}

window.setViewMode = function(mode) {
  currentViewMode = mode;
  const gridBtn = document.getElementById('view-grid-btn');
  const listBtn = document.getElementById('view-list-btn');

  if (mode === 'grid') {
    if (gridBtn) gridBtn.className = 'btn btn-primary btn-sm';
    if (listBtn) listBtn.className = 'btn btn-secondary btn-sm';
  } else {
    if (listBtn) listBtn.className = 'btn btn-primary btn-sm';
    if (gridBtn) gridBtn.className = 'btn btn-secondary btn-sm';
  }

  renderEmployeeList();
};

function initFilters() {
  document.getElementById('filter-search')?.addEventListener('input', renderEmployeeList);
  document.getElementById('filter-dept')?.addEventListener('change', renderEmployeeList);
  document.getElementById('filter-status')?.addEventListener('change', renderEmployeeList);

  document.getElementById('view-grid-btn')?.addEventListener('click', () => window.setViewMode('grid'));
  document.getElementById('view-list-btn')?.addEventListener('click', () => window.setViewMode('list'));
}

window.openAddEmployeeModal = function() {
  const modal = document.getElementById('add-emp-modal');
  if (!modal) return;

  populateProjectDropdowns();
  modal.classList.add('active');
  modal.style.display = 'flex';
  modal.style.opacity = '1';
  modal.style.pointerEvents = 'auto';
};

window.closeAddEmployeeModal = function() {
  const modal = document.getElementById('add-emp-modal');
  if (modal) {
    modal.classList.remove('active');
    modal.style.display = 'none';
    modal.style.opacity = '0';
    modal.style.pointerEvents = 'none';
  }
};

function initAddEmployeeModal() {
  const form = document.getElementById('add-emp-form');

  form?.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = document.getElementById('new-emp-name').value.trim();
    const customId = document.getElementById('new-emp-id')?.value.trim();
    const role = document.getElementById('new-emp-role').value.trim();
    const department = document.getElementById('new-emp-dept').value;
    const email = document.getElementById('new-emp-email').value.trim();
    const phone = document.getElementById('new-emp-phone')?.value.trim() || '+91 98765 43210';
    const joiningDate = document.getElementById('new-emp-joining-date')?.value || new Date().toISOString().split('T')[0];
    const wage = parseFloat(document.getElementById('new-emp-wage').value) || 500;
    const assignedProject = document.getElementById('new-emp-project')?.value || 'Unassigned';
    const status = document.getElementById('new-emp-status')?.value || 'Active';
    const skillsRaw = document.getElementById('new-emp-skills')?.value || '';
    const skills = skillsRaw.split(',').map(s => s.trim()).filter(Boolean);

    const photoFile = document.getElementById('new-emp-photo-file')?.files[0];
    const photoUrlInput = document.getElementById('new-emp-photo-url')?.value.trim();

    if (!name || name.length < 2) {
      if (typeof window.showToast === 'function') window.showToast('Validation Error', 'Please enter a valid full employee name.', 'warning');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      if (typeof window.showToast === 'function') window.showToast('Validation Error', 'Please enter a valid email address.', 'warning');
      return;
    }

    const processSubmission = async (avatarUrl) => {
      const generatedId = customId || `EMP-${Math.floor(100 + Math.random() * 900)}`;
      const newEmp = {
        id: generatedId,
        name,
        email,
        phone,
        role,
        department,
        joiningDate,
        hourlyRate: wage,
        wage: wage,
        assignedProject,
        status,
        skills,
        avatarUrl: avatarUrl || null
      };

      try {
        await window.apexStore.addEmployee(newEmp);
        window.closeAddEmployeeModal();
        form.reset();
        renderEmployeeList();
        if (typeof window.showToast === 'function') {
          window.showToast('Employee Created', `${name} has been added to the system.`, 'success');
        }
      } catch(err) {
        if (typeof window.showToast === 'function') {
          window.showToast('Data Error', err.message || 'Failed to save employee record.', 'danger');
        }
      }
    };

    if (photoFile) {
      const reader = new FileReader();
      reader.onload = function(evt) {
        processSubmission(evt.target.result);
      };
      reader.readAsDataURL(photoFile);
    } else {
      processSubmission(photoUrlInput || null);
    }
  });
}

// ============================================================================
// EMPLOYEE PROFILE MODAL & EDIT ENGINE
// ============================================================================
window.openEmployeeProfile = function(empId) {
  try {
    if (!empId) return;
    const data = window.apexStore ? window.apexStore.get() : { employees: [] };
    const searchId = String(empId).trim().toLowerCase();
    
    const emp = (data.employees || []).find(e => 
      String(e.id || '').trim().toLowerCase() === searchId || 
      String(e.name || '').trim().toLowerCase() === searchId
    );

    if (!emp) return;

    activeTargetEmpId = emp.id;

    const nameEl = document.getElementById('modal-emp-name');
    const roleEl = document.getElementById('modal-emp-role');
    const deptEl = document.getElementById('modal-emp-dept');
    const idEl = document.getElementById('modal-emp-id');
    const emailEl = document.getElementById('modal-emp-email');
    const phoneEl = document.getElementById('modal-emp-phone');
    const projectEl = document.getElementById('modal-emp-project');
    const dateEl = document.getElementById('modal-emp-date');
    const wageEl = document.getElementById('modal-emp-wage');
    const daysEl = document.getElementById('modal-emp-days');
    const statusEl = document.getElementById('modal-emp-status');
    const avatarBox = document.getElementById('modal-emp-avatar');
    const skillsBox = document.getElementById('modal-emp-skills');

    if (nameEl) nameEl.textContent = emp.name || 'Worker';
    if (roleEl) roleEl.textContent = emp.role || 'Staff Member';
    if (deptEl) deptEl.textContent = '🏢 ' + (emp.department || 'Operations');
    if (idEl) idEl.textContent = 'ID: ' + emp.id;
    if (emailEl) emailEl.textContent = emp.email || 'N/A';
    if (phoneEl) phoneEl.textContent = emp.phone || '+91 98765 43210';
    if (projectEl) projectEl.textContent = '🏗️ ' + (emp.assignedProject || 'Unassigned');
    if (dateEl) dateEl.textContent = '📅 ' + (emp.joiningDate || '2024-01-15');
    
    const currencySym = window.apexStore ? window.apexStore.getCurrencySymbol() : '₹';
    if (wageEl) wageEl.textContent = currencySym + (emp.hourlyRate || emp.wage || 500) + ' / hr';
    if (daysEl) daysEl.textContent = '📅 ' + (emp.workedDays || 12) + ' Days';

    const isAct = String(emp.status || 'active').toLowerCase() === 'active';
    if (statusEl) {
      statusEl.textContent = isAct ? '● Active' : '○ Inactive';
      statusEl.className = 'badge ' + (isAct ? 'badge-success' : 'badge-warning');
    }

    if (avatarBox) {
      const initials = getEmployeeInitials(emp.name);
      if (emp.avatarUrl && String(emp.avatarUrl).trim().length > 0) {
        avatarBox.innerHTML = `<img src="${emp.avatarUrl}" alt="${emp.name}" style="width: 100%; height: 100%; object-fit: cover; border-radius: 50%; display: block;">`;
      } else {
        avatarBox.innerHTML = `<span style="font-size: 2.2rem; font-weight: 800; color: white;">${initials}</span>`;
        avatarBox.style.background = emp.avatarBg || '#3b82f6';
      }
    }

    if (skillsBox) {
      const skillsArr = Array.isArray(emp.skills) ? emp.skills : (typeof emp.skills === 'string' ? emp.skills.split(',') : []);
      if (skillsArr.length > 0) {
        skillsBox.innerHTML = skillsArr.map(s => `<span style="font-size: 0.78rem; padding: 5px 14px; border-radius: 9999px; background: rgba(56,189,248,0.15); color: #38bdf8; border: 1px solid rgba(56,189,248,0.35); font-weight: 600;">${String(s).trim()}</span>`).join('');
      } else {
        skillsBox.innerHTML = '<span style="color: #94a3b8; font-size: 0.85rem;">No skills specified</span>';
      }
    }

    const editBtn = document.getElementById('modal-emp-edit-btn');
    const removeBtn = document.getElementById('modal-emp-remove-btn');
    if (editBtn) {
      editBtn.onclick = () => window.openEditEmployeeModal(emp.id);
    }
    if (removeBtn) {
      removeBtn.onclick = () => window.promptRemoveEmployee(emp.id);
    }

    const modal = document.getElementById('emp-profile-modal');
    if (modal) {
      modal.classList.add('active');
      modal.style.display = 'flex';
      modal.style.opacity = '1';
      modal.style.pointerEvents = 'auto';
    }
  } catch(err) {
    console.error('Error opening employee detailed profile:', err);
  }
};

window.closeEmployeeProfile = function() {
  const modal = document.getElementById('emp-profile-modal');
  if (modal) {
    modal.classList.remove('active');
    modal.style.display = 'none';
    modal.style.opacity = '0';
    modal.style.pointerEvents = 'none';
  }
};

window.toggleEmployeeStatus = async function(event, empId) {
  if (event) event.stopPropagation();
  const data = window.apexStore ? window.apexStore.get() : { employees: [] };
  const emp = (data.employees || []).find(e => e.id === empId || String(e.id).toLowerCase() === String(empId).toLowerCase());
  if (!emp) return;

  const currentStatus = String(emp.status || 'Active').toLowerCase();
  const newStatus = currentStatus === 'active' ? 'Inactive' : 'Active';

  try {
    await window.apexStore.updateEmployee(emp.id, { status: newStatus });
    renderEmployeeList();
    if (typeof window.showToast === 'function') {
      window.showToast('Status Updated', `${emp.name} is now marked as ${newStatus}.`, 'success');
    }
  } catch(err) {
    if (typeof window.showToast === 'function') {
      window.showToast('Status Update Error', err.message || 'Failed to toggle employee status.', 'danger');
    }
  }
};

window.openEditEmployeeModal = function(empId) {
  const data = window.apexStore ? window.apexStore.get() : { employees: [] };
  const emp = (data.employees || []).find(e => e.id === empId || String(e.id).toLowerCase() === String(empId).toLowerCase());
  if (!emp) return;

  activeTargetEmpId = emp.id;
  editSelectedPhotoDataUrl = emp.avatarUrl || null;
  window.closeEmployeeProfile();
  populateProjectDropdowns();

  if (document.getElementById('edit-emp-name-input')) document.getElementById('edit-emp-name-input').value = emp.name || '';
  if (document.getElementById('edit-emp-id-input')) document.getElementById('edit-emp-id-input').value = emp.id || '';
  if (document.getElementById('edit-emp-role-input')) document.getElementById('edit-emp-role-input').value = emp.role || '';
  if (document.getElementById('edit-emp-dept-select')) document.getElementById('edit-emp-dept-select').value = emp.department || 'Engineering';
  if (document.getElementById('edit-emp-phone-input')) document.getElementById('edit-emp-phone-input').value = emp.phone || '+91 98765 43210';
  if (document.getElementById('edit-emp-email-input')) document.getElementById('edit-emp-email-input').value = emp.email || '';
  if (document.getElementById('edit-emp-date-input')) document.getElementById('edit-emp-date-input').value = emp.joiningDate || '2024-01-15';
  if (document.getElementById('edit-emp-wage-input')) document.getElementById('edit-emp-wage-input').value = emp.hourlyRate || emp.wage || 500;
  if (document.getElementById('edit-emp-project-select')) document.getElementById('edit-emp-project-select').value = emp.assignedProject || (data.projects && data.projects[0] ? data.projects[0].name : '');
  if (document.getElementById('edit-emp-status-select')) document.getElementById('edit-emp-status-select').value = emp.status || 'Active';
  if (document.getElementById('edit-emp-skills-input')) document.getElementById('edit-emp-skills-input').value = (Array.isArray(emp.skills) ? emp.skills : []).join(', ');

  // PFP Preview Setup
  const photoPreview = document.getElementById('edit-emp-photo-preview');
  const initialsPreview = document.getElementById('edit-emp-initials-preview');
  const urlInput = document.getElementById('edit-emp-photo-url-input');
  const fileInput = document.getElementById('edit-emp-photo-file');
  const removeBtn = document.getElementById('edit-emp-remove-photo-btn');

  if (fileInput) fileInput.value = '';
  if (urlInput) urlInput.value = (emp.avatarUrl && emp.avatarUrl.startsWith('http')) ? emp.avatarUrl : '';

  const initials = getEmployeeInitials(emp.name);
  if (initialsPreview) initialsPreview.textContent = initials;

  if (emp.avatarUrl && String(emp.avatarUrl).trim().length > 0) {
    if (photoPreview) {
      photoPreview.src = emp.avatarUrl;
      photoPreview.style.display = 'block';
    }
    if (initialsPreview) initialsPreview.style.display = 'none';
    if (removeBtn) removeBtn.style.display = 'inline-block';
  } else {
    if (photoPreview) {
      photoPreview.src = '';
      photoPreview.style.display = 'none';
    }
    if (initialsPreview) initialsPreview.style.display = 'block';
    if (removeBtn) removeBtn.style.display = 'none';
  }

  const modal = document.getElementById('edit-emp-modal');
  if (modal) {
    modal.classList.add('active');
    modal.style.display = 'flex';
    modal.style.opacity = '1';
    modal.style.pointerEvents = 'auto';
  }
};

window.closeEditEmployeeModal = function() {
  const modal = document.getElementById('edit-emp-modal');
  if (modal) {
    modal.classList.remove('active');
    modal.style.display = 'none';
    modal.style.opacity = '0';
    modal.style.pointerEvents = 'none';
  }
};

function initEditEmployeeModal() {
  const modal = document.getElementById('edit-emp-modal');
  const form = document.getElementById('edit-emp-form');

  const fileInput = document.getElementById('edit-emp-photo-file');
  const urlInput = document.getElementById('edit-emp-photo-url-input');
  const photoPreview = document.getElementById('edit-emp-photo-preview');
  const initialsPreview = document.getElementById('edit-emp-initials-preview');
  const removeBtn = document.getElementById('edit-emp-remove-photo-btn');

  removeBtn?.addEventListener('click', () => {
    editSelectedPhotoDataUrl = null;
    if (fileInput) fileInput.value = '';
    if (urlInput) urlInput.value = '';
    if (photoPreview) {
      photoPreview.src = '';
      photoPreview.style.display = 'none';
    }
    if (initialsPreview) initialsPreview.style.display = 'block';
    if (removeBtn) removeBtn.style.display = 'none';
  });

  fileInput?.addEventListener('change', (evt) => {
    const file = evt.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = function(e) {
        editSelectedPhotoDataUrl = e.target.result;
        if (photoPreview) {
          photoPreview.src = editSelectedPhotoDataUrl;
          photoPreview.style.display = 'block';
        }
        if (initialsPreview) initialsPreview.style.display = 'none';
        if (removeBtn) removeBtn.style.display = 'inline-block';
      };
      reader.readAsDataURL(file);
    }
  });

  urlInput?.addEventListener('input', (evt) => {
    const val = evt.target.value.trim();
    if (val) {
      editSelectedPhotoDataUrl = val;
      if (photoPreview) {
        photoPreview.src = val;
        photoPreview.style.display = 'block';
      }
      if (initialsPreview) initialsPreview.style.display = 'none';
      if (removeBtn) removeBtn.style.display = 'inline-block';
    }
  });

  form?.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!activeTargetEmpId) return;

    const data = window.apexStore ? window.apexStore.get() : { employees: [] };
    const emp = (data.employees || []).find(e => e.id === activeTargetEmpId);

    const name = document.getElementById('edit-emp-name-input').value.trim();
    const role = document.getElementById('edit-emp-role-input').value.trim();
    const department = document.getElementById('edit-emp-dept-select').value;
    const phone = document.getElementById('edit-emp-phone-input').value.trim();
    const email = document.getElementById('edit-emp-email-input').value.trim();
    const joiningDate = document.getElementById('edit-emp-date-input').value;
    const wage = parseFloat(document.getElementById('edit-emp-wage-input').value) || 500;
    const assignedProject = document.getElementById('edit-emp-project-select').value;
    const status = document.getElementById('edit-emp-status-select').value;
    const skillsRaw = document.getElementById('edit-emp-skills-input').value;
    const skills = skillsRaw.split(',').map(s => s.trim()).filter(Boolean);

    if (!name || !email || !role || !department) {
      if (typeof window.showToast === 'function') window.showToast('Missing Fields', 'Please complete all required fields.', 'warning');
      return;
    }

    const saveUpdatedProfile = async (finalPhotoUrl) => {
      const updates = {
        name,
        role,
        department,
        phone,
        email,
        joiningDate,
        hourlyRate: wage,
        wage: wage,
        assignedProject,
        status,
        skills,
        avatarUrl: finalPhotoUrl
      };

      try {
        await window.apexStore.updateEmployee(activeTargetEmpId, updates);
        window.closeEditEmployeeModal();
        renderEmployeeList();
        if (typeof window.showToast === 'function') {
          window.showToast('Employee Updated', `${name}'s profile photo and details updated.`, 'success');
        }
      } catch(err) {
        if (typeof window.showToast === 'function') window.showToast('Update Failed', err.message, 'danger');
      }
    };

    const photoFile = fileInput?.files[0];
    if (photoFile) {
      const reader = new FileReader();
      reader.onload = function(evt) {
        saveUpdatedProfile(evt.target.result);
      };
      reader.readAsDataURL(photoFile);
    } else {
      const urlVal = urlInput?.value.trim();
      const finalUrl = urlVal || editSelectedPhotoDataUrl || (emp ? emp.avatarUrl : null);
      saveUpdatedProfile(finalUrl);
    }
  });
}

function initDeleteConfirmModal() {
  const confirmBtn = document.getElementById('confirm-delete-submit-btn');
  confirmBtn?.addEventListener('click', async () => {
    if (!activeTargetEmpId) return;

    try {
      await window.apexStore.deleteEmployee(activeTargetEmpId);
      document.getElementById('confirm-delete-modal').style.display = 'none';
      window.closeEmployeeProfile();
      renderEmployeeList();
      if (typeof window.showToast === 'function') {
        window.showToast('Employee Removed', 'Employee has been removed from workforce directory.', 'info');
      }
    } catch(err) {
      if (typeof window.showToast === 'function') window.showToast('Delete Error', err.message, 'danger');
    }
  });
}

window.promptRemoveEmployee = function(empId) {
  activeTargetEmpId = empId;
  const data = window.apexStore ? window.apexStore.get() : { employees: [] };
  const emp = (data.employees || []).find(e => e.id === empId);

  const textEl = document.getElementById('confirm-delete-text');
  if (textEl && emp) {
    textEl.textContent = `Are you sure you want to remove "${emp.name}" (${emp.id})?`;
  }

  const modal = document.getElementById('confirm-delete-modal');
  if (modal) {
    modal.style.display = 'flex';
  }
};
