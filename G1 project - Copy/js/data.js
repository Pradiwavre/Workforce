// G1 INTERNS WORKFORCE MANAGEMENT PLATFORM - CENTRAL MYSQL DATABASE LINK & APEX DATA API

class ApexDataStore {
  constructor() {
    this.storageKey = 'g1_workforce_data';
    this.apiBase = 'api/';
    this.cachedData = this.loadDataFromStorage();
    this.initSync();
  }

  getDefaultSeedData() {
    return {
      settings: {
        companyName: 'G1 INTERNS',
        currency: 'INR ₹',
        currencySymbol: '₹',
        theme: 'dark',
        clockFormat: '24',
        userProfile: {
          id: 'USR-001',
          fullName: 'Pradip Wavre',
          email: 'pradipwavre2008@gamil.com',
          phone: '+91 98765 43210',
          role: 'System Administrator',
          department: 'Executive Operations',
          companyName: 'G1 INTERNS',
          profilePhoto: null
        }
      },
      registeredAccounts: [
        {
          fullName: 'Pradip Wavre',
          email: 'pradipwavre2008@gamil.com',
          password: 'ZCOER@6969',
          role: 'System Administrator'
        },
        {
          fullName: 'Pradip Wavre',
          email: 'pradipwavre2008@gmail.com',
          password: 'ZCOER@6969',
          role: 'System Administrator'
        }
      ],
      employees: [],
      projects: [],
      attendanceLogs: [],
      systemLogs: [
        {
          id: 'LOG-101',
          timestamp: new Date().toISOString(),
          date: new Date().toISOString().split('T')[0],
          time: new Date().toTimeString().split(' ')[0],
          category: 'System',
          action: 'Database Initialized',
          description: 'G1 Interns Workforce Management platform linked to MySQL Database g1_workforce_db.',
          user: 'Pradip Wavre'
        }
      ]
    };
  }

  loadDataFromStorage() {
    try {
      const raw = localStorage.getItem(this.storageKey);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object' && Array.isArray(parsed.employees)) {
          return parsed;
        }
      }
    } catch (e) {
      console.warn('Failed to load local storage cache:', e);
    }
    const seedData = this.getDefaultSeedData();
    this.saveToStorage(seedData);
    return seedData;
  }

  saveToStorage(data) {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(data));
    } catch (e) {
      console.error('Error saving data to localStorage cache:', e);
    }
  }

  async initSync() {
    await this.syncWithServer();
  }

  async syncWithServer() {
    try {
      const resp = await fetch(this.apiBase + 'data.php');
      if (resp.ok) {
        const json = await resp.json();
        if (json && json.success) {
          this.cachedData = {
            settings: json.settings || this.cachedData.settings,
            registeredAccounts: json.registeredAccounts || this.cachedData.registeredAccounts,
            employees: json.employees || [],
            projects: json.projects || [],
            attendanceLogs: json.attendanceLogs || [],
            systemLogs: json.systemLogs || []
          };
          this.saveToStorage(this.cachedData);
          window.dispatchEvent(new CustomEvent('apexDataChanged'));
          return this.cachedData;
        }
      }
    } catch (e) {
      console.warn('Backend MySQL sync failed, fallback to local storage:', e);
    }
    this.cachedData = this.loadDataFromStorage();
    window.dispatchEvent(new CustomEvent('apexDataChanged'));
    return this.cachedData;
  }

  syncWithServerSync() {
    this.syncWithServer();
  }

  get() {
    return this.cachedData;
  }

  save(data) {
    this.cachedData = data;
    this.saveToStorage(data);

    // Sync settings to MySQL backend
    if (data.settings) {
      fetch(this.apiBase + 'settings.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data.settings)
      }).catch(err => console.warn('Sync settings error:', err));
    }

    window.dispatchEvent(new CustomEvent('apexDataChanged'));
  }

  getCurrencySymbol() {
    const curr = this.cachedData?.settings?.currency || 'INR ₹';
    if (curr.includes('$')) return '$';
    if (curr.includes('€')) return '€';
    if (curr.includes('£')) return '£';
    if (curr.includes('AED')) return 'AED ';
    return '₹';
  }

  // ==========================================================================
  // AUTHENTICATION & USER REGISTRATION & LOGOUT
  // ==========================================================================
  authenticate(email, password) {
    const cleanEmail = String(email || '').trim().toLowerCase();
    const cleanPwd = String(password || '').trim();

    if (!cleanEmail || !cleanPwd) {
      return { success: false, message: 'Please enter both email address and password.' };
    }

    // Default system credentials fallback
    const defaultAccounts = [
      {
        fullName: 'Pradip Wavre',
        email: 'pradipwavre2008@gamil.com',
        password: 'ZCOER@6969',
        role: 'System Administrator'
      },
      {
        fullName: 'Pradip Wavre',
        email: 'pradipwavre2008@gmail.com',
        password: 'ZCOER@6969',
        role: 'System Administrator'
      },
      {
        fullName: 'Administrator',
        email: 'admin@g1interns.com',
        password: 'adminpassword',
        role: 'System Administrator'
      }
    ];

    const registered = this.cachedData.registeredAccounts || [];
    const allAccounts = [...defaultAccounts, ...registered];
    const matched = allAccounts.find(a => String(a.email || '').trim().toLowerCase() === cleanEmail);

    if (!matched) {
      return { success: false, message: 'Invalid credentials. User email not registered.' };
    }

    if (String(matched.password || '').trim() !== cleanPwd) {
      return { success: false, message: 'Invalid credentials. Incorrect password.' };
    }

    // Update active profile
    if (!this.cachedData.settings) this.cachedData.settings = {};
    if (!this.cachedData.settings.userProfile) this.cachedData.settings.userProfile = {};
    this.cachedData.settings.userProfile.fullName = matched.fullName;
    this.cachedData.settings.userProfile.email = matched.email;
    this.cachedData.settings.userProfile.role = matched.role || 'Executive';
    this.save(this.cachedData);

    // Asynchronously verify auth with backend MySQL API
    fetch(this.apiBase + 'auth.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'login', email: cleanEmail, password: cleanPwd })
    }).catch(err => console.warn('Auth backend sync warning:', err));

    return { success: true, user: matched };
  }

  registerAccount(accountData) {
    if (!this.cachedData.registeredAccounts) {
      this.cachedData.registeredAccounts = [];
    }

    const exists = this.cachedData.registeredAccounts.some(
      a => a.email.toLowerCase() === accountData.email.toLowerCase()
    );

    if (exists) {
      return { success: false, message: 'An account with this email address already exists.' };
    }

    const newAcc = {
      fullName: accountData.fullName,
      email: accountData.email,
      password: accountData.password,
      companyName: accountData.companyName || 'G1 INTERNS',
      role: 'Administrator'
    };

    this.cachedData.registeredAccounts.push(newAcc);
    this.cachedData.settings.companyName = accountData.companyName || this.cachedData.settings.companyName;
    this.cachedData.settings.userProfile.fullName = accountData.fullName;
    this.cachedData.settings.userProfile.email = accountData.email;

    this.save(this.cachedData);

    // Sync registration with MySQL backend
    fetch(this.apiBase + 'auth.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'register', ...accountData })
    }).then(res => res.json()).then(res => {
      if (res.success) this.syncWithServer();
    }).catch(err => console.warn('Registration API error:', err));

    return { success: true, message: 'Account registered successfully.' };
  }

  logout() {
    this.addSystemLog('Authentication', 'Logout', 'User signed out of session.');
    window.location.replace('login.html');
  }

  // ==========================================================================
  // EMPLOYEE OPERATIONS
  // ==========================================================================
  async addEmployee(emp) {
    if (!emp.id) {
      const nextNum = (this.cachedData.employees.length + 1).toString().padStart(3, '0');
      emp.id = 'EMP-' + nextNum;
    }

    if (!emp.avatarBg) {
      const colors = ['#06b6d4', '#3b82f6', '#10b981', '#8b5cf6', '#ec4899', '#f59e0b'];
      emp.avatarBg = colors[Math.floor(Math.random() * colors.length)];
    }

    this.cachedData.employees.push(emp);
    this.addSystemLog('Employees', 'Add Employee', `Added new employee "${emp.name}" (${emp.id}).`);
    this.saveToStorage(this.cachedData);

    try {
      const res = await fetch(this.apiBase + 'employees.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(emp)
      });
      const data = await res.json();
      if (data.success) {
        await this.syncWithServer();
        return { success: true, employee: emp, id: data.id || emp.id };
      }
    } catch (e) {
      console.warn('Employee add sync error:', e);
    }

    window.dispatchEvent(new CustomEvent('apexDataChanged'));
    return { success: true, employee: emp, id: emp.id };
  }

  async updateEmployee(empId, updates) {
    const idx = this.cachedData.employees.findIndex(e => e.id === empId);
    if (idx === -1) {
      throw new Error(`Employee with ID ${empId} not found.`);
    }

    this.cachedData.employees[idx] = { ...this.cachedData.employees[idx], ...updates };
    this.addSystemLog('Employees', 'Update Employee', `Updated details for employee "${this.cachedData.employees[idx].name}" (${empId}).`);
    this.saveToStorage(this.cachedData);

    try {
      const payload = { ...this.cachedData.employees[idx], action: 'update', is_update: true };
      const res = await fetch(this.apiBase + 'employees.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (data.success) {
        await this.syncWithServer();
      }
    } catch (e) {
      console.warn('Employee update sync error:', e);
    }

    window.dispatchEvent(new CustomEvent('apexDataChanged'));
    return { success: true, employee: this.cachedData.employees[idx] };
  }

  async deleteEmployee(empId) {
    const emp = this.cachedData.employees.find(e => e.id === empId);
    const empName = emp ? emp.name : empId;

    this.cachedData.employees = this.cachedData.employees.filter(e => e.id !== empId);
    this.addSystemLog('Employees', 'Delete Employee', `Removed employee "${empName}" (${empId}) from roster.`);
    this.saveToStorage(this.cachedData);

    try {
      await fetch(this.apiBase + 'employees.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'delete', id: empId })
      });
      await this.syncWithServer();
    } catch (e) {
      console.warn('Employee delete sync error:', e);
    }

    window.dispatchEvent(new CustomEvent('apexDataChanged'));
    return { success: true };
  }

  // ==========================================================================
  // PROJECT OPERATIONS
  // ==========================================================================
  async addProject(project) {
    if (!project.id) {
      const nextNum = (this.cachedData.projects.length + 101).toString();
      project.id = 'PRJ-' + nextNum;
    }

    if (project.budget) project.budget = parseFloat(project.budget);
    if (project.spent) project.spent = parseFloat(project.spent);
    if (project.progress) project.progress = parseInt(project.progress, 10);

    this.cachedData.projects.push(project);
    this.addSystemLog('Projects', 'Add Project', `Created new project "${project.name}" (${project.id}).`);
    this.saveToStorage(this.cachedData);

    try {
      const res = await fetch(this.apiBase + 'projects.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(project)
      });
      const data = await res.json();
      if (data.success) {
        await this.syncWithServer();
        return { success: true, project };
      }
    } catch (e) {
      console.warn('Project add sync error:', e);
    }

    window.dispatchEvent(new CustomEvent('apexDataChanged'));
    return { success: true, project };
  }

  async updateProject(prjId, updates) {
    const idx = this.cachedData.projects.findIndex(p => p.id === prjId);
    if (idx === -1) {
      throw new Error(`Project with ID ${prjId} not found.`);
    }

    this.cachedData.projects[idx] = { ...this.cachedData.projects[idx], ...updates };
    this.addSystemLog('Projects', 'Update Project', `Updated project "${this.cachedData.projects[idx].name}" (${prjId}).`);
    this.saveToStorage(this.cachedData);

    try {
      const payload = { ...this.cachedData.projects[idx], action: 'update', is_update: true };
      await fetch(this.apiBase + 'projects.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      await this.syncWithServer();
    } catch (e) {
      console.warn('Project update sync error:', e);
    }

    window.dispatchEvent(new CustomEvent('apexDataChanged'));
    return { success: true, project: this.cachedData.projects[idx] };
  }

  async deleteProject(prjId) {
    const prj = this.cachedData.projects.find(p => p.id === prjId);
    const prjName = prj ? prj.name : prjId;

    this.cachedData.projects = this.cachedData.projects.filter(p => p.id !== prjId);
    this.addSystemLog('Projects', 'Delete Project', `Deleted project "${prjName}" (${prjId}).`);
    this.saveToStorage(this.cachedData);

    try {
      await fetch(this.apiBase + 'projects.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'delete', id: prjId })
      });
      await this.syncWithServer();
    } catch (e) {
      console.warn('Project delete sync error:', e);
    }

    window.dispatchEvent(new CustomEvent('apexDataChanged'));
    return { success: true };
  }

  // ==========================================================================
  // ATTENDANCE OPERATIONS
  // ==========================================================================
  async logAttendance(attLog) {
    if (!this.cachedData.attendanceLogs) this.cachedData.attendanceLogs = [];

    attLog.id = attLog.id || 'ATT-' + Date.now();
    attLog.date = attLog.date || new Date().toISOString().split('T')[0];

    const idx = this.cachedData.attendanceLogs.findIndex(l => l.id === attLog.id);
    if (idx !== -1) {
      this.cachedData.attendanceLogs[idx] = { ...this.cachedData.attendanceLogs[idx], ...attLog };
    } else {
      this.cachedData.attendanceLogs.unshift(attLog);
    }

    this.addSystemLog('Attendance', 'Clock Punch', `Attendance logged for "${attLog.empName || attLog.empId}" (${attLog.status || 'Punched'}).`);
    this.saveToStorage(this.cachedData);

    try {
      await fetch(this.apiBase + 'attendance.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(attLog)
      });
      await this.syncWithServer();
    } catch (e) {
      console.warn('Attendance log sync error:', e);
    }

    window.dispatchEvent(new CustomEvent('apexDataChanged'));
    return { success: true, log: attLog };
  }

  async updateAttendanceLog(logId, updates) {
    return this.logAttendance({ id: logId, ...updates });
  }

  async deleteAttendanceLog(logId) {
    this.cachedData.attendanceLogs = (this.cachedData.attendanceLogs || []).filter(l => l.id !== logId);
    this.addSystemLog('Attendance', 'Delete Log', `Deleted attendance entry ${logId}.`);
    this.saveToStorage(this.cachedData);

    try {
      await fetch(this.apiBase + 'attendance.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'delete', id: logId })
      });
      await this.syncWithServer();
    } catch (e) {
      console.warn('Attendance delete sync error:', e);
    }

    window.dispatchEvent(new CustomEvent('apexDataChanged'));
    return { success: true };
  }

  // ==========================================================================
  // SYSTEM LOGGING & RESET UTILS
  // ==========================================================================
  addSystemLog(category, action, description) {
    const userProfile = this.cachedData.settings?.userProfile || {};
    const logEntry = {
      id: 'LOG-' + Date.now(),
      timestamp: new Date().toISOString(),
      date: new Date().toISOString().split('T')[0],
      time: new Date().toTimeString().split(' ')[0],
      category,
      action,
      description,
      user: userProfile.fullName || 'Pradip Wavre'
    };

    if (!this.cachedData.systemLogs) this.cachedData.systemLogs = [];
    this.cachedData.systemLogs.unshift(logEntry);

    if (this.cachedData.systemLogs.length > 200) {
      this.cachedData.systemLogs = this.cachedData.systemLogs.slice(0, 200);
    }

    // Post system log to MySQL backend
    fetch(this.apiBase + 'history.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        id: logEntry.id,
        category: logEntry.category,
        actionName: logEntry.action,
        description: logEntry.description,
        user: logEntry.user
      })
    }).catch(err => console.warn('History API error:', err));
  }

  clearSystemLogs() {
    this.cachedData.systemLogs = [];
    this.saveToStorage(this.cachedData);

    fetch(this.apiBase + 'history.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'clear' })
    }).catch(err => console.warn('Clear logs API error:', err));

    window.dispatchEvent(new CustomEvent('apexDataChanged'));
  }

  resetToDefaultData() {
    const seed = this.getDefaultSeedData();
    this.save(seed);
    fetch(this.apiBase + 'setup_db.php').then(() => this.syncWithServer()).catch(err => console.warn('Reset DB error:', err));
    return seed;
  }
}

window.apexStore = new ApexDataStore();
