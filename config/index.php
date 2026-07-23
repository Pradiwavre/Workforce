<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>SiteForge Workforce Manager (PHP & MySQL)</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <section id="loginScreen" class="login-shell">
    <div class="login-panel">
      <aside class="login-art"><div class="brand"><i>⌂</i> SiteForge</div><div><h1>Every worker. Every shift. Under control.</h1><p>Manage construction teams, attendance, projects and wages in one place.</p></div><small>● WORKFORCE OPERATIONS PLATFORM (XAMPP Hosted)</small></aside>
      <div class="auth-card"><span id="authEyebrow" class="eyebrow">Welcome back</span><h1 id="authTitle">Sign in to SiteForge</h1><p id="authDescription">Manage your construction workforce in one place.</p>
        <form id="loginForm">
          <div id="nameField" class="field hidden"><label>Full name</label><input id="fullName" placeholder="Your full name"></div>
          <div class="field"><label>Email address</label><input id="email" type="email" required placeholder="manager@siteforge.com"></div>
          <div class="field"><label>Password</label><input id="password" type="password" minlength="6" required placeholder="manager123"></div>
          <div id="roleField" class="field hidden"><label>Account role</label><select id="accountRole"><option>Construction Manager</option><option>Contractor</option></select></div>
          <button id="authSubmit" class="primary full">Sign in to dashboard →</button><p id="loginError" class="error"></p>
        </form>
        <p class="auth-switch"><span id="authSwitchText">New to SiteForge?</span> <button id="authSwitch" type="button">Create an account</button></p>
      </div>
    </div>
  </section>

  <main id="appScreen" class="app hidden">
    <aside class="sidebar"><div class="brand"><i>⌂</i> SiteForge</div><nav>
      <button class="nav-item active" data-view="dashboard">▦ <span>Overview</span></button><button class="nav-item" data-view="workers">♙ <span>Workers</span></button><button class="nav-item" data-view="attendance">▣ <span>Attendance</span></button><button class="nav-item" data-view="wages">₹ <span>Wages & Payroll</span></button><button class="nav-item" data-view="projects">⌂ <span>Projects</span></button>
    </nav><div class="sidebar-user"><i id="userAvatar" class="avatar">AM</i><div><b id="userName">Aarav Mehta</b><small id="userRole">Construction Manager</small></div><button id="logout">← Sign out</button></div></aside>
    <section class="content"><header class="topbar"><div><h1 id="pageTitle">Good morning</h1><p id="pageSubtitle">Here is what is happening across your sites today.</p></div><div class="top-actions"><select id="monthSelect"></select><button id="topAdd" class="primary">+ Add worker</button></div></header>
      <section id="dashboard" class="view active"><div id="stats" class="stat-grid"></div><div class="two-col"><article class="card"><div class="card-head"><div><h2>Workforce attendance</h2><p>Present workers across the last 7 days</p></div><button class="text-btn" data-go="attendance">View attendance</button></div><div id="chart" class="chart"></div></article><article class="card"><div class="card-head"><div><h2>Active projects</h2><p>Live construction sites</p></div><button class="text-btn" data-go="projects">View all</button></div><div id="projectList" class="project-list"></div></article></div><article class="card table-wrap"><div class="card-head"><div><h2>Recent workers</h2><p>Latest workforce additions</p></div></div><table><thead><tr><th>Worker</th><th>Project</th><th>Daily wage</th><th>Status</th></tr></thead><tbody id="recentWorkers"></tbody></table></article></section>
      <section id="workers" class="view"><div class="toolbar"><input id="workerSearch" class="search" placeholder="Search worker or project"><button id="addWorker" class="primary">+ Add worker</button></div><article class="card table-wrap"><table><thead><tr><th>Worker</th><th>Phone</th><th>Project</th><th>Joined</th><th>Daily wage</th><th>Leaves</th><th>Actions</th></tr></thead><tbody id="workerTable"></tbody></table><p id="workerEmpty" class="empty hidden">No workers found.</p></article></section>
      <section id="attendance" class="view"><div class="toolbar"><div><h2>Monthly attendance sheet</h2><p>Click a day: present → leave → absent.</p></div><div><span class="legend"><i class="present"></i>Present <i class="leave"></i>Leave <i class="absent"></i>Absent</span><button id="saveAttendance" class="primary">Save changes</button></div></div><article class="card attendance-wrap"><table><thead id="attendanceHead"></thead><tbody id="attendanceBody"></tbody></table></article></section>
      <section id="wages" class="view"><div class="toolbar"><div><h2>Monthly wage calculation</h2><p>Salary is calculated automatically from attendance.</p></div><button id="exportPayroll" class="primary">Export payroll CSV</button></div><div class="two-col"><article class="card table-wrap"><table><thead><tr><th>Worker</th><th>Project</th><th>Present</th><th>Leave</th><th>Daily wage</th><th>Payable wage</th></tr></thead><tbody id="wageTable"></tbody></table></article><article class="card summary"><span class="eyebrow">Payroll summary</span><strong id="totalPayroll">₹0</strong><p>Total expected payout for selected month</p><div><span>Total workers</span><b id="payrollWorkers">0</b></div><div><span>Payable workdays</span><b id="payrollDays">0</b></div><div><span>Average attendance</span><b id="avgAttendance">0%</b></div></article></div></section>
      <section id="projects" class="view"><div class="toolbar"><div><h2>Construction projects</h2><p>Add projects and remove finished projects.</p></div><button id="addProject" class="primary">+ Add project</button></div><div id="projectsGrid" class="project-grid"></div></section>
    </section>
  </main>
  <div id="modalRoot"></div><div id="toast" class="toast hidden"></div>
  <script src="app.js"></script>
</body>
</html>
