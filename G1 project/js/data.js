// G1 INTERNS WORKFORCE MANAGEMENT PLATFORM - CENTRAL LOCALSTORAGE DATA STORE & APEX DATA API

class ApexDataStore {
  constructor() {
    this.storageKey = 'g1_workforce_data';
    this.cachedData = this.loadDataFromStorage();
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
          id: 'EMP-001',
          fullName: 'Pradip Wavre',
          email: 'pradipwavre2008@gamil.com',
          phone: '+91 98765 43210',
          role: 'System Administrator',
          department: 'Executive Operations',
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
          action: 'Fresh WebApp Initialized',
          description: 'G1 Interns Workforce Management platform ready with credentials for Pradip Wavre.',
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
      console.warn('Failed to load data from localStorage, resetting to fresh seed data:', e);
    }
    const seedData = this.getDefaultSeedData();
    this.saveToStorage(seedData);
    return seedData;
  }

  saveToStorage(data) {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(data));
    } catch (e) {
      console.error('Error saving data to localStorage:', e);
    }
  }

  syncWithServerSync() {
    this.cachedData = this.loadDataFromStorage();
  }

  async syncWithServer() {
    this.cachedData = this.loadDataFromStorage();
    window.dispatchEvent(new CustomEvent('apexDataChanged'));
    return this.cachedData;
  }

  get() {
    return this.cachedData;
  }

  save(data) {
    this.cachedData = data;
    this.saveToStorage(data);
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

    // Default valid system credentials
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

    // Search for matching email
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

    this.cachedData.registeredAccounts.push({
      fullName: accountData.fullName,
      email: accountData.email,
      password: accountData.password,
      companyName: accountData.companyName || 'G1 INTERNS',
      role: 'Administrator'
    });

    this.cachedData.settings.companyName = accountData.companyName || this.cachedData.settings.companyName;
    this.cachedData.settings.userProfile.fullName = accountData.fullName;
    this.cachedData.settings.userProfile.email = accountData.email;

    this.save(this.cachedData);
    return { success: true, message: 'Account registered successfully.' };
  }

  logout() {
    this.addSystemLog('Authentication', 'Logout', 'User signed out of session.');
    window.location.replace('login.html');
  }

  // ==========================================================================
  // EMPLOYEE PURE CLIENT-SIDE OPERATIONS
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
    this.save(this.cachedData);

    return { success: true, employee: emp, id: emp.id };
  }

  async updateEmployee(empId, updates) {
    const idx = this.cachedData.employees.findIndex(e => e.id === empId);
    if (idx === -1) {
      throw new Error(`Employee with ID ${empId} not found.`);
    }

    this.cachedData.employees[idx] = { ...this.cachedData.employees[idx], ...updates };
    this.addSystemLog('Employees', 'Update Employee', `Updated details for employee "${this.cachedData.employees[idx].name}" (${empId}).`);
    this.save(this.cachedData);

    return { success: true, employee: this.cachedData.employees[idx] };
  }

  async deleteEmployee(empId) {
    const emp = this.cachedData.employees.find(e => e.id === empId);
    const empName = emp ? emp.name : empId;

    this.cachedData.employees = this.cachedData.employees.filter(e => e.id !== empId);
    this.addSystemLog('Employees', 'Delete Employee', `Removed employee "${empName}" (${empId}) from roster.`);
    this.save(this.cachedData);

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
    this.save(this.cachedData);

    return { success: true, project };
  }

  async updateProject(prjId, updates) {
    const idx = this.cachedData.projects.findIndex(p => p.id === prjId);
    if (idx === -1) {
      throw new Error(`Project with ID ${prjId} not found.`);
    }

    this.cachedData.projects[idx] = { ...this.cachedData.projects[idx], ...updates };
    this.addSystemLog('Projects', 'Update Project', `Updated project "${this.cachedData.projects[idx].name}" (${prjId}).`);
    this.save(this.cachedData);

    return { success: true, project: this.cachedData.projects[idx] };
  }

  async deleteProject(prjId) {
    const prj = this.cachedData.projects.find(p => p.id === prjId);
    const prjName = prj ? prj.name : prjId;

    this.cachedData.projects = this.cachedData.projects.filter(p => p.id !== prjId);
    this.addSystemLog('Projects', 'Delete Project', `Deleted project "${prjName}" (${prjId}).`);
    this.save(this.cachedData);

    return { success: true };
  }

  // ==========================================================================
  // ATTENDANCE OPERATIONS
  // ==========================================================================
  async logAttendance(attLog) {
    if (!this.cachedData.attendanceLogs) this.cachedData.attendanceLogs = [];

    if (attLog.id) {
      const idx = this.cachedData.attendanceLogs.findIndex(l => l.id === attLog.id);
      if (idx !== -1) {
        this.cachedData.attendanceLogs[idx] = { ...this.cachedData.attendanceLogs[idx], ...attLog };
        this.addSystemLog('Attendance', 'Update Log', `Updated shift entry for "${attLog.empName || attLog.employeeName || attLog.empId}".`);
        this.save(this.cachedData);
        return { success: true, log: this.cachedData.attendanceLogs[idx] };
      }
    }

    attLog.id = attLog.id || 'ATT-' + Date.now();
    attLog.date = attLog.date || new Date().toISOString().split('T')[0];

    this.cachedData.attendanceLogs.unshift(attLog);
    this.addSystemLog('Attendance', 'Clock Punch', `Attendance logged for "${attLog.empName || attLog.employeeName || attLog.empId}" (${attLog.status}).`);
    this.save(this.cachedData);

    return { success: true, log: attLog };
  }

  async updateAttendanceLog(logId, updates) {
    if (!this.cachedData.attendanceLogs) this.cachedData.attendanceLogs = [];
    const idx = this.cachedData.attendanceLogs.findIndex(l => l.id === logId);

    if (idx === -1) {
      return this.logAttendance({ id: logId, ...updates });
    }

    this.cachedData.attendanceLogs[idx] = { ...this.cachedData.attendanceLogs[idx], ...updates };
    this.addSystemLog('Attendance', 'Update Log', `Updated shift entry for "${this.cachedData.attendanceLogs[idx].empName || logId}".`);
    this.save(this.cachedData);

    return { success: true, log: this.cachedData.attendanceLogs[idx] };
  }

  async deleteAttendanceLog(logId) {
    this.cachedData.attendanceLogs = (this.cachedData.attendanceLogs || []).filter(l => l.id !== logId);
    this.addSystemLog('Attendance', 'Delete Log', `Deleted attendance entry ${logId}.`);
    this.save(this.cachedData);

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
  }

  clearSystemLogs() {
    this.cachedData.systemLogs = [];
    this.save(this.cachedData);
  }

  resetToDefaultData() {
    const seed = this.getDefaultSeedData();
    this.save(seed);
    return seed;
  }
}

window.apexStore = new ApexDataStore();
