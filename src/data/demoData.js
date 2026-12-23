export const DEMO_USERS = [
  {
    id: "stu-101",
    name: "Shilpi Das",
    initials: "SD",
    email: "shilpi.das@campusconnect.edu",
    password: "password123",
    role: "student",
    college: "Techno International New Town",
    university: "Maulana Abul Kalam Azad University of Technology (MAKAUT)",
    department: "Information Technology",
    course: "B.Tech",
    year: "2nd Year",
    semester: "3rd Semester",
    location: "West Bengal, India",
    rollNumber: "[ MAKAUT Roll No. Placeholder ]",
    cgpa: 8.9,
  },
  {
    id: "fac-201",
    name: "Dr. Meera Krishnan",
    email: "faculty@campusconnect.edu",
    password: "password123",
    role: "faculty",
    department: "Computer Science & Engineering",
    designation: "Associate Professor",
    employeeId: "FAC-118",
  },
  {
    id: "adm-001",
    name: "Rajesh Verma",
    email: "admin@campusconnect.edu",
    password: "password123",
    role: "admin",
    department: "Central Administration",
    designation: "System Administrator",
    employeeId: "ADM-001",
  },
];

export const INITIAL_ATTENDANCE = [
  { id: "att-1", subject: "Data Structures & Algorithms", code: "CS301", attended: 38, total: 42 },
  { id: "att-2", subject: "Operating Systems", code: "CS302", attended: 31, total: 40 },
  { id: "att-3", subject: "Database Management Systems", code: "CS303", attended: 34, total: 38 },
  { id: "att-4", subject: "Computer Networks", code: "CS304", attended: 24, total: 35 },
  { id: "att-5", subject: "Machine Learning", code: "CS305", attended: 36, total: 40 },
];

export const INITIAL_ASSIGNMENTS = [
  {
    id: "asg-1",
    title: "Implement Trie & Min-Heap Autocomplete",
    subject: "Data Structures & Algorithms",
    dueDate: "2026-12-28",
    status: "Pending",
    description: "Build a prefix autocomplete engine with edit-distance spell ranking.",
    submissionText: "",
    feedback: "",
  },
  {
    id: "asg-2",
    title: "CPU Scheduling Simulator",
    subject: "Operating Systems",
    dueDate: "2026-12-30",
    status: "Submitted",
    description: "Compare FCFS, SJF, and Round Robin scheduling algorithms.",
    submissionText: "Submitted GitHub repository & report PDF.",
    feedback: "Well-structured analysis. Great turnaround time comparison.",
  },
  {
    id: "asg-3",
    title: "ER Diagram & Normalization Lab",
    subject: "Database Management Systems",
    dueDate: "2027-01-04",
    status: "Pending",
    description: "Normalize the university schema up to BCNF and write SQL queries.",
    submissionText: "",
    feedback: "",
  },
];

export const INITIAL_MATERIALS = [
  {
    id: "mat-1",
    title: "Trees, Tries & Heaps — Lecture Notes",
    subject: "Data Structures & Algorithms",
    uploadedBy: "Dr. Meera Krishnan",
    date: "2026-12-15",
    type: "PDF",
    summary:
      "Covers prefix trees (Tries), binary heaps, priority queues, and O(log n) insertion/extraction.",
  },
  {
    id: "mat-2",
    title: "Deadlocks & Banker's Algorithm",
    subject: "Operating Systems",
    uploadedBy: "Dr. Meera Krishnan",
    date: "2026-12-18",
    type: "Slides",
    summary:
      "Explains Coffman conditions, resource allocation graphs, and safe-state detection.",
  },
  {
    id: "mat-3",
    title: "TCP/IP & Congestion Control",
    subject: "Computer Networks",
    uploadedBy: "Prof. Arjun Nair",
    date: "2026-12-20",
    type: "PDF",
    summary:
      "Details three-way handshake, sliding window protocol, and AIMD congestion avoidance.",
  },
];

export const INITIAL_TIMETABLE = [
  { day: "Monday", time: "09:00 - 10:00", subject: "Data Structures & Algorithms", room: "LH-201", faculty: "Dr. Meera Krishnan" },
  { day: "Monday", time: "10:15 - 11:15", subject: "Operating Systems", room: "LH-104", faculty: "Dr. Meera Krishnan" },
  { day: "Tuesday", time: "09:00 - 10:00", subject: "Database Management Systems", room: "CS-Lab 2", faculty: "Prof. S. Iyer" },
  { day: "Wednesday", time: "11:30 - 12:30", subject: "Computer Networks", room: "LH-302", faculty: "Prof. Arjun Nair" },
  { day: "Thursday", time: "14:00 - 16:00", subject: "Machine Learning Lab", room: "AI-Lab 1", faculty: "Dr. K. Rao" },
  { day: "Friday", time: "10:15 - 11:15", subject: "Data Structures & Algorithms", room: "LH-201", faculty: "Dr. Meera Krishnan" },
];

export const INITIAL_EXAMS = [
  { id: "ex-1", subject: "Data Structures & Algorithms", date: "2027-01-12", time: "09:30 AM", hall: "Exam Hall A" },
  { id: "ex-2", subject: "Operating Systems", date: "2027-01-15", time: "09:30 AM", hall: "Exam Hall B" },
  { id: "ex-3", subject: "Database Management Systems", date: "2027-01-18", time: "01:30 PM", hall: "Exam Hall A" },
];

export const INITIAL_ANNOUNCEMENTS = [
  {
    id: "ann-1",
    title: "End-Semester Examination Schedule Published",
    author: "Controller of Examinations",
    date: "2026-12-21",
    category: "Academic",
    content: "The final timetable for Jan 2027 examinations is now available in the Timetable & Exams section.",
  },
  {
    id: "ann-2",
    title: "AI & Web3 Hackathon Registration Open",
    author: "Innovation Cell",
    date: "2026-12-20",
    category: "Event",
    content: "Form teams of 2-4 students and register before Dec 31 to participate in the annual campus hackathon.",
  },
];

export const INITIAL_MESSAGES = [
  {
    id: "msg-1",
    sender: "Shilpi Das",
    role: "student",
    channel: "CS301 - DSA Forum",
    text: "Could someone clarify the time complexity of building a Trie from N words of length L?",
    time: "10:24 AM",
  },
  {
    id: "msg-2",
    sender: "Dr. Meera Krishnan",
    role: "faculty",
    channel: "CS301 - DSA Forum",
    text: "Building the Trie takes O(N * L) time since each character of every word is inserted once.",
    time: "10:31 AM",
  },
];

export const INITIAL_NOTIFICATIONS = [
  {
    id: "not-1",
    title: "Low Attendance Alert: Computer Networks",
    message: "Your attendance in CS304 is 68.6%, which is below the 75% threshold.",
    type: "warning",
    read: false,
    time: "2h ago",
  },
  {
    id: "not-2",
    title: "Assignment Deadline Approaching",
    message: "Implement Trie & Min-Heap Autocomplete is due on 2026-12-28.",
    type: "info",
    read: false,
    time: "5h ago",
  },
  {
    id: "not-3",
    title: "New Study Material Uploaded",
    message: "Dr. Meera Krishnan uploaded Trees, Tries & Heaps — Lecture Notes.",
    type: "success",
    read: true,
    time: "1d ago",
  },
];

export const INITIAL_LIBRARY_BOOKS = [
  { id: "lib-1", title: "Introduction to Algorithms (CLRS)", author: "Cormen, Leiserson, Rivest, Stein", category: "Algorithms", available: true },
  { id: "lib-2", title: "Operating System Concepts", author: "Abraham Silberschatz", category: "Systems", available: true },
  { id: "lib-3", title: "Database System Concepts", author: "Henry F. Korth", category: "Databases", available: false },
  { id: "lib-4", title: "Computer Networking: A Top-Down Approach", author: "Kurose & Ross", category: "Networks", available: true },
];

export const INITIAL_PLACEMENTS = [
  { id: "plc-1", company: "TCS Digital", role: "Software Engineer Intern", package: "7.0 LPA", deadline: "2027-01-20", status: "Open" },
  { id: "plc-2", company: "Cognizant GenC", role: "Full-Stack Trainee", package: "4.5 LPA", deadline: "2027-01-28", status: "Open" },
  { id: "plc-3", company: "Microsoft Explore", role: "2nd Year SWE Intern", package: "Stipend ₹80k/mo", deadline: "2027-02-05", status: "Open" },
];

export const INITIAL_FEES = [
  { id: "fee-1", title: "3rd Semester Tuition Fee", amount: 48500, dueDate: "2027-01-10", status: "Pending" },
  { id: "fee-2", title: "2nd Semester Tuition Fee", amount: 48500, dueDate: "2026-07-15", status: "Paid" },
];

export const INITIAL_GRIEVANCES = [
  { id: "grv-1", subject: "Library Wi-Fi Speed in Block B", category: "Infrastructure", status: "In Review", date: "2026-12-19" },
];

export const INITIAL_LOST_ITEMS = [
  {
    id: "lost-1",
    name: "Black Wildcraft Backpack",
    category: "Bags",
    colour: "Black",
    location: "Block B Cafeteria",
    date: "2026-12-21",
    description: "Black backpack with a silver zipper and a small blue keychain.",
    identifyingInfo: "Contains IT 3rd Sem notebook with Shilpi Das written inside.",
    reportedBy: "Shilpi Das",
    status: "Open",
    image: "",
  },
];

export const INITIAL_FOUND_ITEMS = [
  {
    id: "found-1",
    name: "Black Backpack",
    category: "Bags",
    colour: "Black",
    location: "Block B Cafeteria",
    date: "2026-12-21",
    description: "Found a black backpack near the corner table with a silver zipper.",
    reportedBy: "Dr. Meera Krishnan",
    status: "Open",
    image: "",
  },
];

export const INITIAL_CLAIMS = [];
