const getBaseUrl = () => {
  // Allow explicit override for deployments (Vercel, Netlify, etc.)
  if (typeof process !== 'undefined' && process.env && process.env.NEXT_PUBLIC_API_BASE) {
    return process.env.NEXT_PUBLIC_API_BASE.replace(/\/$/, '');
  }

  if (typeof window === 'undefined') {
    return 'http://localhost:5000/api';
  }

  const origin = window.location.origin;
  if (
    origin.includes('localhost') || 
    origin.includes('127.0.0.1') || 
    origin.includes('192.168.') || 
    origin.includes('10.') || 
    origin.includes('172.')
  ) {
    const urlWithoutPort = origin.replace(/:\d+$/, '');
    return `${urlWithoutPort}:5000/api`;
  }

  // Default to same origin's /api path. In production, set NEXT_PUBLIC_API_BASE instead.
  return `${origin}/api`;
};

let clientAdmissions = [
  { id: 'ADM001', studentName: 'Aarav Sharma', parentName: 'Ravi Sharma', email: 'ravi@gmail.com', phone: '9876543210', appliedClass: '5th Standard', status: 'Pending', date: new Date('2026-05-15') },
  { id: 'ADM002', studentName: 'Isha Patel', parentName: 'Dev Patel', email: 'dev@gmail.com', phone: '9876543211', appliedClass: '1st Standard', status: 'Approved', date: new Date('2026-05-18') },
];

let clientInquiries = [
  { id: 'INQ001', name: 'Alok Sharma', email: 'alok.sharma@gmail.com', subject: 'Admission Fee Structure', message: 'Hello, I want to know the fee structure for 8th standard admission. Also please let me know if there are options for term-wise split payments. Thanks!', date: new Date(Date.now() - 2 * 3600000 * 24) },
  { id: 'INQ002', name: 'Ritu Verma', email: 'ritu.verma@yahoo.com', subject: 'Syllabus guidelines for standard 5', message: 'Dear principal, I want to review standard 5 curriculum before enrolling my son. Is computer science taught as a core subject or lab extra? Kindly share standard 5 syllabus blueprint.', date: new Date(Date.now() - 3600000 * 5) }
];

let clientAnnouncements = [
  { _id: '1', title: 'School Reopens on July 1st', content: 'Summer vacation concludes on June 30th. School resumes regular timings starting July 1st.', targetAudience: 'all', date: new Date() },
  { _id: '2', title: 'Weekly Parent Teacher Meeting (PTM)', content: 'Monthly PTM is scheduled for Saturday, June 6th, 2026 from 9:00 AM to 1:00 PM.', targetAudience: 'parent', date: new Date() },
];

const getHeaders = () => {
  const headers = {
    'Content-Type': 'application/json',
  };
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('token');
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
  }
  return headers;
};

export const apiFetch = async (endpoint, options = {}) => {
  const url = `${getBaseUrl()}${endpoint}`;
  const config = {
    ...options,
    headers: {
      ...getHeaders(),
      ...options.headers,
    },
  };

  try {
    const response = await fetch(url, config);
    const data = await response.json();
    if (!response.ok) {
      // Return structured error so callers can inspect res.success === false
      return { success: false, message: data.message || 'Something went wrong' };
    }
    return data;
  } catch (error) {
    console.warn(`[API CLIENT WARNING] Request to ${url} failed:`, error.message);

    // Simulate Client-Side Mock Responses if Backend is completely offline and unreachable
    return simulateClientMock(endpoint, options);
  }
};

// Simulated Local Mock Client responses if server is entirely down
const simulateClientMock = (endpoint, options) => {
  const method = options.method || 'GET';
  const body = options.body ? JSON.parse(options.body) : null;

  console.log(`[CLIENT-SIDE MOCK] Simulating ${method} request to ${endpoint}`);

  if (endpoint.startsWith('/auth/login')) {
    const { email } = body;
    // Basic mock authentication routing based on email
    let role = 'admin';
    let name = 'Administrator';
    let username = 'admin';
    let profile = { name: 'Admin User' };

    if (email.includes('teacher')) {
      role = 'teacher';
      name = 'Mr. John Doe';
      username = 'teacher_math';
      profile = { _id: 't_math', name, email, phone: '+91 9999911111', qualification: 'M.Sc. Maths', specialization: 'Algebra' };
    } else if (email.includes('student') || email.includes('amit') || email.includes('rohan') || email.includes('lucy')) {
      role = 'student';
      name = 'Amit Kumar';
      username = 'student_amit';
      profile = { _id: 's_amit', name, rollNo: '501', class: { _id: 'cls_5', name: '5th Standard', section: 'A' }, parent: { name: 'Mr. Rajesh Kumar' }, dob: '2016-04-12', gender: 'Male', address: 'Delhi' };
    } else if (email.includes('parent') || email.includes('rajesh') || email.includes('anjali')) {
      role = 'parent';
      name = 'Mr. Rajesh Kumar';
      username = 'parent_rajesh';
      profile = { _id: 'p_rajesh', name, email, phone: '+91 9876500001', occupation: 'Software Engineer' };
    }

    const mockUser = {
      success: true,
      _id: `u_${role}`,
      username,
      email,
      role,
      token: `mock_jwt_token_${role}`,
      profile,
    };
    return mockUser;
  }

  if (endpoint.startsWith('/auth/me')) {
    // Return student, teacher, or parent info based on last simulated token
    const token = (typeof window !== 'undefined' ? localStorage.getItem('token') : null) || 'mock_jwt_token_admin';
    const role = token.split('_').pop() || 'admin';

    let email = `${role}@school.com`;
    let name = 'Admin User';
    let profile = { name };

    if (role === 'teacher') {
      name = 'Mr. John Doe';
      email = 'teacher.math@school.com';
      profile = { _id: 't_math', name, email, phone: '+91 9999911111', qualification: 'M.Sc. Maths', specialization: 'Algebra' };
    } else if (role === 'student') {
      name = 'Amit Kumar';
      email = 'student.amit@school.com';
      profile = { _id: 's_amit', name, rollNo: '501', class: { _id: 'cls_5', name: '5th Standard', section: 'A' }, parent: { name: 'Mr. Rajesh Kumar' }, dob: '2016-04-12', gender: 'Male', address: 'Delhi' };
    } else if (role === 'parent') {
      name = 'Mr. Rajesh Kumar';
      email = 'parent.rajesh@gmail.com';
      profile = { _id: 'p_rajesh', name, email, phone: '+91 9876500001', occupation: 'Software Engineer' };
    }

    return {
      success: true,
      _id: `u_${role}`,
      username: role,
      email,
      role,
      profile,
    };
  }

  // Fallback for stats requests
  if (endpoint.startsWith('/dashboard/admin')) {
    return {
      success: true,
      stats: { students: 350, teachers: 28, classes: 10, parents: 320 },
      classes: [
        { _id: 'cls_1', name: '5th Standard', section: 'A', classTeacherName: 'Mr. John Doe', studentCount: 35 },
        { _id: 'cls_2', name: '8th Standard', section: 'A', classTeacherName: 'Dr. Alan Turing', studentCount: 42 },
        { _id: 'cls_3', name: '10th Standard', section: 'A', classTeacherName: 'Mrs. Sarah Smith', studentCount: 38 },
      ],
      announcements: clientAnnouncements.slice().sort((a, b) => b.date - a.date).slice(0, 5),
      events: [
        { _id: 'ev_1', title: 'Annual Sports Meet 2026', description: 'Athletics, relays, and team events.', date: new Date('2026-03-12'), location: 'Ground' },
      ],
      chartData: [
        { name: 'Mon', attendance: 95 },
        { name: 'Tue', attendance: 92 },
        { name: 'Wed', attendance: 94 },
        { name: 'Thu', attendance: 89 },
        { name: 'Fri', attendance: 91 },
      ],
    };
  }

  if (endpoint.startsWith('/dashboard/teacher')) {
    return {
      success: true,
      teacherProfile: { name: 'Mr. John Doe', specialization: 'Mathematics' },
      stats: { classesCount: 3, subjectsCount: 3, studentsCount: 115, homeworkCount: 12 },
      subjects: [{ _id: 'sub_1', name: 'Mathematics', class: { name: '5th Standard', section: 'A' } }],
      classes: [{ _id: 'cls_5', name: '5th Standard', section: 'A' }],
      homework: [{ _id: 'hw_1', title: 'Exercise 5.2 - Fractions', description: 'Solve textbook page 78.', dueDate: '2026-06-01', subject: { name: 'Mathematics' }, class: { name: '5th Standard' } }],
      announcements: clientAnnouncements.filter((ann) => ['all', 'teacher'].includes(ann.targetAudience)).sort((a, b) => b.date - a.date).slice(0, 5),
    };
  }

  if (endpoint.startsWith('/dashboard/student')) {
    return {
      success: true,
      studentProfile: { name: 'Amit Kumar', rollNo: '501', class: { name: '5th Standard', section: 'A' } },
      stats: { attendancePercentage: 93, totalSubjects: 3, pendingHomework: 2 },
      subjects: [{ name: 'Mathematics', teacher: { name: 'Mr. John Doe' } }, { name: 'Science', teacher: { name: 'Dr. Alan Turing' } }],
      attendance: [{ date: '2026-05-26', status: 'Present' }, { date: '2026-05-25', status: 'Present' }, { date: '2026-05-24', status: 'Absent' }],
      homework: [{ title: 'Exercise 5.2 - Fractions', description: 'Textbook page 78.', dueDate: '2026-06-01', subject: { name: 'Mathematics' }, createdBy: { name: 'Mr. John Doe' } }],
      results: [{ subject: { name: 'Mathematics' }, examType: 'Unit Test 1', marksObtained: 45, totalMarks: 50, grade: 'A', remarks: 'Excellent work!' }],
      announcements: clientAnnouncements.filter((ann) => ['all', 'student'].includes(ann.targetAudience)).sort((a, b) => b.date - a.date).slice(0, 5),
      timetable: [
        { day: 'Monday', periods: ['Maths', 'English', 'Science', 'History', 'Sports'] },
        { day: 'Tuesday', periods: ['Science', 'Geography', 'Maths', 'Computer Science', 'Art'] },
        { day: 'Wednesday', periods: ['English', 'Maths', 'Civics', 'Hindi', 'Library'] },
        { day: 'Thursday', periods: ['Computer Science', 'Science', 'Maths', 'English', 'Geography'] },
        { day: 'Friday', periods: ['History', 'Science', 'Hindi', 'Maths', 'Sports'] },
      ],
    };
  }

  if (endpoint.startsWith('/dashboard/parent')) {
    return {
      success: true,
      parentProfile: { name: 'Mr. Rajesh Kumar' },
      children: [
        {
          student: { name: 'Amit Kumar', class: { name: '5th Standard', section: 'A' } },
          attendancePercentage: 93,
          results: [{ subject: { name: 'Mathematics' }, examType: 'Unit Test 1', marksObtained: 45, totalMarks: 50, grade: 'A' }],
          homeworkCount: 2,
          homework: [{ title: 'Exercise 5.2 - Fractions', subject: { name: 'Mathematics' } }],
        },
      ],
      announcements: clientAnnouncements.filter((ann) => ['all', 'parent'].includes(ann.targetAudience)).sort((a, b) => b.date - a.date).slice(0, 5),
      feeDetails: { termFee: '₹15,000', paidFee: '₹15,000', dueFee: '₹0', status: 'Paid', dueDate: 'June 15, 2026' },
    };
  }

  if (endpoint.includes('/teacher/classes/') && endpoint.endsWith('/students')) {
    const classId = endpoint.split('/')[3] || 'cls_5';
    let students = [
      { _id: 's_amit', name: 'Amit Kumar', rollNo: '501', class: classId, parent: 'p_rajesh', dob: '2016-04-12', gender: 'Male', address: 'Dwarka, New Delhi' }
    ];
    if (classId === 'cls_8') {
      students = [
        { _id: 's_rohan', name: 'Rohan Mehta', rollNo: '801', class: classId, parent: 'p_anjali', dob: '2013-09-22', gender: 'Male', address: 'Pune, Maharashtra' }
      ];
    } else if (classId === 'cls_10') {
      students = [
        { _id: 's_lucy', name: 'Lucy Vance', rollNo: '1001', class: classId, parent: 'p_david', dob: '2011-01-05', gender: 'Female', address: 'Kolkata, West Bengal' }
      ];
    }
    return { success: true, students };
  }

  if (endpoint.startsWith('/academic/students/all')) {
    return {
      success: true,
      students: [
        { _id: 's_amit', name: 'Amit Kumar', rollNo: '501', class: { name: '5th Standard', section: 'A' }, parent: { name: 'Mr. Rajesh Kumar' }, dob: '2016-04-12', gender: 'Male', address: 'Dwarka, New Delhi' },
        { _id: 's_rohan', name: 'Rohan Mehta', rollNo: '801', class: { name: '8th Standard', section: 'A' }, parent: { name: 'Mrs. Anjali Mehta' }, dob: '2013-09-22', gender: 'Male', address: 'Pune, Maharashtra' },
        { _id: 's_lucy', name: 'Lucy Vance', rollNo: '1001', class: { name: '10th Standard', section: 'A' }, parent: { name: 'Mr. David Vance' }, dob: '2011-01-05', gender: 'Female', address: 'Kolkata, West Bengal' }
      ]
    };
  }

  if (endpoint.startsWith('/academic/admissions/apply') && method === 'POST') {
    const newAdmission = {
      id: `ADM${String(clientAdmissions.length + 1).padStart(3, '0')}`,
      studentName: body.studentName,
      parentName: body.parentName,
      email: body.email,
      phone: body.phone,
      appliedClass: body.appliedClass,
      status: 'Pending',
      date: new Date(),
    };
    clientAdmissions.push(newAdmission);
    return { success: true, message: 'Application submitted successfully', data: newAdmission };
  }

  if (endpoint.startsWith('/academic/admissions') && method === 'GET') {
    return { success: true, admissions: clientAdmissions };
  }

  if (endpoint.includes('/academic/admissions/') && method === 'PUT') {
    const id = endpoint.split('/').pop();
    const admission = clientAdmissions.find((adm) => adm.id === id);
    if (admission) {
      admission.status = body.status || admission.status;
      return { success: true, admission };
    }
    return { success: false, message: 'Application not found' };
  }

  if (endpoint.startsWith('/academic/inquiries') && method === 'POST') {
    const newInquiry = {
      id: `INQ${String(clientInquiries.length + 1).padStart(3, '0')}`,
      name: body.name,
      email: body.email,
      subject: body.subject,
      message: body.message,
      date: new Date(),
      status: 'New',
    };
    clientInquiries.push(newInquiry);
    return { success: true, message: 'Inquiry submitted successfully', data: newInquiry };
  }

  if (endpoint.startsWith('/academic/inquiries') && method === 'GET') {
    return { success: true, inquiries: clientInquiries };
  }

  if (endpoint.startsWith('/academic/admissions')) {
    return {
      success: true,
      admissions: clientAdmissions,
    };
  }

  if (endpoint.startsWith('/academic/teachers')) {
    return {
      success: true,
      teachers: [
        { _id: 't_math', name: 'Mr. John Doe', specialization: 'Mathematics', qualification: 'M.Sc. Maths, B.Ed.' },
        { _id: 't_sci', name: 'Dr. Alan Turing', specialization: 'Science', qualification: 'Ph.D. Physics' },
        { _id: 't_eng', name: 'Mrs. Sarah Smith', specialization: 'English', qualification: 'M.A. English' },
      ],
    };
  }

  if (endpoint.startsWith('/academic/announcements/new') && method === 'POST') {
    const newAnn = {
      _id: `ann_mock_client_${Date.now()}`,
      title: body.title,
      content: body.content,
      targetAudience: body.targetAudience || 'all',
      date: new Date(),
    };
    clientAnnouncements.push(newAnn);
    return { success: true, announcement: newAnn };
  }

  if (endpoint.startsWith('/academic/announcements')) {
    const audience = endpoint.includes('audience=') ? endpoint.split('audience=').pop().split('&')[0] : 'all';
    const filtered = clientAnnouncements
      .filter((ann) => audience === 'all' || ['all', audience].includes(ann.targetAudience))
      .sort((a, b) => b.date - a.date);
    return { success: true, announcements: filtered };
  }

  if (endpoint.startsWith('/academic/events')) {
    return {
      success: true,
      events: [
        { _id: '1', title: 'Annual Sports Meet 2026', description: 'Relay races, track events and trophy presentations.', date: '2026-03-12', location: 'School Ground', images: [] },
        { _id: '2', title: 'Science Exhibition', description: 'Students presenting working robotics models.', date: '2026-04-20', location: 'Science Auditorium', images: [] },
      ],
    };
  }

  // Handle generic responses
  return { success: true, message: 'Mock response success', data: body };
};
