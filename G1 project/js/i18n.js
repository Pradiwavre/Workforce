// ApexWork Ultimate 100% Full-Site i18n & Multi-Language Engine

const TRANSLATIONS = {
  en: {
    goodMorning: 'Good Morning', goodAfternoon: 'Good Afternoon', goodEvening: 'Good Evening',
    navDashboard: 'Dashboard', navEmployees: 'Employees', navProjects: 'Projects', navAttendance: 'Attendance', navPayroll: 'Payroll', navAnalytics: 'Analytics', navSettings: 'Settings', navHistory: 'History', navProfile: 'Profile',
    workforceOverview: 'Workforce Overview', overviewSubtitle: 'Real-time metrics, worked hours, and employee attendance tracking',
    activeEmployees: 'Active Employees', activeRoster: 'Active Roster', totalWorkedHours: 'Total Worked Hours', attendanceLogged: 'Attendance Logged', estPayrollSpend: 'Est. Payroll Spend', onBudget: 'On Budget',
    workHoursChartTitle: 'Weekly Work Hours & Labor Capacity', deptDistribution: 'Department Distribution', interactiveTimePunch: 'Interactive Time Punch', clockInForShift: 'Clock In For Shift', clockOutNow: 'Clock Out Now', liveAttendanceFeed: 'Live Attendance Feed', viewAll: 'View All →',
    employeeDirectory: 'Employee Directory', empDirSubtitle: 'Manage workforce roster, hourly pay rates, skills, and staff profiles', addNewEmployee: 'Add New Employee', filterSearchPlaceholder: 'Filter by name or role...', allDepartments: 'All Departments', allStatuses: 'All Statuses', gridView: 'Grid View', tableView: 'Table View', department: 'Department', payRate: 'Pay Rate', performance: 'Performance', viewProfile: 'View Profile',
    projectsHeader: 'Projects & Construction Sites', projectsSubtitle: 'Monitor active civil engineering sites, workforce deployment, completion progress, and budgets', createProject: '+ Create New Project', noConstructionSites: 'No Construction Sites Yet', noSitesText: 'Start by creating your first construction site project.', editSite: '✏️ Edit Site', deleteSite: '🗑️ Delete',
    markAttendance: 'Mark Attendance', timeClockHeader: 'Time Clock & Attendance Logs', timeClockSubtitle: 'Track real-time punch ins, log worked hours, and manage staff timesheets', exportCsv: 'Export CSV Report', filterDateLabel: 'Filter by Date:', clearDate: 'Clear Date',
    payrollHeader: 'Payroll', payrollSubtitle: 'Manage employee salary payouts, hourly wage summaries, and itemized pay stubs', executePayroll: 'Execute Payroll Batch Run', totalGrossPayroll: 'TOTAL GROSS PAYROLL', totalNetPayout: 'TOTAL NET PAYOUT', staffInBatch: 'STAFF IN BATCH', salaryBreakdown: 'Employee Salary Breakdown',
    analyticsHeader: 'Workforce Analytics & Intelligence', analyticsSubtitle: 'Real-time dynamic analytics computed live from employee attendance and salary logs', printReport: 'Print Executive Report', payrollSpendBreakdown: 'Payroll Spend Breakdown', realtimeAttendanceOverview: 'Real-Time Attendance Overview', deptLaborBreakdown: 'Department Labor & Hours Breakdown',
    settingsHeader: 'System Settings & Permissions', settingsSubtitle: 'Configure organization rules, access roles, and workforce defaults', organizationPreferences: 'Organization Preferences', companyNameLabel: 'Company / Organization Name', defaultCurrencyLabel: 'Default Currency Symbol', savePreferences: 'Save Preferences', rbacTitle: 'Role-Based Access Control (RBAC)', resetDefaults: 'Reset All System Factory Defaults', searchPlaceholder: 'Search (Ctrl+K)...',
    
    // Auth & Login Keys
    welcomeBack: 'Welcome Back',
    signinSubtitle: 'Sign in to manage your workforce, projects, attendance, and payroll.',
    emailAddress: 'Email Address',
    password: 'Password',
    rememberMe: 'Remember Me',
    forgotPassword: 'Forgot Password?',
    signInBtn: 'Sign In',
    dontHaveAccount: 'Don’t have an account?',
    createAccount: 'Create Account',
    companyOrgName: 'Company / Organization Name',
    confirmPassword: 'Confirm Password',
    agreeTerms: 'I agree to the Terms and Conditions & Privacy Policy',
    buildingTomorrow: "Building Tomorrow's",
    infrastructure: 'Infrastructure.',
    heroSubtitle: 'Real-time workforce management, direct 1:1 wage calculations, interactive time punches, and labor intelligence for construction engineering teams.',
    civilPortalBadge: 'Civil & Construction Engineering Portal',
    liveSiteTracking: 'Live Site Tracking',
    directWageEngine: '1:1 Wage Engine',
    realtimePunchFeed: 'Real-time Punch Feed',
    createAccountModalTitle: 'Create G1 Account',
    createAccountModalSubtitle: 'Register your enterprise organization to start managing workforce & sites',

    // Worker Profile Keys
    empProfileHeader: 'Employee Detailed Profile',
    empUniqueId: 'Employee Unique ID',
    assignedSite: 'Assigned Construction Site',
    deptAndRole: 'Department & Role',
    joiningDate: 'Joining Date',
    hourlyWageRate: 'Hourly Wage Rate',
    totalDaysLogged: 'Total Worked Days Logged',
    workerSkills: 'Worker Skills & Qualifications',
    editEmployeeBtn: '✏️ Edit Employee',
    removeEmployeeBtn: '🗑️ Remove',
    daysWord: 'Days',
    hrWord: 'hr',
    emailLabel: 'Email:',
    phoneLabel: 'Phone:',
    activeLabel: '● Active',
    inactiveLabel: '○ Inactive',
    noEmployeesYet: 'No Employees Yet',
    noEmpSubtext: 'Start building your workforce by adding your first employee.',

    // Analytics & Settings Keys
    refreshDataBtn: '↻ Refresh Data',
    exportCsvBtn: '📥 Export CSV',
    exportReportBtn: '🖨️ Export Intelligence Report',
    totalLabourInvestment: 'Total Labour Investment',
    attendanceRate: 'Attendance Rate',
    avgHourlyLabourCost: 'Avg Hourly Labour Cost',
    totalPayrollSpend: 'Total Payroll Spend',
    calculatedFromLoggedShifts: 'Calculated from actual logged shifts',
    directWagePayoutTotal: 'Direct Wage Payout Total',
    labourCostTrend: 'Labour Cost Trend',
    labourTrendSubtitle: 'Labour investment and payroll spend over time',
    weekBtn: 'Week',
    monthBtn: 'Month',
    realtimeAttendance: 'Real-Time Attendance',
    shiftDistributionSubtitle: 'Current workforce shift distribution',
    presentNow: 'Present Now',
    absentWord: 'Absent',
    onLeaveWord: 'On Leave',
    lateWord: 'Late',
    totalWorkforce: 'Total Workforce',
    payrollSpendBreakdownSubtitle: 'Labour spending distribution by categories',
    projectSiteMode: 'Project Site',
    jobRoleMode: 'Job Role',
    employeeMode: 'Employee',
    activeProjectsAnalytics: 'Active Projects Analytics',
    siteLabourSpend: 'Site Labour Spend',
    deptLabourAnalytics: 'Department Labour Analytics',
    deptPerformance: 'Department Performance',
    financialHourBreakdown: 'Financial Hour Breakdown',
    paidHoursAndCosts: 'Paid Hours & Costs',
    topWorkersContributionHeader: 'Top Workers Contribution (By Hours & Net Payment)',
    topWorkersSubtext: 'Workforce contribution ranked by logged hours worked and total net wage payment',
    workerProfileTh: 'Worker Profile',
    roleDeptTh: 'Role & Department',
    hoursWorkedRateTh: 'Hours Worked & Rate',
    workedDaysTh: 'Worked Days',
    netPaymentTh: 'Net Payment',
    actionTh: 'Action',
    currencyPreferenceTitle: 'Currency Preference',
    currencyPrefSubtitle: 'Select global payroll currency symbol for wage calculations across all pages',
    clockFormatTitle: 'Clock Time Format',
    clockFormatSubtitle: 'Choose 12-hour AM/PM or 24-hour military clock display',
    systemTimeFormat: 'System Time Format',

    // History & Audit Log Keys
    historyHeader: 'System Audit History & Activity Trail',
    historySubtitle: 'Complete chronological record of worker profiles added, project modifications, payroll payments, timesheets, and system setting updates.',
    exportAuditLog: 'Export Audit Log',
    clearHistory: 'Clear History',
    totalAuditEntries: 'Total Audit Entries',
    workerProfileActivities: 'Worker Profile Activities',
    siteProjectEvents: 'Site & Project Events',
    payrollSettlements: 'Payroll Settlements',
    chronologicalSystemLogHistory: 'Chronological System Log History',
    timestampTh: 'Timestamp (Date & Time)',
    categoryTh: 'Category',
    actionTypeTh: 'Action Type',
    eventDescTh: 'Event Description & Details',
    triggeredByTh: 'Triggered By',

    editProfile: 'Edit Profile', personalProfessional: 'Personal & Professional', fullName: 'Full Name', phoneNumber: 'Phone Number', jobRole: 'Job Role', accountInfo: 'Account Information', accountId: 'Account ID', memberSince: 'Member Since', authLevel: 'Auth Level', logOut: 'Log Out', editAdminProfile: 'Edit Administrator Profile', profilePicture: 'Profile Picture', uploadPhoto: 'Upload New Photo', jobTitleRole: 'Job Title / Role', administrator: 'Administrator',
    thEmployee: 'Employee', thDate: 'Date', thCheckIn: 'Check In', thCheckOut: 'Check Out', thTotalHours: 'Total Hours', thStatus: 'Status', thActions: 'Actions',
    thRegHours: 'Worked Hours', thBasePay: 'Base Pay', thNetPayout: 'Total Net Payout', thHeadcount: 'Headcount',
    btnEditEntry: 'Edit Entry', btnViewStub: 'Details', btnCancel: 'Cancel', btnSave: 'Save', btnSaveAttendance: 'Save Attendance', btnSaveChanges: 'Save Changes',
    statusPresent: 'Present', statusClockedIn: 'Clocked In', statusAbsent: 'Absent', statusActive: 'Active', inProgress: 'In Progress',
    noAttRecords: 'No attendance records found.', noEmpPayroll: 'No employee payroll data available.'
  },
  mr: { // MARATHI (मराठी)
    goodMorning: 'शुभ सकाळ', goodAfternoon: 'शुभ दुपार', goodEvening: 'शुभ संध्याकाळ',
    navDashboard: 'डॅशबोर्ड', navEmployees: 'कर्मचारी', navProjects: 'प्रकल्प', navAttendance: 'उपस्थिती', navPayroll: 'पगार', navAnalytics: 'विश्लेषण', navSettings: 'सेटिंग्ज', navHistory: 'इतिहास', navProfile: 'प्रोफाइल',
    workforceOverview: 'कर्मचारी कार्यबल विहंगावलोकन', overviewSubtitle: 'रिअल-टाइम मेट्रिक्स, कामाचे तास आणि उपस्थिती ट्रॅकिंग',
    activeEmployees: 'सक्रिय कर्मचारी', activeRoster: 'सक्रिय रोस्टर', totalWorkedHours: 'एकूण काम केलेले तास', attendanceLogged: 'उपस्थिती नोंदवली', estPayrollSpend: 'अंदाजित पगार खर्च', onBudget: 'बजेटनुसार',
    workHoursChartTitle: 'साप्ताहिक कामाचे तास आणि क्षमता', deptDistribution: 'विभाग वितरण', interactiveTimePunch: 'वेळ घड्याळ पंच', clockInForShift: 'क्लॉक इन करा', clockOutNow: 'क्लॉक आऊट करा', liveAttendanceFeed: 'लाइव्ह उपस्थिती फीड', viewAll: 'सर्व पहा →',
    employeeDirectory: 'कर्मचारी डिरेक्टरी', empDirSubtitle: 'कर्मचारी यादी, तासाचा पगार आणि प्रोफाईल व्यवस्थापित करा', addNewEmployee: 'नवीन कर्मचारी जोडा', filterSearchPlaceholder: 'नाव किंवा पदाने शोधा...', allDepartments: 'सर्व विभाग', allStatuses: 'सर्व स्थिती', gridView: 'ग्रिड दृश्य', tableView: 'तक्ता दृश्य', department: 'विभाग', payRate: 'तासाचा दर', performance: 'कामगिरी', viewProfile: 'प्रोफाईल पहा',
    projectsHeader: 'प्रकल्प आणि बांधकाम साइट्स', projectsSubtitle: 'नागरी अभियांत्रिकी साइट्स आणि बजेटचे निरीक्षण करा', createProject: '+ नवीन प्रकल्प तयार करा', noConstructionSites: 'अद्याप कोणत्याही बांधकाम साइट्स नाहीत', noSitesText: 'तुमचा पहिला प्रकल्प तयार करून सुरुवात करा.', editSite: '✏️ साइट संपादित करा', deleteSite: '🗑️ हटवा',
    markAttendance: 'उपस्थिती नोंदवा', timeClockHeader: 'वेळ घड्याळ आणि उपस्थिती लॉग', timeClockSubtitle: 'पंच इन, कामाचे तास आणि टाइम्सशीट व्यवस्थापित करा', exportCsv: 'CSV अहवाल डाउनलोड करा', filterDateLabel: 'तारखेनुसार फिल्टर करा:', clearDate: 'तारीख साफ करा',
    payrollHeader: 'पगार आणि मोबदला इंजिन', payrollSubtitle: 'पगार गणना, ओव्हरटाइम पगार आणि बँक जमा व्यवस्थापित करा', executePayroll: 'पगार बॅच चालवा', totalGrossPayroll: 'एकूण पगार', totalNetPayout: 'एकूण निव्वळ पगार', staffInBatch: 'बॅचमधील कर्मचारी', salaryBreakdown: 'कर्मचारी पगार तपशील',
    analyticsHeader: 'कर्मचारी विश्लेषण आणि इंटेलिजन्स', analyticsSubtitle: 'उपस्थिती आणि पगार नोंदींवरून थेट विश्लेषण', printReport: 'अहवाल मुद्रित करा', payrollSpendBreakdown: 'पगार खर्च तपशील', realtimeAttendanceOverview: 'रिअल-टाइम उपस्थिती विहंगावलोकन', deptLaborBreakdown: 'विभाग काम आणि तास तपशील',
    settingsHeader: 'सिस्टम सेटिंग्ज आणि परवानग्या', settingsSubtitle: 'संस्था नियम, प्रवेश भूमिका आणि डीफॉल्ट कॉन्फिगर करा', organizationPreferences: 'संस्था प्राधान्ये', companyNameLabel: 'कंपनी / संस्थेचे नाव', defaultCurrencyLabel: 'डीफॉल्ट चलन चिन्ह', savePreferences: 'प्राधान्ये जतन करा', rbacTitle: 'भूमिका-आधारित प्रवेश नियंत्रण (RBAC)', resetDefaults: 'सर्व फॅक्टरी डीफॉल्ट रीसेट करा', searchPlaceholder: 'शोधा (Ctrl+K)...',

    // History Keys (Marathi)
    historyHeader: 'सिस्टम ऑडिट इतिहास आणि क्रियाकलाप नोंद',
    historySubtitle: 'कर्मचारी प्रोफाईल, प्रकल्प बदल, पगार नोंदी आणि सिस्टम सेटिंग्ज अपडेट्सचा संपूर्ण इतिहास.',
    exportAuditLog: 'ऑडिट लॉग डाउनलोड करा',
    clearHistory: 'इतिहास साफ करा',
    totalAuditEntries: 'एकूण ऑडीट नोंदी',
    workerProfileActivities: 'कर्मचारी प्रोफाईल क्रियाकलाप',
    siteProjectEvents: 'साइट आणि प्रकल्प इव्हेंट्स',
    payrollSettlements: 'पगार वितरणे',
    chronologicalSystemLogHistory: 'कालानुक्रमे सिस्टम लॉग इतिहास',
    timestampTh: 'वेळ (तारीख आणि वेळ)',
    categoryTh: 'वर्गवारी',
    actionTypeTh: 'कृतीचा प्रकार',
    eventDescTh: 'घटना वर्णन आणि तपशील',
    triggeredByTh: 'द्वारे केलेले',

    refreshDataBtn: '<ctrl42> डेटा रिफ्रेश करा',
    exportCsvBtn: '📥 CSV डाउनलोड करा',
    exportReportBtn: '🖨️ अहवाल डाउनलोड करा',
    totalLabourInvestment: 'एकूण कामगार गुंतवणूक',
    attendanceRate: 'उपस्थिती दर',
    avgHourlyLabourCost: 'सरासरी तासाचा खर्च',
    totalPayrollSpend: 'एकूण पगार खर्च',
    calculatedFromLoggedShifts: 'नोंदवलेल्या तासांवरून गणना केली',
    directWagePayoutTotal: 'एकूण पगार वितरण',
    labourCostTrend: 'कामगार खर्च कल',
    labourTrendSubtitle: 'वेळेनुसार कामगार गुंतवणूक आणि पगार खर्च',
    weekBtn: 'आठवडा',
    monthBtn: 'महिना',
    realtimeAttendance: 'रिअल-टाइम उपस्थिती',
    shiftDistributionSubtitle: 'सध्याचे कर्मचारी वितरण',
    presentNow: 'सध्या उपस्थित',
    absentWord: 'अनुपस्थित',
    onLeaveWord: 'रजेवर',
    lateWord: 'उशीरा आलेले',
    totalWorkforce: 'एकूण कर्मचारी',
    payrollSpendBreakdownSubtitle: 'वर्गवारीनुसार पगार खर्च वितरण',
    projectSiteMode: 'प्रकल्प साइट',
    jobRoleMode: 'नोकरीची भूमिका',
    employeeMode: 'कर्मचारी',
    activeProjectsAnalytics: 'सक्रिय प्रकल्प विश्लेषण',
    siteLabourSpend: 'साइट कामगार खर्च',
    deptLabourAnalytics: 'विभाग कामगार विश्लेषण',
    deptPerformance: 'विभाग कामगिरी',
    financialHourBreakdown: 'वित्तीय तास तपशील',
    paidHoursAndCosts: 'पगारी तास आणि खर्च',
    topWorkersContributionHeader: 'तास आणि निव्वळ पगारांनुसार अव्वल कामगार योगदान',
    topWorkersSubtext: 'कामाचे तास आणि निव्वळ पगारांनुसार रँक केलेले कर्मचारी योगदान',
    workerProfileTh: 'कर्मचारी प्रोफाईल',
    roleDeptTh: 'भूमिका आणि विभाग',
    hoursWorkedRateTh: 'कामाचे तास आणि दर',
    workedDaysTh: 'काम केलेले दिवस',
    netPaymentTh: 'निव्वळ पगार',
    actionTh: 'कृती',
    currencyPreferenceTitle: 'चलन प्राधान्य',
    currencyPrefSubtitle: 'सर्व पानांवर पगार गणनेसाठी डीफॉल्ट चलन निवडा',
    clockFormatTitle: 'घड्याळ वेळ स्वरूप',
    clockFormatSubtitle: '१२-तास किंवा २४-तास वेळ स्वरूप निवडा',
    systemTimeFormat: 'सिस्टम वेळ स्वरूप',

    empProfileHeader: 'कर्मचारी तपशीलवार प्रोफाईल',
    empUniqueId: 'कर्मचारी युनिक आयडी',
    assignedSite: 'नियुक्त बांधकाम साइट',
    deptAndRole: 'विभाग आणि भूमिका',
    joiningDate: 'रूजू होण्याची तारीख',
    hourlyWageRate: 'तासाचा पगार दर',
    totalDaysLogged: 'एकूण काम केलेले दिवस',
    workerSkills: 'कामगार कौशल्ये आणि पात्रता',
    editEmployeeBtn: '✏️ कर्मचारी संपादन',
    removeEmployeeBtn: '🗑️ हटवा',
    daysWord: 'दिवस',
    hrWord: 'तास',
    emailLabel: 'ईमेल:',
    phoneLabel: 'फोन:',
    activeLabel: '● सक्रिय',
    inactiveLabel: '○ निष्क्रिय',
    noEmployeesYet: 'अद्याप कोणतेही कर्मचारी नाहीत',
    noEmpSubtext: 'तुमचा पहिला कर्मचारी जोडून सुरुवात करा.',

    welcomeBack: 'पुन्हा स्वागत आहे',
    signinSubtitle: 'तुमचे कर्मचारी, प्रकल्प, उपस्थिती आणि पगार व्यवस्थापित करण्यासाठी साइन इन करा.',
    emailAddress: 'ईमेल पत्ता',
    password: 'पासवर्ड',
    rememberMe: 'मला लक्षात ठेवा',
    forgotPassword: 'पासवर्ड विसरलात?',
    signInBtn: 'साइन इन करा',
    dontHaveAccount: 'खाते नाही?',
    createAccount: 'खाते तयार करा',
    companyOrgName: 'कंपनी / संस्थेचे नाव',
    confirmPassword: 'पासवर्डची पुष्टी करा',
    agreeTerms: 'मी नियम आणि अटींशी सहमत आहे',
    buildingTomorrow: 'उद्याच्या पायाभूत सुविधांची',
    infrastructure: 'उभारणी.',
    heroSubtitle: 'बांधकाम अभियांत्रिकी टीमसाठी रिअल-टाइम कर्मचारी व्यवस्थापन, 1:1 पगार गणना आणि उपस्थिती विश्लेषण.',
    civilPortalBadge: 'नागरी आणि बांधकाम अभियांत्रिकी पोर्टल',
    liveSiteTracking: 'लाइव्ह साइट ट्रॅकिंग',
    directWageEngine: '1:1 पगार इंजिन',
    realtimePunchFeed: 'रिअल-टाइम पंच फीड',
    createAccountModalTitle: 'G1 खाते तयार करा',
    createAccountModalSubtitle: 'कर्मचारी आणि साइट्स व्यवस्थापित करण्यासाठी संस्था नोंदणी करा',

    editProfile: '✏️ प्रोफाईल संपादित करा', personalProfessional: 'वैयक्तिक आणि व्यावसायिक', fullName: 'पूर्ण नाव', phoneNumber: 'फोन नंबर', jobRole: 'नोकरीची भूमिका', accountInfo: 'खाते माहिती', accountId: 'खाते आयडी', memberSince: 'सदस्यता तारीख', authLevel: 'प्रवेश पातळी', logOut: '🚪 बाहेर पडा', editAdminProfile: 'प्रशासक प्रोफाईल संपादन', profilePicture: 'प्रोफाईल फोटो', uploadPhoto: 'नवीन फोटो अपलोड करा', jobTitleRole: 'पद / भूमिका', administrator: 'प्रशासक',
    thEmployee: 'कर्मचारी', thDate: 'तारीख', thCheckIn: 'चेक इन', thCheckOut: 'चेक आऊट', thTotalHours: 'एकूण तास', thStatus: 'स्थिती', thActions: 'कृती',
    thRegHours: 'नियमित तास', thBasePay: 'मूळ पगार', thNetPayout: 'एकूण निव्वळ पगार', thHeadcount: 'कर्मचारी संख्या',
    btnEditEntry: 'नोंद संपादित करा', btnViewStub: 'पावती पहा', btnCancel: 'रद्द करा', btnSave: 'जतन करा', btnSaveAttendance: 'उपस्थिती जतन करा', btnSaveChanges: 'बदल जतन करा',
    statusPresent: 'उपस्थित', statusClockedIn: 'क्लॉक इन', statusAbsent: 'अनुपस्थित', statusActive: 'सक्रिय', inProgress: 'प्रगतीपथावर'
  },
  hi: { // HINDI (हिंदी)
    goodMorning: 'शुभ प्रभात', goodAfternoon: 'शुभ दोपहर', goodEvening: 'शुभ संध्या',
    navDashboard: 'डैशबोर्ड', navEmployees: 'कर्मचारी', navProjects: 'परियोजनाएं', navAttendance: 'उपस्थिति', navPayroll: 'पेरोल', navAnalytics: 'विश्लेषण', navSettings: 'सेटिंग्स', navHistory: 'इतिहास', navProfile: 'प्रोफाइल',
    workforceOverview: 'कार्यबल अवलोकन', overviewSubtitle: 'वास्तविक समय मीट्रिक, काम के घंटे और उपस्थिति ट्रैकिंग',
    activeEmployees: 'सक्रिय कर्मचारी', activeRoster: 'सक्रिय रोस्टर', totalWorkedHours: 'कुल काम किए गए घंटे', attendanceLogged: 'उपस्थिति दर्ज की गई', estPayrollSpend: 'अनुमानित पेरोल खर्च', onBudget: 'बजट पर',
    workHoursChartTitle: 'साप्ताहिक कार्य घंटे और क्षमता', deptDistribution: 'विभाग वितरण', interactiveTimePunch: 'समय घड़ी पंच', clockInForShift: 'क्लॉक इन करें', clockOutNow: 'क्लॉक आउट करें', liveAttendanceFeed: 'लाइव उपस्थिति फ़ीड', viewAll: 'सभी देखें →',
    employeeDirectory: 'कर्मचारी निर्देशिका', empDirSubtitle: 'कर्मचारी रोस्टर, प्रति घंटा वेतन और प्रोफाइल प्रबंधित करें', addNewEmployee: 'नया कर्मचारी जोड़ें', filterSearchPlaceholder: 'नाम या पद से खोजें...', allDepartments: 'सभी विभाग', allStatuses: 'सभी स्थितियाँ', gridView: 'ग्रिड व्यू', tableView: 'टेबल व्यू', department: 'विभाग', payRate: 'वेतन दर', performance: 'प्रदर्शन', viewProfile: 'प्रोफ़ाइल देखें',
    projectsHeader: 'परियोजनाएं और निर्माण स्थल', projectsSubtitle: 'सिविल इंजीनियरिंग साइटों और बजट की निगरानी करें', createProject: '+ नई परियोजना बनाएं', noConstructionSites: 'अभी तक कोई निर्माण स्थल नहीं है', noSitesText: 'अपनी पहली निर्माण परियोजना बनाकर शुरुआत करें।', editSite: '✏️ साइट संपादित करें', deleteSite: '🗑️ हटाएं',
    markAttendance: 'उपस्थिति दर्ज करें', timeClockHeader: 'समय घड़ी और उपस्थिति लॉग', timeClockSubtitle: 'वास्तविक समय पंच इन, काम के घंटे और टाइम्सशीट प्रबंधित करें', exportCsv: 'CSV रिपोर्ट डाउनलोड करें', filterDateLabel: 'तारीख से फ़िल्टर करें:', clearDate: 'तारीख साफ करें',
    payrollHeader: 'पेरोल और मुआवजा इंजन', payrollSubtitle: 'वेतन गणना, ओवरटाइम वेतन और प्रत्यक्ष जमा प्रबंधित करें', executePayroll: 'पेरोल बैच चलाएं', totalGrossPayroll: 'कुल सकल पेरोल', totalNetPayout: 'कुल शुद्ध भुगतान', staffInBatch: 'बैच में कर्मचारी', salaryBreakdown: 'कर्मचारी वेतन विवरण',
    analyticsHeader: 'कार्यबल विश्लेषण और इंटेलिजेंस', analyticsSubtitle: 'उपस्थिति और वेतन लॉग से लाइव विश्लेषिकी', printReport: 'रिपोर्ट प्रिंट करें', payrollSpendBreakdown: 'पेरोल खर्च विवरण', realtimeAttendanceOverview: 'वास्तविक समय उपस्थिति अवलोकन', deptLaborBreakdown: 'विभाग श्रम और घंटे विवरण',
    settingsHeader: 'सिस्टम सेटिंग्स और अनुमतियां', settingsSubtitle: 'संगठन नियम, पहुंच भूमिकाएं और डिफ़ॉल्ट कॉन्फिगर करें', organizationPreferences: 'संगठन की प्राथमिकताएं', companyNameLabel: 'कंपनी / संगठन का नाम', defaultCurrencyLabel: 'डिफ़ॉल्ट मुद्रा प्रतीक', savePreferences: 'प्राथमिकताएं सहेजें', rbacTitle: 'भूमिका-आधारित पहुंच नियंत्रण (RBAC)', resetDefaults: 'सभी फ़ैक्टरी डिफ़ॉल्ट रीसेट करें', searchPlaceholder: 'खोजें (Ctrl+K)...',

    // History Keys (Hindi)
    historyHeader: 'सिस्टम ऑडिट इतिहास और गतिविधि लॉग',
    historySubtitle: 'कर्मचारी प्रोफाइल, परियोजना संशोधन, पेरोल भुगतान और सेटिंग्स अपडेट का संपूर्ण इतिहास।',
    exportAuditLog: 'ऑडिट लॉग डाउनलोड करें',
    clearHistory: 'इतिहास साफ़ करें',
    totalAuditEntries: 'कुल ऑडिट प्रविष्टियां',
    workerProfileActivities: 'कर्मचारी प्रोफाइल गतिविधियां',
    siteProjectEvents: 'साइट और परियोजना कार्यक्रम',
    payrollSettlements: 'पेरोल भुगतान',
    chronologicalSystemLogHistory: 'कालानुक्रमिक सिस्टम लॉग इतिहास',
    timestampTh: 'समय (तारीख और समय)',
    categoryTh: 'श्रेणी',
    actionTypeTh: 'कार्रवाई प्रकार',
    eventDescTh: 'घटना विवरण और विवरण',
    triggeredByTh: 'द्वारा किया गया',

    refreshDataBtn: '<ctrl42> डेटा रीफ्रेश करें',
    exportCsvBtn: '📥 CSV डाउनलोड करें',
    exportReportBtn: '🖨️ रिपोर्ट डाउनलोड करें',
    totalLabourInvestment: 'कुल श्रम निवेश',
    attendanceRate: 'उपस्थिति दर',
    avgHourlyLabourCost: 'औसत प्रति घंटा लागत',
    totalPayrollSpend: 'कुल पेरोल खर्च',
    calculatedFromLoggedShifts: 'दर्ज किए गए घंटों से गणना की गई',
    directWagePayoutTotal: 'कुल वेतन भुगतान',
    labourCostTrend: 'श्रम लागत रुझान',
    labourTrendSubtitle: 'समय के साथ श्रम निवेश और पेरोल खर्च',
    weekBtn: 'सप्ताह',
    monthBtn: 'महीना',
    realtimeAttendance: 'वास्तविक समय उपस्थिति',
    shiftDistributionSubtitle: 'वर्तमान कार्यबल वितरण',
    presentNow: 'वर्तमान में उपस्थित',
    absentWord: 'अनुपस्थित',
    onLeaveWord: 'छुट्टी पर',
    lateWord: 'देर से आए',
    totalWorkforce: 'कुल कार्यबल',
    payrollSpendBreakdownSubtitle: 'श्रेणियों के अनुसार पेरोल खर्च वितरण',
    projectSiteMode: 'परियोजना स्थल',
    jobRoleMode: 'नौकरी की भूमिका',
    employeeMode: 'कर्मचारी',
    activeProjectsAnalytics: 'सक्रिय परियोजना विश्लेषण',
    siteLabourSpend: 'साइट श्रम खर्च',
    deptLabourAnalytics: 'विभाग श्रम विश्लेषण',
    deptPerformance: 'विभाग प्रदर्शन',
    financialHourBreakdown: 'वित्तीय घंटे विवरण',
    paidHoursAndCosts: 'भुगतान घंटे और लागत',
    topWorkersContributionHeader: 'घंटों और शुद्ध भुगतान के अनुसार शीर्ष श्रमिक योगदान',
    topWorkersSubtext: 'काम के घंटों और शुद्ध वेतन के अनुसार रैंक किया गया कर्मचारी योगदान',
    workerProfileTh: 'कर्मचारी प्रोफ़ाइल',
    roleDeptTh: 'भूमिका और विभाग',
    hoursWorkedRateTh: 'काम के घंटे और दर',
    workedDaysTh: 'काम किए गए दिन',
    netPaymentTh: 'शुद्ध भुगतान',
    actionTh: 'कार्रवाई',
    currencyPreferenceTitle: 'मुद्रा प्राथमिकता',
    currencyPrefSubtitle: 'सभी पृष्ठों पर वेतन गणना के लिए डिफ़ॉल्ट मुद्रा चुनें',
    clockFormatTitle: 'समय घड़ी प्रारूप',
    clockFormatSubtitle: '12-घंटे या 24-घंटे का समय प्रारूप चुनें',
    systemTimeFormat: 'सिस्टम समय प्रारूप',

    empProfileHeader: 'कर्मचारी विस्तृत प्रोफाइल',
    empUniqueId: 'कर्मचारी अद्वितीय आईडी',
    assignedSite: 'आवंटित निर्माण स्थल',
    deptAndRole: 'विभाग और भूमिका',
    joiningDate: 'शामिल होने की तिथि',
    hourlyWageRate: 'प्रति घंटा वेतन दर',
    totalDaysLogged: 'कुल काम किए गए दिन',
    workerSkills: 'श्रमिक कौशल और योग्यताएं',
    editEmployeeBtn: '✏️ कर्मचारी संपादित करें',
    removeEmployeeBtn: '🗑️ हटाएं',
    daysWord: 'दिन',
    hrWord: 'घंटे',
    emailLabel: 'ईमेल:',
    phoneLabel: 'फोन:',
    activeLabel: '● सक्रिय',
    inactiveLabel: '○ निष्क्रिय',
    noEmployeesYet: 'अभी तक कोई कर्मचारी नहीं',
    noEmpSubtext: 'अपना पहला कर्मचारी जोड़कर शुरुआत करें。',

    welcomeBack: 'वापसी पर आपका स्वागत है',
    signinSubtitle: 'अपने कार्यबल, परियोजनाओं, उपस्थिति और पेरोल का प्रबंधन करने के लिए साइन इन करें।',
    emailAddress: 'ईमेल पता',
    password: 'पासवर्ड',
    rememberMe: 'मुझे याद रखें',
    forgotPassword: 'पासवर्ड भूल गए?',
    signInBtn: 'साइन इन करें',
    dontHaveAccount: 'खाता नहीं है?',
    createAccount: 'खाता बनाएं',
    companyOrgName: 'कंपनी / संगठन का नाम',
    confirmPassword: 'पासवर्ड की पुष्टि करें',
    agreeTerms: 'मैं नियमों और शर्तों से सहमत हूं',
    buildingTomorrow: 'कल के बुनियादी ढांचे का',
    infrastructure: 'निर्माण।',
    heroSubtitle: 'निर्माण इंजीनियरिंग टीमों के लिए वास्तविक समय कार्यबल प्रबंधन, 1:1 वेतन गणना और उपस्थिति विश्लेषण।',
    civilPortalBadge: 'सिविल और निर्माण इंजीनियरिंग पोर्टल',
    liveSiteTracking: 'लाइव साइट ट्रैकिंग',
    directWageEngine: '1:1 वेतन इंजन',
    realtimePunchFeed: 'वास्तविक समय पंच फ़ीड',
    createAccountModalTitle: 'G1 खाता बनाएं',
    createAccountModalSubtitle: 'कार्यबल और साइटों का प्रबंधन शुरू करने के लिए संगठन पंजीकृत करें',

    editProfile: '✏️ प्रोफ़ाइल संपादित करें', personalProfessional: 'व्यक्तिगत और व्यावसायिक', fullName: 'पूरा नाम', phoneNumber: 'फोन नंबर', jobRole: 'नौकरी की भूमिका', accountInfo: 'खाता जानकारी', accountId: 'खाता आईडी', memberSince: 'सदस्यता तिथि', authLevel: 'पहुंच स्तर', logOut: '🚪 लॉग आउट करें', editAdminProfile: 'प्रशासक प्रोफ़ाइल संपादन', profilePicture: 'प्रोफ़ाइल फ़ोटो', uploadPhoto: 'नई फ़ोटो अपलोड करें', jobTitleRole: 'पद / भूमिका', administrator: 'प्रशासक',
    thEmployee: 'कर्मचारी', thDate: 'तारीख', thCheckIn: 'चेक इन', thCheckOut: 'चेक आउट', thTotalHours: 'कुल घंटे', thStatus: 'स्थिति', thActions: 'कार्रवाई',
    thRegHours: 'नियमित घंटे', thBasePay: 'मूल वेतन', thNetPayout: 'कुल शुद्ध भुगतान', thHeadcount: 'कर्मचारी संख्या',
    btnEditEntry: 'प्रविष्टि संपादित करें', btnViewStub: 'रसीद देखें', btnCancel: 'रद्द करें', btnSave: 'सहेजें', btnSaveAttendance: 'उपस्थिति सहेजें', btnSaveChanges: 'बदलाव सहेजें',
    statusPresent: 'उपस्थित', statusClockedIn: 'क्लॉक इन', statusAbsent: 'अनुपस्थित', statusActive: 'सक्रिय', inProgress: 'प्रगति पर'
  },
  ta: { // TAMIL
    goodMorning: 'காலை வணக்கம்', goodAfternoon: 'மதிய வணக்கம்', goodEvening: 'மாலை வணக்கம்',
    welcomeBack: 'மீண்டும் வருக', historyHeader: 'சிஸ்டம் தணிக்கை வரலாறு', exportAuditLog: 'தணிக்கை பதிவை பதிவிறக்கு', clearHistory: 'வரலாற்றை அழி', totalAuditEntries: 'மொத்த தணிக்கை பதிவுகள்'
  },
  te: { // TELUGU
    goodMorning: 'శుభోదయం', goodAfternoon: 'శుభ మధ్యాహ్నం', goodEvening: 'శుభ సాయంత్రం',
    welcomeBack: 'స్వాగతం', historyHeader: 'సిస్టమ్ ఆడిట్ చరిత్ర', exportAuditLog: 'ఆడిట్ లాగ్ ఎగుమతి', clearHistory: 'చరిత్రను క్లియర్ చేయి', totalAuditEntries: 'మొత్తం ఆడిట్ ఎంట్రీలు'
  },
  kn: { // KANNADA
    goodMorning: 'ಶುಭೋದಯ', goodAfternoon: 'ಶುಭ ಮಧ್ಯಾಹ್ನ', goodEvening: 'ಶುಭ ಸಂಜೆ',
    welcomeBack: 'ಸ್ವಾಗತ', historyHeader: 'ಸಿಸ್ಟಮ್ ಆಡಿಟ್ ಇತಿಹಾಸ', exportAuditLog: 'ಆಡಿಟ್ ಲಾಗ್ ಡೌನ್‌ಲೋಡ್', clearHistory: 'ಇತಿಹಾಸ ತೆರವುಗೊಳಿಸಿ', totalAuditEntries: 'ಒಟ್ಟು ಆಡಿಟ್ ನಮೂದುಗಳು'
  },
  bn: { // BENGALI
    goodMorning: 'শুভ সকাল', goodAfternoon: 'শুভ দুপুর', goodEvening: 'শুভ সন্ধ্যা',
    welcomeBack: 'স্বাগতম', historyHeader: 'সিস্টেম অডিট ইতিহাস', exportAuditLog: 'অডিট লগ এক্সপোর্ট', clearHistory: 'ইতিহাস মুছুন', totalAuditEntries: 'মোট অডিট এন্ট্রি'
  },
  gu: { // GUJARATI
    goodMorning: 'શુભ સવાર', goodAfternoon: 'શુભ બપોર', goodEvening: 'શુભ સાંજ',
    welcomeBack: 'પાછા સ્વાગત છે', historyHeader: 'સિસ્ટમ ઓડિટ ઇતિહાસ', exportAuditLog: 'ઓડિટ લોગ ડાઉનલોડ', clearHistory: 'ઇતિહાસ સાફ કરો', totalAuditEntries: 'કુલ ઓડિટ એન્ટ્રીઓ'
  },
  ml: { // MALAYALAM
    goodMorning: 'സുപ്രഭാതം', goodAfternoon: 'ഉച്ചവന്ദനം', goodEvening: 'സന്ധ്യാവന്ദനം',
    welcomeBack: 'സ്വാഗതം', historyHeader: 'സിസ്റ്റം ഓഡിറ്റ് ചരിത്രം', exportAuditLog: 'ഓഡിറ്റ് ലോഗ് എക്സ്പോർട്ട്', clearHistory: 'ചരിത്രം ഒഴിവാക്കുക', totalAuditEntries: 'ആകെ ഓഡിറ്റ് എൻട്രികൾ'
  },
  pa: { // PUNJABI
    goodMorning: 'ਸੁਭ ਸਵੇਰ', goodAfternoon: 'ਸੁਭ ਦੁਪਹਿਰ', goodEvening: 'ਸੁਭ ਸ਼ਾਮ',
    welcomeBack: 'ਜੀ ਆਇਆਂ ਨੂੰ', historyHeader: 'ਸਿਸਟਮ ਆਡਿਟ ਇਤਿਹਾਸ', exportAuditLog: 'ਆਡਿਟ ਲੌਗ ਡਾਊਨਲੋਡ', clearHistory: 'ਇਤਿਹਾਸ ਸਾਫ਼ ਕਰੋ', totalAuditEntries: 'ਕੁੱਲ ਆਡਿਟ ਇੰਦਰਾਜ਼'
  },
  es: { // SPANISH
    goodMorning: 'Buenos Días', goodAfternoon: 'Buenas Tardes', goodEvening: 'Buenas Noches',
    welcomeBack: 'Bienvenido de Nuevo', historyHeader: 'Historial de Auditoría del Sistema', exportAuditLog: 'Exportar Registro de Auditoría', clearHistory: 'Borrar Historial', totalAuditEntries: 'Entradas Totales de Auditoría'
  },
  fr: { // FRENCH
    goodMorning: 'Bonjour', goodAfternoon: 'Bon Après-midi', goodEvening: 'Bonsoir',
    welcomeBack: 'Bon retour', historyHeader: 'Historique des Audits Système', exportAuditLog: 'Exporter le Journal', clearHistory: "Effacer l'Historique", totalAuditEntries: "Total des Entrées d'Audit"
  },
  de: { // GERMAN
    goodMorning: 'Guten Morgen', goodAfternoon: 'Guten Tag', goodEvening: 'Guten Abend',
    welcomeBack: 'Willkommen zurück', historyHeader: 'System-Audit-Verlauf', exportAuditLog: 'Audit-Log exportieren', clearHistory: 'Verlauf löschen', totalAuditEntries: 'Gesamte Audit-Einträge'
  },
  ja: { // JAPANESE
    goodMorning: 'おはようございます', goodAfternoon: 'こんにちは', goodEvening: 'こんばんは',
    welcomeBack: 'おかえりなさい', historyHeader: 'システム監査履歴', exportAuditLog: '監査ログのエクスポート', clearHistory: '履歴を消去', totalAuditEntries: '総監査ログ件数'
  }
};

class UniversalI18nEngine {
  constructor() {
    this.currentLang = localStorage.getItem('apexwork_lang') || 'en';
    this.universalMap = {};
    this.buildUniversalIndex();
  }

  buildUniversalIndex() {
    this.universalMap = {};
    const targetDict = TRANSLATIONS[this.currentLang] || TRANSLATIONS.en;
    const allLangs = Object.keys(TRANSLATIONS);

    Object.keys(TRANSLATIONS.en).forEach(k => {
      const targetVal = targetDict[k] || TRANSLATIONS.en[k];
      
      allLangs.forEach(l => {
        const srcVal = TRANSLATIONS[l]?.[k];
        if (srcVal) {
          this.universalMap[srcVal.trim().toLowerCase()] = targetVal;
        }
      });
      if (TRANSLATIONS.en[k]) {
        this.universalMap[TRANSLATIONS.en[k].trim().toLowerCase()] = targetVal;
      }
    });
  }

  setLanguage(lang) {
    if (!TRANSLATIONS[lang]) return;
    this.currentLang = lang;
    localStorage.setItem('apexwork_lang', lang);
    this.buildUniversalIndex();
    this.applyTranslations();
    window.dispatchEvent(new CustomEvent('apexLangChanged', { detail: { lang } }));
  }

  t(key) {
    const dict = TRANSLATIONS[this.currentLang] || TRANSLATIONS.en;
    return dict[key] || TRANSLATIONS.en[key] || key;
  }

  applyTranslations() {
    this.buildUniversalIndex();
    const targetDict = TRANSLATIONS[this.currentLang] || TRANSLATIONS.en;

    // 1. Direct Data Attribute Translation ([data-i18n])
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (targetDict[key]) {
        if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
          el.placeholder = targetDict[key];
        } else {
          el.textContent = targetDict[key];
        }
      }
    });

    // 2. Placeholder Translation ([data-i18n-placeholder])
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (targetDict[key]) {
        el.placeholder = targetDict[key];
      }
    });

    // 3. Navigation Bar Items
    const navKeys = ['Dashboard', 'Employees', 'Projects', 'Attendance', 'Payroll', 'Analytics', 'Settings', 'History', 'Profile'];
    const navKeyMap = {
      'Dashboard': 'navDashboard', 'Employees': 'navEmployees', 'Projects': 'navProjects',
      'Attendance': 'navAttendance', 'Payroll': 'navPayroll', 'Analytics': 'navAnalytics',
      'Settings': 'navSettings', 'History': 'navHistory', 'Profile': 'navProfile'
    };

    document.querySelectorAll('.top-nav .nav-item span').forEach(span => {
      const txt = span.textContent.trim();
      for (const orig of navKeys) {
        if (txt === orig || txt === this.t(navKeyMap[orig])) {
          span.textContent = this.t(navKeyMap[orig]);
          break;
        }
      }
    });

    // 4. Deep DOM Text Node Walker with Cross-Language Reverse Index
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
    let node;
    while (node = walker.nextNode()) {
      const parent = node.parentElement;
      if (!parent) continue;
      const tag = parent.tagName.toLowerCase();
      if (['script', 'style', 'select', 'code', 'pre', 'option'].includes(tag)) continue;
      if (parent.closest('.lang-switcher-pill') || parent.closest('.lang-switcher-wrap')) continue;

      const raw = node.nodeValue.trim();
      if (!raw || raw.length < 2) continue;

      const lower = raw.toLowerCase();
      if (this.universalMap[lower]) {
        const replacement = this.universalMap[lower];
        if (node.nodeValue !== replacement) {
          node.nodeValue = node.nodeValue.replace(raw, replacement);
        }
      }
    }

    // 5. Update Language Selectors UI
    document.querySelectorAll('#lang-select').forEach(select => {
      if (select.value !== this.currentLang) {
        select.value = this.currentLang;
      }
    });
  }
}

// Initialize Global i18n Engine
window.apexI18n = new UniversalI18nEngine();

document.addEventListener('DOMContentLoaded', () => {
  if (window.apexI18n) {
    window.apexI18n.applyTranslations();
  }
});
