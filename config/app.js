const API_BASE = 'api';

const $=id=>document.getElementById(id);
let workers = [];
let projects = [];
let attendance = {};
let selectedMonth = new Date().toISOString().slice(0, 7);
let currentUser = JSON.parse(sessionStorage.getItem('sf_user')) || null;
let isRegistering = false;

const money = value => '₹' + Math.round(value).toLocaleString('en-IN');
const initials = name => name ? name.split(' ').map(word=>word[0]).slice(0,2).join('') : 'U';

function toast(message){
  $('toast').textContent = message;
  $('toast').classList.remove('hidden');
  setTimeout(() => $('toast').classList.add('hidden'), 2300);
}

// API Calls
async function fetchWorkers(){
  try {
    const res = await fetch(`${API_BASE}/workers.php`);
    if(res.ok) workers = await res.json();
  } catch(e) { console.error(e); }
}

async function fetchProjects(){
  try {
    const res = await fetch(`${API_BASE}/projects.php`);
    if(res.ok) projects = await res.json();
  } catch(e) { console.error(e); }
}

async function fetchAttendance(){
  try {
    const res = await fetch(`${API_BASE}/attendance.php?month=${selectedMonth}`);
    if(res.ok) attendance = await res.json();
  } catch(e) { console.error(e); }
}

async function loadAllData(){
  await Promise.all([fetchWorkers(), fetchProjects(), fetchAttendance()]);
  renderDashboard();
  renderWorkers();
  renderAttendance();
  renderWages();
  renderProjects();
}

function daysInMonth(){
  const [year, month] = selectedMonth.split('-').map(Number);
  return new Date(year, month, 0).getDate();
}

function dateFor(day){
  return `${selectedMonth}-${String(day).padStart(2, '0')}`;
}

function attendanceKey(workerId, day){
  return `${workerId}_${dateFor(day)}`;
}

function getStatus(workerId, day){
  const key = attendanceKey(workerId, day);
  if(attendance[key]) return attendance[key];
  return new Date(dateFor(day)).getDay() === 0 ? 'absent' : 'present';
}

function workerPayroll(workerId){
  let present = 0, leave = 0;
  for(let day = 1; day <= daysInMonth(); day++){
    const status = getStatus(workerId, day);
    if(status === 'present') present++;
    if(status === 'leave') leave++;
  }
  const worker = workers.find(item => Number(item.id) === Number(workerId));
  return { present, leave, pay: present * (worker?.wage || 0) };
}

function renderMonths(){
  const today = new Date();
  $('monthSelect').innerHTML = Array.from({length: 9}, (_, index) => {
    const date = new Date(today.getFullYear(), today.getMonth() + index - 5, 1);
    const value = date.toISOString().slice(0, 7);
    return `<option value="${value}" ${value === selectedMonth ? 'selected' : ''}>${date.toLocaleString('en-IN', {month: 'long', year: 'numeric'})}</option>`;
  }).join('');
}

function renderDashboard(){
  const today = new Date().getDate();
  const present = workers.filter(worker => getStatus(worker.id, today) === 'present').length;
  const payroll = workers.reduce((total, worker) => total + workerPayroll(worker.id).pay, 0);
  $('stats').innerHTML = `
    <article class="stat"><label>Total workers</label><strong>${workers.length}</strong><small>Registered workforce</small></article>
    <article class="stat"><label>Present today</label><strong>${present}</strong><small>${workers.length ? Math.round(present/workers.length*100) : 0}% attendance</small></article>
    <article class="stat"><label>Active projects</label><strong>${projects.length}</strong><small>Across active sites</small></article>
    <article class="stat"><label>Monthly payroll</label><strong>${money(payroll)}</strong><small>Calculated automatically</small></article>`;
  $('chart').innerHTML = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map((label, index) => `<div class="bar-set"><div class="bar ${index===5?'main':''}" style="height:${47+(index*11)%43}%"></div><small>${label}</small></div>`).join('');
  $('projectList').innerHTML = projects.slice(0,3).map(project => {
    const assigned = workers.filter(worker => worker.project === project.name).length;
    return `<div class="project-row"><span class="project-icon">⌂</span><div><b>${project.name}</b><small>${assigned} workers · ${project.location}</small><div class="progress"><span style="width:${project.progress}%;background:${project.color}"></span></div></div><b>${project.progress}%</b></div>`;
  }).join('') || '<p class="empty">No active projects.</p>';
  $('recentWorkers').innerHTML = workers.slice(-4).reverse().map(worker => `<tr><td><span class="worker"><i class="avatar">${initials(worker.name)}</i>${worker.name}</span></td><td>${worker.project}</td><td>${money(worker.wage)}</td><td><span class="badge">Active</span></td></tr>`).join('') || '<tr><td colspan="4" class="empty">No workers yet.</td></tr>';
}

function renderWorkers(){
  const search = $('workerSearch').value.toLowerCase();
  const list = workers.filter(worker => (worker.name + worker.project + worker.phone).toLowerCase().includes(search));
  $('workerTable').innerHTML = list.map(worker => `<tr><td><span class="worker"><i class="avatar">${initials(worker.name)}</i>${worker.name}</span></td><td>${worker.phone}</td><td>${worker.project}</td><td>${new Date(worker.joined).toLocaleDateString('en-IN',{day:'2-digit',month:'short',year:'numeric'})}</td><td>${money(worker.wage)}</td><td>${worker.leaves}</td><td><button class="icon-btn" onclick="editWorker(${worker.id})">✎</button> <button class="icon-btn danger" onclick="removeWorker(${worker.id})">⌫</button></td></tr>`).join('');
  $('workerEmpty').classList.toggle('hidden', list.length > 0);
}

function renderAttendance(){
  const days = daysInMonth();
  $('attendanceHead').innerHTML = `<tr><th>Worker</th>${Array.from({length: days}, (_, index) => `<th>${index + 1}<br>${new Date(dateFor(index + 1)).toLocaleDateString('en', {weekday: 'narrow'})}</th>`).join('')}</tr>`;
  $('attendanceBody').innerHTML = workers.map(worker => `<tr><td><b>${worker.name}</b><br><small>${worker.project}</small></td>${Array.from({length: days}, (_, index) => {
    const day = index + 1, status = getStatus(worker.id, day), symbol = status === 'present' ? '✓' : status === 'leave' ? 'L' : '—';
    return `<td><button class="attendance-btn ${status}" data-worker="${worker.id}" data-day="${day}">${symbol}</button></td>`;
  }).join('')}</tr>`).join('');
}

function renderWages(){
  let totalPay = 0, totalDays = 0;
  $('wageTable').innerHTML = workers.map(worker => {
    const summary = workerPayroll(worker.id);
    totalPay += summary.pay;
    totalDays += summary.present;
    return `<tr><td><span class="worker"><i class="avatar">${initials(worker.name)}</i>${worker.name}</span></td><td>${worker.project}</td><td>${summary.present} days</td><td>${summary.leave} days</td><td>${money(worker.wage)}</td><td><b>${money(summary.pay)}</b></td></tr>`;
  }).join('');
  $('totalPayroll').textContent = money(totalPay);
  $('payrollWorkers').textContent = workers.length;
  $('payrollDays').textContent = `${totalDays} worker-days`;
  const possible = workers.length * daysInMonth();
  $('avgAttendance').textContent = `${possible ? Math.round(totalDays / possible * 100) : 0}%`;
}

function renderProjects(){
  $('projectsGrid').innerHTML = projects.map(project => {
    const assigned = workers.filter(worker => worker.project === project.name).length;
    return `<article class="card project-card"><div class="project-card-head"><span class="project-icon">⌂</span><button class="icon-btn danger" onclick="removeProject(${project.id})">⌫</button></div><h3>${project.name}</h3><p>${project.location}</p><div class="progress"><span style="width:${project.progress}%;background:${project.color}"></span></div><footer><span>${assigned} workers</span><b>${project.progress}% completed</b></footer></article>`;
  }).join('');
}

// Global modal helpers
window.editWorker = function(id){
  const worker = workers.find(item => Number(item.id) === Number(id));
  if(!worker) return;
  openModal('Edit worker details', `
    <form id="modalForm" class="form-grid">
      <input type="hidden" name="id" value="${worker.id}">
      <div class="field"><label>Worker name</label><input name="name" value="${worker.name}" required></div>
      <div class="field"><label>Phone number</label><input name="phone" value="${worker.phone}" required></div>
      <div class="field"><label>Project</label><select name="project">${projects.map(p => `<option ${p.name === worker.project ? 'selected' : ''}>${p.name}</option>`).join('')}</select></div>
      <div class="field"><label>Daily wage (₹)</label><input type="number" name="wage" value="${worker.wage}" required></div>
      <div class="field"><label>Total leaves taken</label><input type="number" name="leaves" value="${worker.leaves}"></div>
      <button class="primary full" style="grid-column:1/-1">Save worker updates</button>
    </form>`, async data => {
      const res = await fetch(`${API_BASE}/workers.php`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(data)
      });
      if(res.ok){
        toast('Worker updated in database.');
        await fetchWorkers();
        renderWorkers(); renderDashboard(); renderWages();
      }
    });
};

window.removeWorker = async function(id){
  if(confirm('Are you sure you want to delete this worker?')){
    const res = await fetch(`${API_BASE}/workers.php?id=${id}`, { method: 'DELETE' });
    if(res.ok){
      toast('Worker removed from database.');
      await fetchWorkers();
      renderWorkers(); renderDashboard(); renderWages();
    }
  }
};

window.removeProject = async function(id){
  if(confirm('Are you sure you want to delete this project?')){
    const res = await fetch(`${API_BASE}/projects.php?id=${id}`, { method: 'DELETE' });
    if(res.ok){
      toast('Project deleted.');
      await fetchProjects();
      renderProjects(); renderDashboard();
    }
  }
};

function openModal(title, content, onSubmit){
  $('modalRoot').innerHTML = `<div class="modal-bg"><article class="modal"><header><h2>${title}</h2><button class="close" onclick="closeModal()">✕</button></header>${content}</article></div>`;
  const form = document.querySelector('#modalForm');
  if(form){
    form.onsubmit = e => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(form).entries());
      onSubmit(data);
      closeModal();
    };
  }
}
window.closeModal = () => $('modalRoot').innerHTML = '';

// Auth Handlers
$('loginForm').onsubmit = async e => {
  e.preventDefault();
  const action = isRegistering ? 'register' : 'login';
  const payload = {
    action,
    fullName: $('fullName').value,
    email: $('email').value,
    password: $('password').value,
    role: $('accountRole').value
  };
  
  try {
    const res = await fetch(`${API_BASE}/auth.php`, {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify(payload)
    });
    const result = await res.json();
    if(res.ok && result.user){
      currentUser = result.user;
      sessionStorage.setItem('sf_user', JSON.stringify(currentUser));
      showApp();
      toast(`Welcome, ${currentUser.name}!`);
    } else {
      $('loginError').textContent = result.error || 'Authentication failed.';
    }
  } catch(err) {
    $('loginError').textContent = 'Could not connect to server.';
  }
};

$('authSwitch').onclick = () => {
  isRegistering = !isRegistering;
  $('authTitle').textContent = isRegistering ? 'Create your account' : 'Sign in to SiteForge';
  $('authEyebrow').textContent = isRegistering ? 'Get started free' : 'Welcome back';
  $('authSubmit').textContent = isRegistering ? 'Create account →' : 'Sign in to dashboard →';
  $('authSwitchText').textContent = isRegistering ? 'Already have an account?' : 'New to SiteForge?';
  $('authSwitch').textContent = isRegistering ? 'Sign in' : 'Create an account';
  $('nameField').classList.toggle('hidden', !isRegistering);
  $('roleField').classList.toggle('hidden', !isRegistering);
  $('loginError').textContent = '';
};

function showApp(){
  $('loginScreen').classList.add('hidden');
  $('appScreen').classList.remove('hidden');
  $('userName').textContent = currentUser.name;
  $('userRole').textContent = currentUser.role;
  $('userAvatar').textContent = initials(currentUser.name);
  renderMonths();
  loadAllData();
}

$('logout').onclick = () => {
  sessionStorage.removeItem('sf_user');
  currentUser = null;
  location.reload();
};

// Navigation
document.querySelectorAll('.nav-item, [data-go]').forEach(btn => {
  btn.onclick = () => {
    const target = btn.dataset.view || btn.dataset.go;
    document.querySelectorAll('.nav-item').forEach(nav => nav.classList.toggle('active', nav.dataset.view === target));
    document.querySelectorAll('.view').forEach(view => view.classList.toggle('active', view.id === target));
    const titles = { dashboard: 'Overview', workers: 'Workforce Directory', attendance: 'Attendance Sheet', wages: 'Wages & Payroll', projects: 'Active Projects' };
    $('pageTitle').textContent = titles[target] || 'Dashboard';
  };
});

$('monthSelect').onchange = e => {
  selectedMonth = e.target.value;
  fetchAttendance().then(() => {
    renderAttendance(); renderWages(); renderDashboard();
  });
};

$('workerSearch').oninput = renderWorkers;

// Add Worker Modal
$('addWorker').onclick = $('topAdd').onclick = () => {
  openModal('Add new worker', `
    <form id="modalForm" class="form-grid">
      <div class="field"><label>Full name</label><input name="name" placeholder="e.g. Rajesh Sharma" required></div>
      <div class="field"><label>Phone number</label><input name="phone" placeholder="e.g. 98765 12345" required></div>
      <div class="field"><label>Assigned project</label><select name="project">${projects.map(p => `<option>${p.name}</option>`).join('')}</select></div>
      <div class="field"><label>Daily wage rate (₹)</label><input type="number" name="wage" value="950" required></div>
      <button class="primary full" style="grid-column:1/-1">Add worker to roster</button>
    </form>`, async data => {
      const res = await fetch(`${API_BASE}/workers.php`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(data)
      });
      if(res.ok){
        toast('Worker added successfully.');
        await fetchWorkers();
        renderWorkers(); renderDashboard(); renderWages();
      }
    });
};

// Add Project Modal
$('addProject').onclick = () => {
  openModal('Add new project', `
    <form id="modalForm" class="form-grid">
      <div class="field"><label>Project name</label><input name="name" placeholder="e.g. Green Valley Towers" required></div>
      <div class="field"><label>Site location</label><input name="location" placeholder="e.g. Whitefield, Bengaluru" required></div>
      <div class="field"><label>Completion progress (%)</label><input type="number" name="progress" value="25" min="0" max="100" required></div>
      <button class="primary full" style="grid-column:1/-1">Create project</button>
    </form>`, async data => {
      const res = await fetch(`${API_BASE}/projects.php`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(data)
      });
      if(res.ok){
        toast('Project created successfully.');
        await fetchProjects();
        renderProjects(); renderDashboard();
      }
    });
};

// Attendance Toggle Grid
$('attendanceBody').onclick = e => {
  const btn = e.target.closest('.attendance-btn');
  if(!btn) return;
  const workerId = btn.dataset.worker;
  const day = btn.dataset.day;
  const current = getStatus(workerId, day);
  const next = current === 'present' ? 'leave' : current === 'leave' ? 'absent' : 'present';
  attendance[attendanceKey(workerId, day)] = next;
  btn.className = `attendance-btn ${next}`;
  btn.textContent = next === 'present' ? '✓' : next === 'leave' ? 'L' : '—';
};

$('saveAttendance').onclick = async () => {
  const res = await fetch(`${API_BASE}/attendance.php`, {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({ attendance })
  });
  if(res.ok){
    toast('Attendance records saved to database.');
    renderWages(); renderDashboard();
  }
};

// Export CSV
$('exportPayroll').onclick = () => {
  const rows = [['Worker', 'Project', 'Present Days', 'Leave Days', 'Daily Wage', 'Payable Wage']];
  workers.forEach(worker => {
    const summary = workerPayroll(worker.id);
    rows.push([worker.name, worker.project, summary.present, summary.leave, worker.wage, summary.pay]);
  });
  const csv = rows.map(row => row.map(v => `"${v}"`).join(',')).join('\n');
  const blob = new Blob([csv], {type: 'text/csv'});
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `SiteForge_Payroll_${selectedMonth}.csv`;
  a.click();
  toast('Payroll exported to CSV.');
};

if(currentUser) showApp();
