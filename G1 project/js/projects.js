// G1 INTERNS WORKFORCE MANAGEMENT PLATFORM - PROJECTS MODULE ENGINE

let currentEditingProjectId = null;

document.addEventListener('DOMContentLoaded', () => {
  renderProjectsGrid();
  initProjectFilters();
  initAddProjectModal();
  initEditProjectModal();

  window.addEventListener('apexDataChanged', () => {
    renderProjectsGrid();
  });

  window.addEventListener('apexLangChanged', () => {
    renderProjectsGrid();
  });
});

function renderProjectsGrid() {
  const container = document.getElementById('projects-grid-container');
  if (!container) return;

  const data = window.apexStore ? window.apexStore.get() : { projects: [] };
  let projects = [...(data.projects || [])];

  const searchQ = document.getElementById('filter-project-search')?.value.toLowerCase().trim() || '';
  const statusFilter = document.getElementById('filter-project-status')?.value || 'all';
  const deptFilter = document.getElementById('filter-project-dept')?.value || 'all';

  if (searchQ) {
    projects = projects.filter(p => 
      (p.name && p.name.toLowerCase().includes(searchQ)) || 
      (p.siteLocation && p.siteLocation.toLowerCase().includes(searchQ)) || 
      (p.leadEngineer && p.leadEngineer.toLowerCase().includes(searchQ))
    );
  }
  if (statusFilter !== 'all') {
    projects = projects.filter(p => p.status === statusFilter);
  }
  if (deptFilter !== 'all') {
    projects = projects.filter(p => p.department === deptFilter);
  }

  if (!data.projects || data.projects.length === 0) {
    container.innerHTML = `
      <div class="empty-state-box" style="grid-column: 1/-1; text-align: center; padding: 40px 20px;">
        <div class="empty-state-icon" style="font-size: 3rem; margin-bottom: 12px;">🏗️</div>
        <h3 class="empty-state-title" style="color: white; font-weight: 800; font-size: 1.25rem;">No Projects Added Yet</h3>
        <p class="empty-state-text" style="color: #94a3b8; margin-bottom: 16px;">Your workspace project portfolio is clean. Create your first project to start tracking work.</p>
        <button class="btn btn-primary" onclick="openAddProjectModal()" style="font-weight: 700;">+ Add Project</button>
      </div>
    `;
    if (window.apexI18n) window.apexI18n.applyTranslations();
    return;
  }

  if (projects.length === 0) {
    container.innerHTML = `
      <div class="empty-state-box" style="grid-column: 1/-1; text-align: center; padding: 40px 20px;">
        <div class="empty-state-icon" style="font-size: 3rem; margin-bottom: 12px;">🔍</div>
        <h3 class="empty-state-title" style="color: white; font-weight: 800;">No Projects Found</h3>
        <p class="empty-state-text" style="color: #94a3b8;">No projects match your search query or filters.</p>
      </div>
    `;
    if (window.apexI18n) window.apexI18n.applyTranslations();
    return;
  }

  const currencySymbol = data.settings?.currencySymbol || '₹';

  container.innerHTML = projects.map(prj => {
    const statusBadgeClass = prj.status === 'Completed' ? 'badge-success' : prj.status === 'On Schedule' ? 'badge-info' : prj.status === 'Under Review' ? 'badge-warning' : 'badge-purple';
    const progress = prj.progressPct || 15;
    const spentLakhs = ((prj.budgetSpent || 0) / 100000).toFixed(2);
    const totalLakhs = ((prj.totalBudget || 50000000) / 100000).toFixed(2);

    return `
      <div class="glass-card glow-card project-card">
        <div>
          <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 8px;">
            <span style="font-size: 0.72rem; font-weight: 800; color: var(--accent-primary); letter-spacing: 0.05em; background: rgba(6,182,212,0.12); padding: 2px 8px; border-radius: var(--radius-full); border: 1px solid rgba(6,182,212,0.3);">${prj.id}</span>
            <span class="badge ${statusBadgeClass}">${prj.status || 'In Progress'}</span>
          </div>

          <h3 style="font-size: 1.15rem; font-weight: 800; color: white; margin-bottom: 6px;">${prj.name}</h3>
          <div style="font-size: 0.85rem; color: var(--accent-primary); font-weight: 700; display: flex; align-items: center; gap: 6px; margin-bottom: 14px;">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="flex-shrink: 0;"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
            ${prj.siteLocation || 'Site'}
          </div>

          <!-- Progress Bar -->
          <div style="margin-bottom: 14px;">
            <div style="display: flex; justify-content: space-between; font-size: 0.78rem; font-weight: 700; color: var(--text-secondary); margin-bottom: 4px;">
              <span>Site Completion</span>
              <span style="color: var(--accent-primary);">${progress}%</span>
            </div>
            <div class="progress-bar-bg">
              <div class="progress-bar-fill" style="width: ${progress}%;"></div>
            </div>
          </div>

          <!-- Financial & Workforce Metadata Grid -->
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; padding: 10px; background: rgba(0,0,0,0.2); border-radius: var(--radius-md); border: 1px solid rgba(255,255,255,0.05); font-size: 0.78rem;">
            <div>
              <div style="color: var(--text-muted); font-size: 0.7rem;">Allocated Budget</div>
              <div style="font-weight: 800; color: white; margin-top: 2px;">${currencySymbol}${totalLakhs} L</div>
            </div>
            <div>
              <div style="color: var(--text-muted); font-size: 0.7rem;">Budget Spent</div>
              <div style="font-weight: 800; color: var(--accent-warning); margin-top: 2px;">${currencySymbol}${spentLakhs} L</div>
            </div>
          </div>
        </div>

        <div style="display: flex; gap: 8px; margin-top: 12px;">
          <button class="btn btn-secondary btn-sm" style="flex: 1; justify-content: center;" onclick="openEditProjectModal('${prj.id}')">
            ✏️ Edit Site
          </button>
          <button class="btn btn-secondary btn-sm" style="border-color: var(--accent-danger); color: var(--accent-danger); justify-content: center;" onclick="window.promptDeleteProject('${prj.id}')" title="Delete Construction Site">
            🗑️ Delete
          </button>
        </div>
      </div>
    `;
  }).join('');

  if (window.apexI18n) {
    window.apexI18n.applyTranslations();
  }
}

function initProjectFilters() {
  document.getElementById('filter-project-search')?.addEventListener('input', renderProjectsGrid);
  document.getElementById('filter-project-status')?.addEventListener('change', renderProjectsGrid);
  document.getElementById('filter-project-dept')?.addEventListener('change', renderProjectsGrid);
}

window.openAddProjectModal = function() {
  const modal = document.getElementById('add-project-modal');
  if (modal) {
    modal.classList.add('active');
    modal.style.display = 'flex';
    modal.style.opacity = '1';
    modal.style.pointerEvents = 'auto';
  }
};

window.closeAddProjectModal = function() {
  const modal = document.getElementById('add-project-modal');
  if (modal) {
    modal.classList.remove('active');
    modal.style.display = 'none';
    modal.style.opacity = '0';
    modal.style.pointerEvents = 'none';
  }
};

document.addEventListener('click', (e) => {
  const prjBtn = e.target.closest('#open-add-project-btn');
  if (prjBtn) {
    e.preventDefault();
    window.openAddProjectModal();
  }
});

function initAddProjectModal() {
  const closeBtn = document.getElementById('close-add-project-btn');
  const form = document.getElementById('add-project-form');

  closeBtn?.addEventListener('click', window.closeAddProjectModal);

  form?.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!window.apexStore) return;

    const nameEl = document.getElementById('new-prj-name');
    const locationEl = document.getElementById('new-prj-location');
    const deptEl = document.getElementById('new-prj-dept');
    const statusEl = document.getElementById('new-prj-status');
    const budgetEl = document.getElementById('new-prj-budget');
    const leadEl = document.getElementById('new-prj-lead');

    const name = nameEl ? nameEl.value.trim() : '';
    const siteLocation = locationEl ? locationEl.value.trim() : '';
    const department = deptEl ? deptEl.value : 'Engineering';
    const status = statusEl ? statusEl.value : 'In Progress';
    const totalBudget = budgetEl ? parseFloat(budgetEl.value) || 50000000 : 50000000;
    const leadEngineer = leadEl ? leadEl.value.trim() : 'Site Supervisor';

    if (!name) {
      if (window.showToast) window.showToast('Project Name Required', 'Please enter a valid construction project name.', 'warning');
      nameEl?.focus();
      return;
    }

    if (!siteLocation) {
      if (window.showToast) window.showToast('Site Location Required', 'Please enter a valid construction site location.', 'warning');
      locationEl?.focus();
      return;
    }

    const newProject = {
      id: `PRJ-${Math.floor(100 + Math.random() * 900)}`,
      name,
      siteLocation,
      status,
      progressPct: status === 'Completed' ? 100 : 15,
      assignedEngCount: 0,
      budgetSpent: 0,
      totalBudget,
      leadEngineer,
      department
    };

    try {
      await window.apexStore.addProject(newProject);
      const searchInput = document.getElementById('filter-project-search');
      if (searchInput) searchInput.value = '';
      const statusSelect = document.getElementById('filter-project-status');
      if (statusSelect) statusSelect.value = 'all';

      window.closeAddProjectModal();
      form.reset();
      renderProjectsGrid();
      if (window.showToast) window.showToast('Project Created', `${name} created successfully.`, 'success');
    } catch(err) {
      if (window.showToast) window.showToast('Save Failed', err.message, 'danger');
    }
  });
}

window.openEditProjectModal = function(prjId) {
  currentEditingProjectId = prjId;
  const data = window.apexStore ? window.apexStore.get() : null;
  if (!data) return;

  const prj = (data.projects || []).find(p => p.id === prjId);
  if (!prj) return;

  if (document.getElementById('edit-prj-name')) document.getElementById('edit-prj-name').value = prj.name || '';
  if (document.getElementById('edit-prj-location')) document.getElementById('edit-prj-location').value = prj.siteLocation || '';
  if (document.getElementById('edit-prj-spent')) document.getElementById('edit-prj-spent').value = prj.budgetSpent || 0;
  if (document.getElementById('edit-prj-budget')) document.getElementById('edit-prj-budget').value = prj.totalBudget || 50000000;
  if (document.getElementById('edit-prj-status')) document.getElementById('edit-prj-status').value = prj.status || 'In Progress';
  if (document.getElementById('edit-prj-progress')) document.getElementById('edit-prj-progress').value = prj.progressPct || 15;

  const modal = document.getElementById('edit-project-modal');
  if (modal) {
    modal.classList.add('active');
    modal.style.display = 'flex';
    modal.style.opacity = '1';
    modal.style.pointerEvents = 'auto';
  }
};

window.closeEditProjectModal = function() {
  const modal = document.getElementById('edit-project-modal');
  if (modal) {
    modal.classList.remove('active');
    modal.style.display = 'none';
    modal.style.opacity = '0';
    modal.style.pointerEvents = 'none';
  }
};

function initEditProjectModal() {
  const form = document.getElementById('edit-prj-form');
  const modal = document.getElementById('edit-project-modal');
  const closeBtn = document.getElementById('close-edit-project-btn');

  closeBtn?.addEventListener('click', window.closeEditProjectModal);

  form?.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!currentEditingProjectId) return;

    const name = document.getElementById('edit-prj-name')?.value.trim();
    const siteLocation = document.getElementById('edit-prj-location')?.value.trim();
    const budgetSpent = parseFloat(document.getElementById('edit-prj-spent')?.value) || 0;
    const totalBudget = parseFloat(document.getElementById('edit-prj-budget')?.value) || 5000000;
    const status = document.getElementById('edit-prj-status')?.value || 'In Progress';
    const progressPct = parseInt(document.getElementById('edit-prj-progress')?.value, 10) || 0;

    const prjObj = {
      name,
      siteLocation,
      budgetSpent,
      totalBudget,
      status,
      progressPct
    };

    try {
      await window.apexStore.updateProject(currentEditingProjectId, prjObj);
      window.closeEditProjectModal();
      renderProjectsGrid();
      if (window.showToast) window.showToast('Project Updated', `${name} updated successfully.`, 'success');
    } catch(err) {
      if (window.showToast) window.showToast('Update Failed', err.message, 'danger');
    }
  });

  document.getElementById('edit-prj-delete-btn')?.addEventListener('click', () => {
    if (currentEditingProjectId) {
      window.promptDeleteProject(currentEditingProjectId);
    }
  });
}

window.promptDeleteProject = async function(prjId) {
  const data = window.apexStore ? window.apexStore.get() : { projects: [] };
  const prj = (data.projects || []).find(p => p.id === prjId);
  if (!prj) return;

  if (confirm(`Are you sure you want to delete project "${prj.name}"?`)) {
    try {
      await window.apexStore.deleteProject(prjId);
      window.closeEditProjectModal();
      renderProjectsGrid();
      if (window.showToast) window.showToast('Project Deleted', `Removed project ${prj.name}.`, 'info');
    } catch(err) {
      if (window.showToast) window.showToast('Delete Failed', err.message, 'danger');
    }
  }
};

window.deleteProject = window.promptDeleteProject;
