const students = [
  { name: 'Aa?ya Khanam', rollNo: '25ESKCS001', branch: 'CSE', section: 'CSE-A', projectName: 'Campus Event Management System' },
  { name: 'Aajad Kumar', rollNo: '25ESKCS002', branch: 'CSE', section: 'CSE-A', projectName: 'Multi-Step Registration Form' },
  { name: 'Aakash Tailor', rollNo: '25ESKCS003', branch: 'CSE', section: 'CSE-A', projectName: 'AI Interview Question Generator' },
  { name: 'Aanvi Dad', rollNo: '25ESKCS004', branch: 'CSE', section: 'CSE-A', projectName: 'Recipe Finder App' },
  { name: 'Aanya Varkey', rollNo: '25ESKCS005', branch: 'CSE', section: 'CSE-A', projectName: 'Student Result Viewer' },
  { name: 'Aarchi Joshi', rollNo: '25ESKCS006', branch: 'CSE', section: 'CSE-A', projectName: 'Parking Slot Booking Demo' },
  { name: 'Aarush Mundra', rollNo: '25ESKCS007', branch: 'CSE', section: 'CSE-A', projectName: 'BMI Calculator with Health Tips' },
  { name: 'Aashita Singh', rollNo: '25ESKCS008', branch: 'CSE', section: 'CSE-A', projectName: 'AI Grammar Correction Tool' },
  { name: 'Aastha Gupta', rollNo: '25ESKCS009', branch: 'CSE', section: 'CSE-A', projectName: 'Real-Time Form Validation App' },
  { name: 'Aayush Kumar Garg', rollNo: '25ESKCS010', branch: 'CSE', section: 'CSE-A', projectName: 'Certificate Verification Page' },
  { name: 'Abhay Singh Bhati', rollNo: '25ESKCS011', branch: 'CSE', section: 'CSE-A', projectName: 'To-Do List with Categories' },
  { name: 'Abhibhavya Gupta', rollNo: '25ESKCS012', branch: 'CSE', section: 'CSE-A', projectName: 'Password Strength Checker' },
  { name: 'Abhinav Sharma', rollNo: '25ESKCS013', branch: 'CSE', section: 'CSE-A', projectName: 'Attendance Tracker' },
  { name: 'Abhishek Meena', rollNo: '25ESKCS014', branch: 'CSE', section: 'CSE-A', projectName: 'Internship Task Tracker' },
  { name: 'Adarsh Kumar', rollNo: '25ESKCS015', branch: 'CSE', section: 'CSE-A', projectName: 'Blood Donor Finder' },
  { name: 'Adish Singhal', rollNo: '25ESKCS016', branch: 'CSE', section: 'CSE-A', projectName: 'Loan EMI Calculator' },
  { name: 'Aditya Jangid', rollNo: '25ESKCS017', branch: 'CSE', section: 'CSE-A', projectName: 'Project Submission Portal' },
  { name: 'Aditya Sharma', rollNo: '25ESKCS018', branch: 'CSE', section: 'CSE-A', projectName: 'AI Study Notes Generator' },
  { name: 'Aditya Verma', rollNo: '25ESKCS019', branch: 'CSE', section: 'CSE-A', projectName: 'AI Quiz Generator' },
  { name: 'Akansha Agrawal', rollNo: '25ESKCS020', branch: 'CSE', section: 'CSE-A', projectName: 'AI FAQ Generator' },
  { name: 'Akshat Pandey', rollNo: '25ESKCS021', branch: 'CSE', section: 'CSE-A', projectName: 'AI Career Roadmap Generator' },
  { name: 'Akshay Pratap Sain', rollNo: '25ESKCS022', branch: 'CSE', section: 'CSE-A', projectName: 'Email Format Validator' },
  { name: 'Aman Kumar Karodiwal', rollNo: '25ESKCS024', branch: 'CSE', section: 'CSE-A', projectName: 'Student Portfolio Builder' },
  { name: 'Aman Shringi', rollNo: '25ESKCS025', branch: 'CSE', section: 'CSE-A', projectName: 'Weather Information App' },
  { name: 'Aman Singh', rollNo: '25ESKCS026', branch: 'CSE', section: 'CSE-A', projectName: 'Smart Event Landing Page' },
  { name: 'Amandeep Singh Rathore', rollNo: '25ESKCS027', branch: 'CSE', section: 'CSE-A', projectName: 'Typing Speed Test' },
  { name: 'Amit Sharma', rollNo: '25ESKCS028', branch: 'CSE', section: 'CSE-A', projectName: 'AI Product Description Generator' },
  { name: 'Anant Vijay', rollNo: '25ESKCS029', branch: 'CSE', section: 'CSE-A', projectName: 'Support Ticket System' },
  { name: 'Ananya Sharma', rollNo: '25ESKCS030', branch: 'CSE', section: 'CSE-A', projectName: 'Student Directory Management' },
  { name: 'Anavi Goyal', rollNo: '25ESKCS031', branch: 'CSE', section: 'CSE-A', projectName: 'Club Membership Management' },
  { name: 'Anish Saini', rollNo: '25ESKCS032', branch: 'CSE', section: 'CSE-A', projectName: 'Lost and Found Portal' },
  { name: 'Ankit Bijarniya', rollNo: '25ESKCS033', branch: 'CSE', section: 'CSE-A', projectName: 'Quiz App with Timer' },
  { name: 'Anmol Jain', rollNo: '25ESKCS034', branch: 'CSE', section: 'CSE-A', projectName: 'Dynamic FAQ Help Center' },
  { name: 'Anmol Somani', rollNo: '25ESKCS035', branch: 'CSE', section: 'CSE-A', projectName: 'Event Countdown and Seat Counter' },
  { name: 'Anmol Tayal', rollNo: '25ESKCS036', branch: 'CSE', section: 'CSE-A', projectName: 'Notes App with Tags' },
  { name: 'Ansh Jain', rollNo: '25ESKCS037', branch: 'CSE', section: 'CSE-A', projectName: 'AI Social Media Caption Generator' },
  { name: 'Ansh Sharma', rollNo: '25ESKCS038', branch: 'CSE', section: 'CSE-A', projectName: 'Time Zone Converter' },
  { name: 'Anshu Mangal', rollNo: '25ESKCS039', branch: 'CSE', section: 'CSE-A', projectName: 'Personal Expense Tracker' },
  { name: 'Anshul Sharma', rollNo: '25ESKCS040', branch: 'CSE', section: 'CSE-A', projectName: 'Currency Converter' },
  { name: 'Antima Gupta', rollNo: '25ESKCS041', branch: 'CSE', section: 'CSE-A', projectName: 'Appointment Booking System' },
  { name: 'Anubhav Sharma', rollNo: '25ESKCS042', branch: 'CSE', section: 'CSE-A', projectName: 'AJAX CRUD Contact Manager' },
  { name: 'Anuj Gupta', rollNo: '25ESKCS043', branch: 'CSE', section: 'CSE-A', projectName: 'Mini CRM / Lead Tracker' },
  { name: 'Anuj Pancholi', rollNo: '25ESKCS044', branch: 'CSE', section: 'CSE-A', projectName: 'Pincode Information Finder' },
  { name: 'Anushka', rollNo: '25ESKCS045', branch: 'CSE', section: 'CSE-A', projectName: 'QR Code Generator' },
  { name: 'Anushka Sharma', rollNo: '25ESKCS046', branch: 'CSE', section: 'CSE-A', projectName: 'Library Book Issue Tracker' },
  { name: 'Archit Bagra', rollNo: '25ESKCS047', branch: 'CSE', section: 'CSE-A', projectName: 'Public Holiday Calendar' },
  { name: 'Arihant Jain', rollNo: '25ESKCS048', branch: 'CSE', section: 'CSE-A', projectName: 'Bookmark Manager' },
  { name: 'Aryan Kabra', rollNo: '25ESKCS049', branch: 'CSE', section: 'CSE-A', projectName: 'Random Quote Generator' },
  { name: 'Aryan Kumar', rollNo: '25ESKCS050', branch: 'CSE', section: 'CSE-A', projectName: 'AI Resume Feedback Helper' },
  { name: 'Manish Ahuja',rollNo: '25ESKCX048', branch: 'DS', section: 'DS-A', projectName: 'Live Student Search'}
];

const searchInput = document.getElementById('searchInput');
const clearBtn = document.getElementById('clearBtn');
const studentList = document.getElementById('studentList');
const resultCount = document.getElementById('resultCount');
const chipGroup = document.getElementById('chipGroup');
const accessGate = document.getElementById('accessGate');
const pageShell = document.getElementById('pageShell');
const accessInput = document.getElementById('accessIdInput');
const accessBtn = document.getElementById('accessBtn');
const accessMessage = document.getElementById('accessMessage');
const themeToggle = document.getElementById('themeToggle');
const mobileToggle = document.getElementById('mobileToggle');
const navLinks = document.getElementById('navLinks');

const departments = ['All', ...new Set(students.map((student) => student.branch))];
let activeDepartment = 'All';

function isValidAccessId(value) {
  return /^KESHAV(10[1-9]|1[1-9]\d|200)$/.test(value.trim().toUpperCase());
}

function unlockPortal() {
  accessGate.style.display = 'none';
  pageShell.classList.remove('locked');
}

function handleAccess() {
  const value = accessInput.value.trim().toUpperCase();
  if (isValidAccessId(value)) {
    unlockPortal();
    accessMessage.textContent = `Access granted for ${value}`;
    accessMessage.style.color = '#0f766e';
  } else {
    accessMessage.textContent = 'Invalid ID. Use KESHAV101 to KESHAV200.';
    accessMessage.style.color = '#dc2626';
  }
}

function renderChips() {
  chipGroup.innerHTML = departments
    .map((department) => `<button class="chip ${department === activeDepartment ? 'active' : ''}" data-department="${department}">${department}</button>`)
    .join('');
}

function renderStudents() {
  const keyword = searchInput.value.trim().toLowerCase();
  const filteredStudents = students.filter((student) => {
    const matchesDepartment = activeDepartment === 'All' || student.branch === activeDepartment;
    const matchesSearch = [student.name, student.rollNo, student.branch, student.section, student.projectName]
      .join(' ')
      .toLowerCase()
      .includes(keyword);

    return matchesDepartment && matchesSearch;
  });

  studentList.innerHTML = '';

  if (filteredStudents.length === 0) {
    studentList.innerHTML = '<div class="empty-state">No students match your search yet. Try another keyword or department.</div>';
    resultCount.textContent = 'Showing 0 students';
    return;
  }

  resultCount.textContent = `Showing ${filteredStudents.length} student${filteredStudents.length > 1 ? 's' : ''}`;

  const fragment = document.createDocumentFragment();

  filteredStudents.forEach((student) => {
    const card = document.createElement('article');
    card.className = 'student-card';
    card.innerHTML = `
      <div>
        <h3>${student.name}</h3>
        <div class="meta">${student.rollNo}</div>
        <div class="meta">${student.branch} • ${student.section}</div>
        <div class="meta">Project: ${student.projectName}</div>
      </div>
      <div class="badge">${student.branch}</div>
    `;
    fragment.appendChild(card);
  });

  studentList.appendChild(fragment);
}

function animateCounters() {
  document.querySelectorAll('[data-target]').forEach((counter) => {
    const target = Number(counter.getAttribute('data-target'));
    const duration = 1400;
    const startTime = performance.now();

    const step = (currentTime) => {
      const progress = Math.min((currentTime - startTime) / duration, 1);
      const value = Math.floor(progress * target);
      counter.textContent = `${value}${target === 100 ? '%' : ''}`;
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };

    requestAnimationFrame(step);
  });
}

function revealOnScroll() {
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.2 });

  reveals.forEach((item) => observer.observe(item));
}

function setupTheme() {
  const savedTheme = localStorage.getItem('skit-theme') || 'dark';
  document.body.setAttribute('data-theme', savedTheme);
  themeToggle.textContent = savedTheme === 'dark' ? '☀️' : '🌙';
}

function toggleTheme() {
  const currentTheme = document.body.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  document.body.setAttribute('data-theme', currentTheme);
  localStorage.setItem('skit-theme', currentTheme);
  themeToggle.textContent = currentTheme === 'dark' ? '☀️' : '🌙';
}

searchInput.addEventListener('input', renderStudents);
clearBtn.addEventListener('click', () => {
  searchInput.value = '';
  renderStudents();
});

accessBtn.addEventListener('click', handleAccess);
accessInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    handleAccess();
  }
});

chipGroup.addEventListener('click', (event) => {
  const button = event.target.closest('.chip');
  if (!button) return;
  activeDepartment = button.getAttribute('data-department');
  renderChips();
  renderStudents();
});

themeToggle.addEventListener('click', toggleTheme);
mobileToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

renderChips();
renderStudents();
revealOnScroll();
animateCounters();
setupTheme();
