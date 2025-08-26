// Firebase Configuration Placeholder
// TODO: Add your Firebase configuration here and uncomment the lines below
const firebaseConfig = {
    apiKey: "your-firebase-api-key-here",
    authDomain: "your-project.firebaseapp.com",
    projectId: "your-project-id",
    storageBucket: "your-project.appspot.com",
    messagingSenderId: "123456789012",
    appId: "your-firebase-app-id"
};

// Uncomment these lines when Firebase is configured
// import { initializeApp } from 'firebase/app';
// import { getAuth, signInWithEmailAndPassword, signOut } from 'firebase/auth';
// import { getFirestore, collection, addDoc, getDocs, doc, updateDoc, deleteDoc } from 'firebase/firestore';
// import { getStorage, ref, uploadBytes, getDownloadURL } from 'firebase/storage';

// const app = initializeApp(firebaseConfig);
// const auth = getAuth(app);
// const db = getFirestore(app);
// const storage = getStorage(app);

class SchoolERP {
    constructor() {
        this.currentUser = null;
        this.currentPanel = 'dashboard';
        this.students = [];
        this.staff = [];
        this.certificates = [];
        this.marks = [];
        this.isEditMode = false;
        this.editingId = null;
        this.theme = localStorage.getItem('theme') || 'light';

        this.init();
    }

    init() {
        this.loadSampleData();
        this.bindEvents();
        this.initTheme();
        this.showLoginScreen();
    }

    initTheme() {
        document.documentElement.setAttribute('data-theme', this.theme);
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            themeToggle.textContent = this.theme === 'light' ? '🌙' : '☀️';
        }
    }

    toggleTheme() {
        this.theme = this.theme === 'light' ? 'dark' : 'light';
        localStorage.setItem('theme', this.theme);
        this.initTheme();
    }

    loadSampleData() {
        // Sample students data
        this.students = [
            {
                id: "STU001",
                name: "John Smith",
                class: "10th Grade",
                section: "A",
                rollNumber: "101",
                email: "john.smith@email.com",
                phone: "123-456-7890",
                address: "123 Main St, City",
                guardianName: "Mr. Smith",
                guardianPhone: "123-456-7891",
                admissionDate: "2024-04-01"
            },
            {
                id: "STU002",
                name: "Emma Johnson",
                class: "9th Grade",
                section: "B",
                rollNumber: "201",
                email: "emma.johnson@email.com",
                phone: "123-456-7892",
                address: "456 Oak Ave, City",
                guardianName: "Mrs. Johnson",
                guardianPhone: "123-456-7893",
                admissionDate: "2024-04-01"
            },
            {
                id: "STU003",
                name: "Michael Brown",
                class: "10th Grade",
                section: "A",
                rollNumber: "102",
                email: "michael.brown@email.com",
                phone: "123-456-7894",
                address: "789 Pine St, City",
                guardianName: "Mr. Brown",
                guardianPhone: "123-456-7895",
                admissionDate: "2024-04-01"
            }
        ];

        // Sample staff data
        this.staff = [
            {
                id: "STAFF001",
                name: "Dr. Sarah Wilson",
                department: "Mathematics",
                position: "Head Teacher",
                email: "sarah.wilson@school.edu",
                phone: "123-456-7896",
                address: "321 Elm St, City",
                joiningDate: "2022-08-01",
                qualification: "Ph.D. in Mathematics",
                salary: 75000
            },
            {
                id: "STAFF002",
                name: "Mr. Robert Brown",
                department: "English",
                position: "Teacher",
                email: "robert.brown@school.edu",
                phone: "123-456-7897",
                address: "654 Maple Ave, City",
                joiningDate: "2023-06-15",
                qualification: "M.A. in English Literature",
                salary: 55000
            }
        ];

        // Sample marks data
        this.marks = [
            {
                id: "MARK001",
                studentId: "STU001",
                subject: "Mathematics",
                marks: 85,
                totalMarks: 100,
                grade: "A",
                term: "Mid-Term 2024"
            },
            {
                id: "MARK002",
                studentId: "STU001",
                subject: "English",
                marks: 78,
                totalMarks: 100,
                grade: "B+",
                term: "Mid-Term 2024"
            },
            {
                id: "MARK003",
                studentId: "STU002",
                subject: "Mathematics",
                marks: 92,
                totalMarks: 100,
                grade: "A+",
                term: "Mid-Term 2024"
            }
        ];

        // Sample certificates data
        this.certificates = [
            {
                id: "CERT001",
                studentId: "STU002",
                studentName: "Emma Johnson",
                type: "Academic Excellence",
                description: "Outstanding performance in academics",
                issueDate: "2024-08-20"
            }
        ];
    }

    bindEvents() {
        // Login form
        const loginForm = document.getElementById('loginForm');
        if (loginForm) {
            loginForm.addEventListener('submit', (e) => this.handleLogin(e));
        }

        // Navigation
        document.addEventListener('click', (e) => {
            if (e.target.matches('.nav-link') || e.target.closest('.nav-link')) {
                const link = e.target.matches('.nav-link') ? e.target : e.target.closest('.nav-link');
                const panel = link.getAttribute('data-panel');
                if (panel) {
                    e.preventDefault();
                    this.switchPanel(panel);
                }
            }

            if (e.target.matches('[data-panel]')) {
                const panel = e.target.getAttribute('data-panel');
                if (panel) {
                    this.switchPanel(panel);
                }
            }
        });

        // Logout
        const logoutBtn = document.getElementById('logoutBtn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => this.handleLogout());
        }

        // Theme toggle
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', () => this.toggleTheme());
        }

        // Student panel events
        this.bindStudentEvents();
        this.bindStaffEvents();
        this.bindCertificateEvents();
        this.bindMarksheetEvents();
    }

    bindStudentEvents() {
        // Add student button
        const addStudentBtn = document.getElementById('addStudentBtn');
        if (addStudentBtn) {
            addStudentBtn.addEventListener('click', () => this.showStudentForm());
        }

        // Student form
        const studentForm = document.getElementById('studentFormElement');
        if (studentForm) {
            studentForm.addEventListener('submit', (e) => this.handleStudentSubmit(e));
        }

        // Cancel student form
        const cancelStudentBtn = document.getElementById('cancelStudentBtn');
        if (cancelStudentBtn) {
            cancelStudentBtn.addEventListener('click', () => this.hideStudentForm());
        }

        // Student search
        const studentSearch = document.getElementById('studentSearch');
        if (studentSearch) {
            studentSearch.addEventListener('input', (e) => this.searchStudents(e.target.value));
        }
    }

    bindStaffEvents() {
        // Add staff button
        const addStaffBtn = document.getElementById('addStaffBtn');
        if (addStaffBtn) {
            addStaffBtn.addEventListener('click', () => this.showStaffForm());
        }

        // Staff form
        const staffForm = document.getElementById('staffFormElement');
        if (staffForm) {
            staffForm.addEventListener('submit', (e) => this.handleStaffSubmit(e));
        }

        // Cancel staff form
        const cancelStaffBtn = document.getElementById('cancelStaffBtn');
        if (cancelStaffBtn) {
            cancelStaffBtn.addEventListener('click', () => this.hideStaffForm());
        }

        // Staff search
        const staffSearch = document.getElementById('staffSearch');
        if (staffSearch) {
            staffSearch.addEventListener('input', (e) => this.searchStaff(e.target.value));
        }
    }

    bindCertificateEvents() {
        // Generate certificate button
        const generateCertificateBtn = document.getElementById('generateCertificateBtn');
        if (generateCertificateBtn) {
            generateCertificateBtn.addEventListener('click', () => this.showCertificateForm());
        }

        // Certificate form
        const certificateForm = document.getElementById('certificateFormElement');
        if (certificateForm) {
            certificateForm.addEventListener('submit', (e) => this.handleCertificateSubmit(e));
        }

        // Cancel certificate form
        const cancelCertificateBtn = document.getElementById('cancelCertificateBtn');
        if (cancelCertificateBtn) {
            cancelCertificateBtn.addEventListener('click', () => this.hideCertificateForm());
        }

        // Print certificate
        const printCertificateBtn = document.getElementById('printCertificateBtn');
        if (printCertificateBtn) {
            printCertificateBtn.addEventListener('click', () => this.printCertificate());
        }

        // Download certificate
        const downloadCertificateBtn = document.getElementById('downloadCertificateBtn');
        if (downloadCertificateBtn) {
            downloadCertificateBtn.addEventListener('click', () => this.downloadCertificate());
        }
    }

    bindMarksheetEvents() {
        // Add marks button
        const addMarksBtn = document.getElementById('addMarksBtn');
        if (addMarksBtn) {
            addMarksBtn.addEventListener('click', () => this.showMarksForm());
        }

        // Generate marksheet button
        const generateMarksheetBtn = document.getElementById('generateMarksheetBtn');
        if (generateMarksheetBtn) {
            generateMarksheetBtn.addEventListener('click', () => this.showMarksheetGenerator());
        }

        // Marks form
        const marksForm = document.getElementById('marksFormElement');
        if (marksForm) {
            marksForm.addEventListener('submit', (e) => this.handleMarksSubmit(e));
        }

        // Marksheet form
        const marksheetForm = document.getElementById('marksheetFormElement');
        if (marksheetForm) {
            marksheetForm.addEventListener('submit', (e) => this.handleMarksheetSubmit(e));
        }

        // Cancel marks form
        const cancelMarksBtn = document.getElementById('cancelMarksBtn');
        if (cancelMarksBtn) {
            cancelMarksBtn.addEventListener('click', () => this.hideMarksForm());
        }

        // Cancel marksheet form
        const cancelMarksheetBtn = document.getElementById('cancelMarksheetBtn');
        if (cancelMarksheetBtn) {
            cancelMarksheetBtn.addEventListener('click', () => this.hideMarksheetGenerator());
        }

        // Print marksheet
        const printMarksheetBtn = document.getElementById('printMarksheetBtn');
        if (printMarksheetBtn) {
            printMarksheetBtn.addEventListener('click', () => this.printMarksheet());
        }

        // Download marksheet
        const downloadMarksheetBtn = document.getElementById('downloadMarksheetBtn');
        if (downloadMarksheetBtn) {
            downloadMarksheetBtn.addEventListener('click', () => this.downloadMarksheet());
        }
    }

    // Authentication methods
    async handleLogin(e) {
        e.preventDefault();
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;

        try {
            // Firebase Authentication (uncomment when configured)
            // const userCredential = await signInWithEmailAndPassword(auth, email, password);
            // this.currentUser = userCredential.user;

            // For demo purposes, accept any non-empty credentials
            if (email && password) {
                this.currentUser = { email: email, displayName: 'Admin User' };
                this.showMainApp();
                this.showToast('Login successful!', 'success');
            } else {
                this.showToast('Please enter email and password', 'error');
            }
        } catch (error) {
            console.error('Login error:', error);
            this.showToast('Login failed. Please try again.', 'error');
        }
    }

    async handleLogout() {
        try {
            // Firebase sign out (uncomment when configured)
            // await signOut(auth);

            this.currentUser = null;
            this.showLoginScreen();
            this.showToast('Logged out successfully', 'success');
        } catch (error) {
            console.error('Logout error:', error);
            this.showToast('Logout failed', 'error');
        }
    }

    showLoginScreen() {
        document.getElementById('loginScreen').classList.remove('hidden');
        document.getElementById('mainApp').classList.add('hidden');
    }

    showMainApp() {
        document.getElementById('loginScreen').classList.add('hidden');
        document.getElementById('mainApp').classList.remove('hidden');
        this.switchPanel('dashboard');
        this.updateUserInfo();
    }

    updateUserInfo() {
        const userName = document.getElementById('userName');
        if (userName && this.currentUser) {
            userName.textContent = this.currentUser.displayName || this.currentUser.email.split('@')[0];
        }
    }

    // Panel switching
    switchPanel(panelName) {
        // Hide all panels
        const panels = document.querySelectorAll('.panel');
        panels.forEach(panel => panel.classList.remove('active'));

        // Show selected panel
        const selectedPanel = document.getElementById(panelName + 'Panel');
        if (selectedPanel) {
            selectedPanel.classList.add('active');
        }

        // Update navigation
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => link.classList.remove('active'));

        const activeLink = document.querySelector(`[data-panel="${panelName}"]`);
        if (activeLink) {
            activeLink.classList.add('active');
        }

        // Update page title
        const pageTitle = document.getElementById('pageTitle');
        if (pageTitle) {
            const titles = {
                dashboard: 'Dashboard',
                students: 'Students',
                certificates: 'Certificates',
                marksheets: 'Marksheets',
                staff: 'Staff'
            };
            pageTitle.textContent = titles[panelName] || 'Dashboard';
        }

        this.currentPanel = panelName;

        // Load panel data
        switch(panelName) {
            case 'dashboard':
                this.loadDashboard();
                break;
            case 'students':
                this.loadStudents();
                break;
            case 'certificates':
                this.loadCertificates();
                break;
            case 'marksheets':
                this.loadMarksheets();
                break;
            case 'staff':
                this.loadStaff();
                break;
        }
    }

    // Dashboard methods
    loadDashboard() {
        // Update stats
        document.getElementById('totalStudents').textContent = this.students.length;
        document.getElementById('totalStaff').textContent = this.staff.length;
        document.getElementById('totalCertificates').textContent = this.certificates.length;
        document.getElementById('totalClasses').textContent = '12'; // Static for demo
    }

    // Student methods
    loadStudents() {
        this.renderStudentsTable();
        this.populateStudentDropdowns();
    }

    renderStudentsTable(studentsToRender = null) {
        const tableBody = document.getElementById('studentsTableBody');
        if (!tableBody) return;

        const students = studentsToRender || this.students;
        tableBody.innerHTML = '';

        students.forEach(student => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${student.id}</td>
                <td>${student.name}</td>
                <td>${student.class}</td>
                <td>${student.section}</td>
                <td>${student.rollNumber}</td>
                <td>${student.email || '-'}</td>
                <td>
                    <button class="btn btn--secondary btn--sm" onclick="erp.editStudent('${student.id}')">Edit</button>
                    <button class="btn btn--error btn--sm" onclick="erp.deleteStudent('${student.id}')">Delete</button>
                </td>
            `;
            tableBody.appendChild(row);
        });
    }

    showStudentForm(studentId = null) {
        const form = document.getElementById('studentForm');
        const formTitle = document.getElementById('studentFormTitle');

        if (!form) return;

        form.classList.remove('hidden');
        document.getElementById('studentsList').style.marginTop = '2rem';

        if (studentId) {
            // Edit mode
            this.isEditMode = true;
            this.editingId = studentId;
            formTitle.textContent = 'Edit Student';

            const student = this.students.find(s => s.id === studentId);
            if (student) {
                document.getElementById('studentName').value = student.name;
                document.getElementById('studentId').value = student.id;
                document.getElementById('studentClass').value = student.class;
                document.getElementById('studentSection').value = student.section;
                document.getElementById('studentRoll').value = student.rollNumber;
                document.getElementById('studentEmail').value = student.email || '';
                document.getElementById('studentPhone').value = student.phone || '';
                document.getElementById('studentAddress').value = student.address || '';
                document.getElementById('guardianName').value = student.guardianName || '';
                document.getElementById('guardianPhone').value = student.guardianPhone || '';
                document.getElementById('admissionDate').value = student.admissionDate || '';
            }
        } else {
            // Add mode
            this.isEditMode = false;
            this.editingId = null;
            formTitle.textContent = 'Add New Student';
            document.getElementById('studentFormElement').reset();

            // Generate new student ID
            const maxId = this.students.length > 0 ? 
                Math.max(...this.students.map(s => parseInt(s.id.replace('STU', '')))) : 0;
            document.getElementById('studentId').value = 'STU' + String(maxId + 1).padStart(3, '0');
        }
    }

    hideStudentForm() {
        const form = document.getElementById('studentForm');
        if (form) {
            form.classList.add('hidden');
            this.isEditMode = false;
            this.editingId = null;
        }
    }

    async handleStudentSubmit(e) {
        e.preventDefault();

        const studentData = {
            id: document.getElementById('studentId').value,
            name: document.getElementById('studentName').value,
            class: document.getElementById('studentClass').value,
            section: document.getElementById('studentSection').value,
            rollNumber: document.getElementById('studentRoll').value,
            email: document.getElementById('studentEmail').value,
            phone: document.getElementById('studentPhone').value,
            address: document.getElementById('studentAddress').value,
            guardianName: document.getElementById('guardianName').value,
            guardianPhone: document.getElementById('guardianPhone').value,
            admissionDate: document.getElementById('admissionDate').value
        };

        try {
            if (this.isEditMode) {
                // Update existing student
                const index = this.students.findIndex(s => s.id === this.editingId);
                if (index !== -1) {
                    this.students[index] = { ...this.students[index], ...studentData };
                }

                // Firebase update (uncomment when configured)
                // await updateDoc(doc(db, 'students', this.editingId), studentData);

                this.showToast('Student updated successfully!', 'success');
            } else {
                // Add new student
                this.students.push(studentData);

                // Firebase add (uncomment when configured)
                // await addDoc(collection(db, 'students'), studentData);

                this.showToast('Student added successfully!', 'success');
            }

            this.hideStudentForm();
            this.renderStudentsTable();
            this.populateStudentDropdowns();
        } catch (error) {
            console.error('Student save error:', error);
            this.showToast('Failed to save student', 'error');
        }
    }

    editStudent(studentId) {
        this.showStudentForm(studentId);
    }

    async deleteStudent(studentId) {
        if (await this.showConfirm('Are you sure you want to delete this student?')) {
            try {
                this.students = this.students.filter(s => s.id !== studentId);

                // Firebase delete (uncomment when configured)
                // await deleteDoc(doc(db, 'students', studentId));

                this.renderStudentsTable();
                this.populateStudentDropdowns();
                this.showToast('Student deleted successfully!', 'success');
            } catch (error) {
                console.error('Student delete error:', error);
                this.showToast('Failed to delete student', 'error');
            }
        }
    }

    searchStudents(query) {
        if (!query.trim()) {
            this.renderStudentsTable();
            return;
        }

        const filteredStudents = this.students.filter(student => 
            student.name.toLowerCase().includes(query.toLowerCase()) ||
            student.id.toLowerCase().includes(query.toLowerCase()) ||
            student.class.toLowerCase().includes(query.toLowerCase()) ||
            student.section.toLowerCase().includes(query.toLowerCase())
        );

        this.renderStudentsTable(filteredStudents);
    }

    populateStudentDropdowns() {
        const dropdowns = ['certificateStudent', 'marksStudent', 'marksheetStudent'];

        dropdowns.forEach(dropdownId => {
            const dropdown = document.getElementById(dropdownId);
            if (dropdown) {
                dropdown.innerHTML = '<option value="">Select Student</option>';
                this.students.forEach(student => {
                    const option = document.createElement('option');
                    option.value = student.id;
                    option.textContent = `${student.name} (${student.class} - ${student.section})`;
                    dropdown.appendChild(option);
                });
            }
        });
    }

    // Staff methods (similar pattern to students)
    loadStaff() {
        this.renderStaffTable();
    }

    renderStaffTable(staffToRender = null) {
        const tableBody = document.getElementById('staffTableBody');
        if (!tableBody) return;

        const staff = staffToRender || this.staff;
        tableBody.innerHTML = '';

        staff.forEach(member => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${member.id}</td>
                <td>${member.name}</td>
                <td>${member.department}</td>
                <td>${member.position}</td>
                <td>${member.email}</td>
                <td>${member.phone || '-'}</td>
                <td>
                    <button class="btn btn--secondary btn--sm" onclick="erp.editStaff('${member.id}')">Edit</button>
                    <button class="btn btn--error btn--sm" onclick="erp.deleteStaff('${member.id}')">Delete</button>
                </td>
            `;
            tableBody.appendChild(row);
        });
    }

    showStaffForm(staffId = null) {
        const form = document.getElementById('staffForm');
        const formTitle = document.getElementById('staffFormTitle');

        if (!form) return;

        form.classList.remove('hidden');

        if (staffId) {
            this.isEditMode = true;
            this.editingId = staffId;
            formTitle.textContent = 'Edit Staff Member';

            const staff = this.staff.find(s => s.id === staffId);
            if (staff) {
                Object.keys(staff).forEach(key => {
                    const element = document.getElementById('staff' + key.charAt(0).toUpperCase() + key.slice(1));
                    if (element) {
                        element.value = staff[key] || '';
                    }
                });
                document.getElementById('staffId').value = staff.id;
                document.getElementById('joiningDate').value = staff.joiningDate || '';
                document.getElementById('staffQualification').value = staff.qualification || '';
                document.getElementById('staffSalary').value = staff.salary || '';
            }
        } else {
            this.isEditMode = false;
            this.editingId = null;
            formTitle.textContent = 'Add Staff Member';
            document.getElementById('staffFormElement').reset();

            const maxId = this.staff.length > 0 ? 
                Math.max(...this.staff.map(s => parseInt(s.id.replace('STAFF', '')))) : 0;
            document.getElementById('staffId').value = 'STAFF' + String(maxId + 1).padStart(3, '0');
        }
    }

    hideStaffForm() {
        const form = document.getElementById('staffForm');
        if (form) {
            form.classList.add('hidden');
            this.isEditMode = false;
            this.editingId = null;
        }
    }

    async handleStaffSubmit(e) {
        e.preventDefault();

        const staffData = {
            id: document.getElementById('staffId').value,
            name: document.getElementById('staffName').value,
            department: document.getElementById('staffDepartment').value,
            position: document.getElementById('staffPosition').value,
            email: document.getElementById('staffEmail').value,
            phone: document.getElementById('staffPhone').value,
            address: document.getElementById('staffAddress').value,
            joiningDate: document.getElementById('joiningDate').value,
            qualification: document.getElementById('staffQualification').value,
            salary: parseFloat(document.getElementById('staffSalary').value) || 0
        };

        try {
            if (this.isEditMode) {
                const index = this.staff.findIndex(s => s.id === this.editingId);
                if (index !== -1) {
                    this.staff[index] = { ...this.staff[index], ...staffData };
                }
                this.showToast('Staff updated successfully!', 'success');
            } else {
                this.staff.push(staffData);
                this.showToast('Staff added successfully!', 'success');
            }

            this.hideStaffForm();
            this.renderStaffTable();
        } catch (error) {
            console.error('Staff save error:', error);
            this.showToast('Failed to save staff member', 'error');
        }
    }

    editStaff(staffId) {
        this.showStaffForm(staffId);
    }

    async deleteStaff(staffId) {
        if (await this.showConfirm('Are you sure you want to delete this staff member?')) {
            try {
                this.staff = this.staff.filter(s => s.id !== staffId);
                this.renderStaffTable();
                this.showToast('Staff deleted successfully!', 'success');
            } catch (error) {
                console.error('Staff delete error:', error);
                this.showToast('Failed to delete staff member', 'error');
            }
        }
    }

    searchStaff(query) {
        if (!query.trim()) {
            this.renderStaffTable();
            return;
        }

        const filteredStaff = this.staff.filter(staff => 
            staff.name.toLowerCase().includes(query.toLowerCase()) ||
            staff.id.toLowerCase().includes(query.toLowerCase()) ||
            staff.department.toLowerCase().includes(query.toLowerCase()) ||
            staff.position.toLowerCase().includes(query.toLowerCase())
        );

        this.renderStaffTable(filteredStaff);
    }

    // Certificate methods
    loadCertificates() {
        this.renderCertificatesTable();
        this.populateStudentDropdowns();
    }

    renderCertificatesTable() {
        const tableBody = document.getElementById('certificatesTableBody');
        if (!tableBody) return;

        tableBody.innerHTML = '';

        this.certificates.forEach(cert => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${cert.studentName}</td>
                <td>${cert.type}</td>
                <td>${cert.issueDate}</td>
                <td>
                    <button class="btn btn--secondary btn--sm" onclick="erp.viewCertificate('${cert.id}')">View</button>
                    <button class="btn btn--primary btn--sm" onclick="erp.printCertificate('${cert.id}')">Print</button>
                </td>
            `;
            tableBody.appendChild(row);
        });
    }

    showCertificateForm() {
        const form = document.getElementById('certificateForm');
        if (form) {
            form.classList.remove('hidden');
            document.getElementById('certificatePreview').classList.add('hidden');
        }
    }

    hideCertificateForm() {
        const form = document.getElementById('certificateForm');
        if (form) {
            form.classList.add('hidden');
        }
    }

    async handleCertificateSubmit(e) {
        e.preventDefault();

        const studentId = document.getElementById('certificateStudent').value;
        const student = this.students.find(s => s.id === studentId);

        if (!student) {
            this.showToast('Please select a student', 'error');
            return;
        }

        const certificateData = {
            id: 'CERT' + String(this.certificates.length + 1).padStart(3, '0'),
            studentId: studentId,
            studentName: student.name,
            type: document.getElementById('certificateType').value,
            description: document.getElementById('certificateDescription').value,
            issueDate: document.getElementById('certificateDate').value
        };

        try {
            this.certificates.push(certificateData);

            // Show preview
            this.showCertificatePreview(certificateData);
            this.hideCertificateForm();
            this.renderCertificatesTable();

            this.showToast('Certificate generated successfully!', 'success');
        } catch (error) {
            console.error('Certificate generation error:', error);
            this.showToast('Failed to generate certificate', 'error');
        }
    }

    showCertificatePreview(certificate) {
        const preview = document.getElementById('certificatePreview');
        if (!preview) return;

        document.getElementById('certType').textContent = certificate.type;
        document.getElementById('certStudentName').textContent = certificate.studentName;
        document.getElementById('certDescription').textContent = certificate.description || 'Outstanding achievement';
        document.getElementById('certDate').textContent = certificate.issueDate;

        preview.classList.remove('hidden');
    }

    printCertificate() {
        window.print();
    }

    downloadCertificate() {
        this.showToast('PDF download functionality would be implemented with a library like jsPDF', 'info');
    }

    // Marksheet methods
    loadMarksheets() {
        this.renderMarksTable();
        this.populateStudentDropdowns();
    }

    renderMarksTable() {
        const tableBody = document.getElementById('marksTableBody');
        if (!tableBody) return;

        tableBody.innerHTML = '';

        this.marks.forEach(mark => {
            const student = this.students.find(s => s.id === mark.studentId);
            const studentName = student ? student.name : 'Unknown';

            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${studentName}</td>
                <td>${mark.subject}</td>
                <td>${mark.marks}/${mark.totalMarks}</td>
                <td>${mark.grade}</td>
                <td>${mark.term}</td>
                <td>
                    <button class="btn btn--secondary btn--sm" onclick="erp.editMarks('${mark.id}')">Edit</button>
                    <button class="btn btn--error btn--sm" onclick="erp.deleteMarks('${mark.id}')">Delete</button>
                </td>
            `;
            tableBody.appendChild(row);
        });
    }

    showMarksForm() {
        const form = document.getElementById('marksForm');
        if (form) {
            form.classList.remove('hidden');
        }
    }

    hideMarksForm() {
        const form = document.getElementById('marksForm');
        if (form) {
            form.classList.add('hidden');
        }
    }

    async handleMarksSubmit(e) {
        e.preventDefault();

        const marksData = {
            id: 'MARK' + String(this.marks.length + 1).padStart(3, '0'),
            studentId: document.getElementById('marksStudent').value,
            subject: document.getElementById('marksSubject').value,
            marks: parseInt(document.getElementById('marksObtained').value),
            totalMarks: parseInt(document.getElementById('totalMarks').value),
            term: document.getElementById('examTerm').value
        };

        // Calculate grade
        const percentage = (marksData.marks / marksData.totalMarks) * 100;
        if (percentage >= 90) marksData.grade = 'A+';
        else if (percentage >= 80) marksData.grade = 'A';
        else if (percentage >= 70) marksData.grade = 'B+';
        else if (percentage >= 60) marksData.grade = 'B';
        else if (percentage >= 50) marksData.grade = 'C';
        else marksData.grade = 'F';

        try {
            this.marks.push(marksData);
            this.hideMarksForm();
            this.renderMarksTable();

            // Reset form
            document.getElementById('marksFormElement').reset();

            this.showToast('Marks added successfully!', 'success');
        } catch (error) {
            console.error('Marks save error:', error);
            this.showToast('Failed to save marks', 'error');
        }
    }

    showMarksheetGenerator() {
        const form = document.getElementById('marksheetGenerator');
        if (form) {
            form.classList.remove('hidden');
            document.getElementById('marksheetPreview').classList.add('hidden');
        }
    }

    hideMarksheetGenerator() {
        const form = document.getElementById('marksheetGenerator');
        if (form) {
            form.classList.add('hidden');
        }
    }

    async handleMarksheetSubmit(e) {
        e.preventDefault();

        const studentId = document.getElementById('marksheetStudent').value;
        const term = document.getElementById('marksheetTerm').value;

        const student = this.students.find(s => s.id === studentId);
        const studentMarks = this.marks.filter(m => m.studentId === studentId && m.term === term);

        if (!student) {
            this.showToast('Please select a student', 'error');
            return;
        }

        if (studentMarks.length === 0) {
            this.showToast('No marks found for selected student and term', 'error');
            return;
        }

        this.showMarksheetPreview(student, studentMarks, term);
        this.hideMarksheetGenerator();
    }

    showMarksheetPreview(student, marks, term) {
        const preview = document.getElementById('marksheetPreview');
        if (!preview) return;

        // Update student info
        document.getElementById('marksheetStudentName').textContent = student.name;
        document.getElementById('marksheetClass').textContent = student.class;
        document.getElementById('marksheetRoll').textContent = student.rollNumber;
        document.getElementById('marksheetTermName').textContent = term;

        // Update marks table
        const marksBody = document.getElementById('marksheetMarksBody');
        if (marksBody) {
            marksBody.innerHTML = '';

            let totalObtained = 0;
            let grandTotal = 0;

            marks.forEach(mark => {
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${mark.subject}</td>
                    <td>${mark.marks}</td>
                    <td>${mark.totalMarks}</td>
                    <td>${mark.grade}</td>
                `;
                marksBody.appendChild(row);

                totalObtained += mark.marks;
                grandTotal += mark.totalMarks;
            });

            // Update totals
            document.getElementById('totalObtained').textContent = totalObtained;
            document.getElementById('grandTotal').textContent = grandTotal;

            // Calculate overall grade
            const percentage = (totalObtained / grandTotal) * 100;
            let overallGrade;
            if (percentage >= 90) overallGrade = 'A+';
            else if (percentage >= 80) overallGrade = 'A';
            else if (percentage >= 70) overallGrade = 'B+';
            else if (percentage >= 60) overallGrade = 'B';
            else if (percentage >= 50) overallGrade = 'C';
            else overallGrade = 'F';

            document.getElementById('overallGrade').textContent = overallGrade;
        }

        preview.classList.remove('hidden');
    }

    printMarksheet() {
        window.print();
    }

    downloadMarksheet() {
        this.showToast('PDF download functionality would be implemented with a library like jsPDF', 'info');
    }

    // Utility methods
    showToast(message, type = 'success') {
        const toast = document.getElementById('toast');
        const toastMessage = document.getElementById('toastMessage');

        if (toast && toastMessage) {
            toastMessage.textContent = message;
            toast.className = `toast show ${type}`;

            // Hide after 3 seconds
            setTimeout(() => {
                toast.classList.remove('show');
            }, 3000);
        }
    }

    showConfirm(message) {
        return new Promise((resolve) => {
            const modal = document.getElementById('confirmModal');
            const confirmMessage = document.getElementById('confirmMessage');
            const confirmYes = document.getElementById('confirmYes');
            const confirmNo = document.getElementById('confirmNo');

            if (modal && confirmMessage) {
                confirmMessage.textContent = message;
                modal.classList.remove('hidden');

                const handleYes = () => {
                    modal.classList.add('hidden');
                    resolve(true);
                    cleanup();
                };

                const handleNo = () => {
                    modal.classList.add('hidden');
                    resolve(false);
                    cleanup();
                };

                const cleanup = () => {
                    confirmYes.removeEventListener('click', handleYes);
                    confirmNo.removeEventListener('click', handleNo);
                };

                confirmYes.addEventListener('click', handleYes);
                confirmNo.addEventListener('click', handleNo);
            } else {
                resolve(confirm(message));
            }
        });
    }

    // Generate unique ID
    generateId(prefix = 'ID') {
        return prefix + Date.now() + Math.random().toString(36).substr(2, 5);
    }

    // Calculate grade from percentage
    calculateGrade(percentage) {
        if (percentage >= 90) return 'A+';
        if (percentage >= 80) return 'A';
        if (percentage >= 70) return 'B+';
        if (percentage >= 60) return 'B';
        if (percentage >= 50) return 'C';
        if (percentage >= 40) return 'D';
        return 'F';
    }

    // Format date
    formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    }

    // Export data (placeholder for future implementation)
    exportData(format = 'csv') {
        this.showToast(`Export to ${format.toUpperCase()} functionality would be implemented`, 'info');
    }

    // Import data (placeholder for future implementation)
    importData(file) {
        this.showToast('Import functionality would be implemented with file parsing', 'info');
    }

    // Firebase data operations (uncomment when Firebase is configured)
    /*
    async saveToFirebase(collection, data) {
        try {
            await addDoc(collection(db, collection), data);
            return true;
        } catch (error) {
            console.error('Firebase save error:', error);
            return false;
        }
    }

    async loadFromFirebase(collection) {
        try {
            const querySnapshot = await getDocs(collection(db, collection));
            const data = [];
            querySnapshot.forEach((doc) => {
                data.push({ id: doc.id, ...doc.data() });
            });
            return data;
        } catch (error) {
            console.error('Firebase load error:', error);
            return [];
        }
    }

    async updateInFirebase(collection, id, data) {
        try {
            await updateDoc(doc(db, collection, id), data);
            return true;
        } catch (error) {
            console.error('Firebase update error:', error);
            return false;
        }
    }

    async deleteFromFirebase(collection, id) {
        try {
            await deleteDoc(doc(db, collection, id));
            return true;
        } catch (error) {
            console.error('Firebase delete error:', error);
            return false;
        }
    }
    */
}

// Initialize the ERP system when DOM is loaded
let erp;

document.addEventListener('DOMContentLoaded', function() {
    erp = new SchoolERP();
});

// Toast close functionality
document.addEventListener('click', function(e) {
    if (e.target.id === 'toastClose') {
        document.getElementById('toast').classList.remove('show');
    }
});

// Handle small button styles
const style = document.createElement('style');
style.textContent = `
    .btn--sm {
        padding: 0.375rem 0.75rem;
        font-size: 0.75rem;
        margin-right: 0.25rem;
    }
`;
document.head.appendChild(style);