const demoWorkers=[
  {id:1,name:'Ramesh Kumar',phone:'98765 43210',project:'Skyline Residences',joined:'2025-10-14',wage:950,leaves:1},
  {id:2,name:'Sanjay Patel',phone:'98111 56782',project:'Metro Station East',joined:'2025-12-03',wage:1050,leaves:2},
  {id:3,name:'Mahesh Yadav',phone:'99220 61487',project:'Skyline Residences',joined:'2026-01-18',wage:900,leaves:0},
  {id:4,name:'Imran Shaikh',phone:'97654 30965',project:'Riverfront Plaza',joined:'2026-02-08',wage:1100,leaves:1}
];
const demoProjects=[
  {id:1,name:'Skyline Residences',location:'Sector 62, Noida',progress:72,color:'#207f5c'},
  {id:2,name:'Metro Station East',location:'Phase 2, Gurugram',progress:48,color:'#d58b22'},
  {id:3,name:'Riverfront Plaza',location:'Sabarmati, Ahmedabad',progress:86,color:'#4278a9'}
];
const demoAccountEmails=new Set(['manager@siteforge.com','contractor@siteforge.com']);

const $=id=>document.getElementById(id);
let workers=JSON.parse(localStorage.getItem('sf_workers'))||demoWorkers;
let projects=JSON.parse(localStorage.getItem('sf_projects'))||demoProjects;
const savedAccounts=JSON.parse(localStorage.getItem('sf_accounts'))||{};
const savedAccountEntries=Object.entries(savedAccounts);
let accounts=Object.fromEntries(savedAccountEntries.filter(([email])=>!demoAccountEmails.has(email)));
if(Object.keys(accounts).length!==savedAccountEntries.length){
  localStorage.setItem('sf_accounts',JSON.stringify(accounts));
}
let attendance=JSON.parse(localStorage.getItem('sf_attendance'))||{};
let selectedMonth=new Date().toISOString().slice(0,7);
let currentUser=null;
let isRegistering=false;

const money=value=>'₹'+Math.round(value).toLocaleString('en-IN');
const initials=name=>name.split(' ').map(word=>word[0]).slice(0,2).join('');
function save(){
  localStorage.setItem('sf_workers',JSON.stringify(workers));
  localStorage.setItem('sf_projects',JSON.stringify(projects));
  localStorage.setItem('sf_accounts',JSON.stringify(accounts));
  localStorage.setItem('sf_attendance',JSON.stringify(attendance));
}
function daysInMonth(){const [year,month]=selectedMonth.split('-').map(Number);return new Date(year,month,0).getDate();}
function dateFor(day){return `${selectedMonth}-${String(day).padStart(2,'0')}`;}
function attendanceKey(workerId,day){return `${workerId}_${dateFor(day)}`;}
function getStatus(workerId,day){
  if(attendance[attendanceKey(workerId,day)])return attendance[attendanceKey(workerId,day)];
  return new Date(dateFor(day)).getDay()===0?'absent':'present';
}
function workerPayroll(workerId){
  let present=0,leave=0;
  for(let day=1;day<=daysInMonth();day++){
    const status=getStatus(workerId,day);
    if(status==='present')present++;
    if(status==='leave')leave++;
  }
  const worker=workers.find(item=>item.id===workerId);
  return {present,leave,pay:present*(worker?.wage||0)};
}
function toast(message){
  $('toast').textContent=message;
  $('toast').classList.remove('hidden');
  setTimeout(()=>$('toast').classList.add('hidden'),2300);
}

function renderMonths(){
  const today=new Date();
  $('monthSelect').innerHTML=Array.from({length:9},(_,index)=>{
    const date=new Date(today.getFullYear(),today.getMonth()+index-5,1);
    const value=date.toISOString().slice(0,7);
    return `<option value="${value}" ${value===selectedMonth?'selected':''}>${date.toLocaleString('en-IN',{month:'long',year:'numeric'})}</option>`;
  }).join('');
}
function renderDashboard(){
  const today=new Date().getDate();
  const present=workers.filter(worker=>getStatus(worker.id,today)==='present').length;
  const payroll=workers.reduce((total,worker)=>total+workerPayroll(worker.id).pay,0);
  $('stats').innerHTML=`
    <article class="stat"><label>Total workers</label><strong>${workers.length}</strong><small>Registered workforce</small></article>
    <article class="stat"><label>Present today</label><strong>${present}</strong><small>${workers.length?Math.round(present/workers.length*100):0}% attendance</small></article>
    <article class="stat"><label>Active projects</label><strong>${projects.length}</strong><small>Across active sites</small></article>
    <article class="stat"><label>Monthly payroll</label><strong>${money(payroll)}</strong><small>Calculated automatically</small></article>`;
  $('chart').innerHTML=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map((label,index)=>`<div class="bar-set"><div class="bar ${index===5?'main':''}" style="height:${47+(index*11)%43}%"></div><small>${label}</small></div>`).join('');
  $('projectList').innerHTML=projects.slice(0,3).map(project=>{
    const assigned=workers.filter(worker=>worker.project===project.name).length;
    return `<div class="project-row"><span class="project-icon">⌂</span><div><b>${project.name}</b><small>${assigned} workers · ${project.location}</small><div class="progress"><span style="width:${project.progress}%;background:${project.color}"></span></div></div><b>${project.progress}%</b></div>`;
  }).join('')||'<p class="empty">No active projects.</p>';
  $('recentWorkers').innerHTML=workers.slice(-4).reverse().map(worker=>`<tr><td><span class="worker"><i class="avatar">${initials(worker.name)}</i>${worker.name}</span></td><td>${worker.project}</td><td>${money(worker.wage)}</td><td><span class="badge">Active</span></td></tr>`).join('')||'<tr><td colspan="4" class="empty">No workers yet.</td></tr>';
}
function renderWorkers(){
  const search=$('workerSearch').value.toLowerCase();
  const list=workers.filter(worker=>(worker.name+worker.project+worker.phone).toLowerCase().includes(search));
  $('workerTable').innerHTML=list.map(worker=>`<tr><td><span class="worker"><i class="avatar">${initials(worker.name)}</i>${worker.name}</span></td><td>${worker.phone}</td><td>${worker.project}</td><td>${new Date(worker.joined).toLocaleDateString('en-IN',{day:'2-digit',month:'short',year:'numeric'})}</td><td>${money(worker.wage)}</td><td>${worker.leaves}</td><td><button class="icon-btn" onclick="editWorker(${worker.id})">✎</button> <button class="icon-btn danger" onclick="removeWorker(${worker.id})">⌫</button></td></tr>`).join('');
  $('workerEmpty').classList.toggle('hidden',list.length>0);
}
function renderAttendance(){
  const days=daysInMonth();
  $('attendanceHead').innerHTML=`<tr><th>Worker</th>${Array.from({length:days},(_,index)=>`<th>${index+1}<br>${new Date(dateFor(index+1)).toLocaleDateString('en',{weekday:'narrow'})}</th>`).join('')}</tr>`;
  $('attendanceBody').innerHTML=workers.map(worker=>`<tr><td><b>${worker.name}</b><br><small>${worker.project}</small></td>${Array.from({length:days},(_,index)=>{
    const day=index+1,status=getStatus(worker.id,day),symbol=status==='present'?'✓':status==='leave'?'L':'—';
    return `<td><button class="attendance-btn ${status}" data-worker="${worker.id}" data-day="${day}">${symbol}</button></td>`;
  }).join('')}</tr>`).join('');
}
function renderWages(){
  let totalPay=0,totalDays=0;
  $('wageTable').innerHTML=workers.map(worker=>{
    const summary=workerPayroll(worker.id); totalPay+=summary.pay; totalDays+=summary.present;
    return `<tr><td><span class="worker"><i class="avatar">${initials(worker.name)}</i>${worker.name}</span></td><td>${worker.project}</td><td><span class="badge">${summary.present} days</span></td><td>${summary.leave} days</td><td>${money(worker.wage)}</td><td><b>${money(summary.pay)}</b></td></tr>`;
  }).join('')||'<tr><td colspan="6" class="empty">No workers yet.</td></tr>';
  $('totalPayroll').textContent=money(totalPay);
  $('payrollWorkers').textContent=workers.length;
  $('payrollDays').textContent=totalDays;
  $('avgAttendance').textContent=workers.length?`${Math.round(totalDays/(workers.length*daysInMonth())*100)}%`:'0%';
}
function renderProjects(){
  $('projectsGrid').innerHTML=projects.map(project=>{
    const assigned=workers.filter(worker=>worker.project===project.name).length;
    return `<article class="card project-card"><div class="project-card-head"><span class="eyebrow">Active project</span><button class="icon-btn danger" title="Remove project" onclick="removeProject(${project.id})">⌫</button></div><h3>${project.name}</h3><p>${project.location}</p><div class="progress"><span style="width:${project.progress}%;background:${project.color}"></span></div><footer><b>${assigned} workers</b><b>${project.progress}% done</b></footer></article>`;
  }).join('')||'<p class="empty">No projects yet. Add your first project.</p>';
}
function renderAll(){renderMonths();renderDashboard();renderWorkers();renderAttendance();renderWages();renderProjects();}

function showView(view){
  document.querySelectorAll('.view').forEach(section=>section.classList.toggle('active',section.id===view));
  document.querySelectorAll('.nav-item').forEach(button=>button.classList.toggle('active',button.dataset.view===view));
  const titles={dashboard:['Good morning, '+currentUser.name.split(' ')[0],'Here is what is happening across your sites today.'],workers:['Worker directory','Manage worker profiles and employment records.'],attendance:['Attendance tracker','Daily attendance drives monthly wage calculations.'],wages:['Wages & payroll','Review salary based on approved attendance.'],projects:['Project portfolio','Add, monitor and remove construction sites.']};
  $('pageTitle').textContent=titles[view][0];
  $('pageSubtitle').textContent=titles[view][1];
  $('topAdd').classList.toggle('hidden',!['dashboard','workers'].includes(view));
  renderAll();
}
function openModal(title,content,onSave){
  $('modalRoot').innerHTML=`<div class="modal-bg"><form id="modalForm" class="modal"><header><h2>${title}</h2><button id="modalClose" class="close" type="button">×</button></header>${content}<button class="primary" type="submit">Save details</button></form></div>`;
  $('modalClose').onclick=()=>$('modalRoot').innerHTML='';
  $('modalForm').onsubmit=event=>{event.preventDefault();onSave(new FormData(event.target));$('modalRoot').innerHTML='';};
}
function workerForm(worker={}){
  const options=`<option value="Unassigned" ${worker.project==='Unassigned'?'selected':''}>Unassigned</option>`+projects.map(project=>`<option ${worker.project===project.name?'selected':''}>${project.name}</option>`).join('');
  return `<div class="form-grid"><div class="field"><label>Full name</label><input name="name" value="${worker.name||''}" required></div><div class="field"><label>Phone number</label><input name="phone" value="${worker.phone||''}" required></div><div class="field"><label>Project</label><select name="project">${options}</select></div><div class="field"><label>Daily wage (₹)</label><input name="wage" type="number" min="0" value="${worker.wage||''}" required></div><div class="field"><label>Joining date</label><input name="joined" type="date" value="${worker.joined||new Date().toISOString().slice(0,10)}" required></div><div class="field"><label>Leave days used</label><input name="leaves" type="number" min="0" value="${worker.leaves||0}" required></div></div>`;
}
function addWorker(){
  openModal('Add worker profile',workerForm(),form=>{workers.push({id:Date.now(),name:form.get('name'),phone:form.get('phone'),project:form.get('project'),wage:+form.get('wage'),joined:form.get('joined'),leaves:+form.get('leaves')});save();renderAll();toast('Worker profile added');});
}
window.editWorker=id=>{
  const worker=workers.find(item=>item.id===id);
  openModal('Edit worker profile',workerForm(worker),form=>{Object.assign(worker,{name:form.get('name'),phone:form.get('phone'),project:form.get('project'),wage:+form.get('wage'),joined:form.get('joined'),leaves:+form.get('leaves')});save();renderAll();toast('Worker profile updated');});
};
window.removeWorker=id=>{
  const worker=workers.find(item=>item.id===id);
  if(confirm(`Remove ${worker.name} from the workforce?`)){workers=workers.filter(item=>item.id!==id);save();renderAll();toast('Worker removed');}
};
function addProject(){
  openModal('Add construction project',`<div class="form-grid"><div class="field"><label>Project name</label><input name="name" required></div><div class="field"><label>Location</label><input name="location" required></div><div class="field"><label>Progress (%)</label><input name="progress" type="number" min="0" max="100" value="0" required></div></div>`,form=>{projects.push({id:Date.now(),name:form.get('name'),location:form.get('location'),progress:+form.get('progress'),color:'#207f5c'});save();renderAll();toast('Project added');});
}
window.removeProject=id=>{
  const project=projects.find(item=>item.id===id);
  if(confirm(`Remove ${project.name}? Assigned workers will become unassigned.`)){workers.forEach(worker=>{if(worker.project===project.name)worker.project='Unassigned';});projects=projects.filter(item=>item.id!==id);save();renderAll();toast('Project removed and workers unassigned');}
};

function setAuthMode(registering){
  isRegistering=registering;
  $('authEyebrow').textContent=registering?'Create your account':'Welcome back';
  $('authTitle').textContent=registering?'Create a SiteForge account':'Sign in to SiteForge';
  $('authDescription').textContent=registering?'Register with your email and password to manage your workforce.':'Manage your construction workforce in one place.';
  $('nameField').classList.toggle('hidden',!registering);
  $('roleField').classList.toggle('hidden',!registering);
  $('authSubmit').textContent=registering?'Create account →':'Sign in to dashboard →';
  $('authSwitchText').textContent=registering?'Already have an account?':'New to SiteForge?';
  $('authSwitch').textContent=registering?'Sign in':'Create an account';
  $('email').value='';
  $('password').value='';
  $('fullName').value='';$('loginError').textContent='';
}
function startSession(account){
  currentUser=account;
  $('userName').textContent=account.name;$('userRole').textContent=account.role;$('userAvatar').textContent=initials(account.name);
  $('loginScreen').classList.add('hidden');$('appScreen').classList.remove('hidden');showView('dashboard');
}

$('loginForm').onsubmit=event=>{
  event.preventDefault();
  const email=$('email').value.trim().toLowerCase(),password=$('password').value;
  if(isRegistering){
    const name=$('fullName').value.trim();
    if(!name){$('loginError').textContent='Enter your full name.';return;}
    if(accounts[email]){$('loginError').textContent='An account already exists with this email.';return;}
    accounts[email]={password,name,role:$('accountRole').value};save();startSession(accounts[email]);toast('Account created successfully');return;
  }
  const account=accounts[email];
  if(!account||account.password!==password){$('loginError').textContent='Incorrect email or password.';return;}
  startSession(account);
};
document.querySelectorAll('.nav-item').forEach(button=>button.onclick=()=>showView(button.dataset.view));
document.querySelectorAll('[data-go]').forEach(button=>button.onclick=()=>showView(button.dataset.go));
$('authSwitch').onclick=()=>setAuthMode(!isRegistering);
$('workerSearch').oninput=renderWorkers;
$('topAdd').onclick=addWorker;$('addWorker').onclick=addWorker;$('addProject').onclick=addProject;
$('monthSelect').onchange=event=>{selectedMonth=event.target.value;renderAll();};
$('attendanceBody').onclick=event=>{
  const button=event.target.closest('.attendance-btn');if(!button)return;
  const current=getStatus(+button.dataset.worker,+button.dataset.day);
  attendance[attendanceKey(+button.dataset.worker,+button.dataset.day)]={present:'leave',leave:'absent',absent:'present'}[current];
  renderAttendance();renderWages();
};
$('saveAttendance').onclick=()=>{save();renderDashboard();toast('Attendance saved and payroll updated');};
$('exportPayroll').onclick=()=>{
  const rows=[['Worker','Project','Present days','Leave days','Daily wage','Payable wage'],...workers.map(worker=>{const summary=workerPayroll(worker.id);return [worker.name,worker.project,summary.present,summary.leave,worker.wage,summary.pay];})];
  const link=document.createElement('a');link.href=URL.createObjectURL(new Blob([rows.map(row=>row.join(',')).join('\n')],{type:'text/csv'}));link.download=`siteforge-payroll-${selectedMonth}.csv`;link.click();URL.revokeObjectURL(link.href);toast('Payroll CSV downloaded');
};
$('logout').onclick=()=>{currentUser=null;$('appScreen').classList.add('hidden');$('loginScreen').classList.remove('hidden');setAuthMode(false);};
