const bcrypt = require('bcryptjs');

// Mock Database State
let mockDb = {
  users: [],
  teachers: [],
  classes: [],
  subjects: [],
  parents: [],
  students: [],
  attendance: [],
  homework: [],
  results: [],
  announcements: [],
  inquiries: [],
  events: [],
  admissions: [
    {
      id: 'ADM001',
      studentName: 'Aarav Sharma',
      parentName: 'Ravi Sharma',
      email: 'ravi@gmail.com',
      phone: '9876543210',
      appliedClass: '5th Standard',
      status: 'Pending',
      date: new Date('2026-05-15'),
    },
    {
      id: 'ADM002',
      studentName: 'Isha Patel',
      parentName: 'Dev Patel',
      email: 'dev@gmail.com',
      phone: '9876543211',
      appliedClass: '1st Standard',
      status: 'Approved',
      date: new Date('2026-05-18'),
    },
  ],
};

// Initialize Mock Data
const initializeMockData = async () => {
  try {
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('password123', salt);

    // 1. Users
    mockDb.users = [
      { _id: 'u_admin', username: 'admin', email: 'admin@school.com', password: hashedPassword, role: 'admin' },
      { _id: 'u_t_math', username: 'teacher_math', email: 'teacher.math@school.com', password: hashedPassword, role: 'teacher' },
      { _id: 'u_t_sci', username: 'teacher_science', email: 'teacher.science@school.com', password: hashedPassword, role: 'teacher' },
      { _id: 'u_t_eng', username: 'teacher_english', email: 'teacher.english@school.com', password: hashedPassword, role: 'teacher' },
      { _id: 'u_p_rajesh', username: 'parent_rajesh', email: 'parent.rajesh@gmail.com', password: hashedPassword, role: 'parent' },
      { _id: 'u_p_anjali', username: 'parent_anjali', email: 'parent.anjali@gmail.com', password: hashedPassword, role: 'parent' },
      { _id: 'u_p_david', username: 'parent_david', email: 'parent.david@gmail.com', password: hashedPassword, role: 'parent' },
      { _id: 'u_s_amit', username: 'student_amit', email: 'student.amit@school.com', password: hashedPassword, role: 'student' },
      { _id: 'u_s_rohan', username: 'student_rohan', email: 'student.rohan@school.com', password: hashedPassword, role: 'student' },
      { _id: 'u_s_lucy', username: 'student_lucy', email: 'student.lucy@school.com', password: hashedPassword, role: 'student' },
    ];

    // 2. Teachers
    mockDb.teachers = [
      { _id: 't_math', user: 'u_t_math', name: 'Mr. John Doe', email: 'teacher.math@school.com', phone: '+91 9999911111', qualification: 'M.Sc. in Mathematics, B.Ed.', specialization: 'Algebra & Geometry' },
      { _id: 't_sci', user: 'u_t_sci', name: 'Dr. Alan Turing', email: 'teacher.science@school.com', phone: '+91 9999922222', qualification: 'Ph.D. in Physics, B.Ed.', specialization: 'Quantum Mechanics & Chemistry' },
      { _id: 't_eng', user: 'u_t_eng', name: 'Mrs. Sarah Smith', email: 'teacher.english@school.com', phone: '+91 9999933333', qualification: 'M.A. in English Literature, M.Ed.', specialization: 'Grammar & Prose' },
    ];

    // 3. Classes
    const standards = ['1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th', '9th', '10th'];
    mockDb.classes = standards.map((std, idx) => {
      let tTeacher = 't_math';
      if (idx % 3 === 1) tTeacher = 't_sci';
      if (idx % 3 === 2) tTeacher = 't_eng';

      return {
        _id: `cls_${idx + 1}`,
        name: `${std} Standard`,
        section: 'A',
        classTeacher: tTeacher,
      };
    });

    // 4. Subjects
    // Create subjects for 5th, 8th, and 10th
    const targetClasses = [mockDb.classes[4], mockDb.classes[7], mockDb.classes[9]]; // 5th, 8th, 10th
    let subIdx = 1;
    targetClasses.forEach((cls) => {
      mockDb.subjects.push(
        { _id: `sub_${subIdx++}`, name: 'Mathematics', class: cls._id, teacher: 't_math' },
        { _id: `sub_${subIdx++}`, name: 'Science', class: cls._id, teacher: 't_sci' },
        { _id: `sub_${subIdx++}`, name: 'English', class: cls._id, teacher: 't_eng' }
      );
    });

    // 5. Parents
    mockDb.parents = [
      { _id: 'p_rajesh', user: 'u_p_rajesh', name: 'Mr. Rajesh Kumar', email: 'parent.rajesh@gmail.com', phone: '+91 9876500001', occupation: 'Software Engineer' },
      { _id: 'p_anjali', user: 'u_p_anjali', name: 'Mrs. Anjali Mehta', email: 'parent.anjali@gmail.com', phone: '+91 9876500002', occupation: 'Business Owner' },
      { _id: 'p_david', user: 'u_p_david', name: 'Mr. David Vance', email: 'parent.david@gmail.com', phone: '+91 9876500003', occupation: 'Architect' },
    ];

    // 6. Students
    mockDb.students = [
      { _id: 's_amit', user: 'u_s_amit', name: 'Amit Kumar', rollNo: '501', class: 'cls_5', parent: 'p_rajesh', dob: new Date('2016-04-12'), gender: 'Male', address: 'Sector 15, Dwarka, New Delhi' },
      { _id: 's_rohan', user: 'u_s_rohan', name: 'Rohan Mehta', rollNo: '801', class: 'cls_8', parent: 'p_anjali', dob: new Date('2013-09-22'), gender: 'Male', address: 'M.G. Road, Pune, Maharashtra' },
      { _id: 's_lucy', user: 'u_s_lucy', name: 'Lucy Vance', rollNo: '1001', class: 'cls_10', parent: 'p_david', dob: new Date('2011-01-05'), gender: 'Female', address: 'Park Street, Kolkata, West Bengal' },
    ];

    // 7. Attendance (last 5 days)
    const dates = [
      new Date('2026-05-22'),
      new Date('2026-05-23'),
      new Date('2026-05-24'),
      new Date('2026-05-25'),
      new Date('2026-05-26'),
    ];
    let attIdx = 1;
    mockDb.students.forEach((student) => {
      dates.forEach((date, i) => {
        let status = 'Present';
        if (student._id === 's_amit' && i === 2) {
          status = 'Absent';
        }
        mockDb.attendance.push({
          _id: `att_${attIdx++}`,
          student: student._id,
          date: date,
          status: status,
          markedBy: 't_math',
        });
      });
    });

    // 8. Homework
    mockDb.homework = [
      {
        _id: 'hw_1',
        title: 'Exercise 5.2 - Fractions',
        description: 'Complete questions 1 to 10 on page 78 of your text book.',
        class: 'cls_5',
        subject: 'sub_1', // Maths for 5th
        dueDate: new Date('2026-06-01'),
        createdBy: 't_math',
        attachments: [],
      },
      {
        _id: 'hw_2',
        title: 'Photosynthesis Diagram',
        description: 'Draw a neat labeled diagram of photosynthesis on an A4 sheet.',
        class: 'cls_5',
        subject: 'sub_2', // Science for 5th
        dueDate: new Date('2026-05-29'),
        createdBy: 't_sci',
        attachments: [],
      },
      {
        _id: 'hw_3',
        title: 'Algebraic Identities Sheet',
        description: 'Solve the attached PDF worksheet for identities practice.',
        class: 'cls_8',
        subject: 'sub_4', // Maths for 8th
        dueDate: new Date('2026-05-30'),
        createdBy: 't_math',
        attachments: [{ name: 'worksheet.pdf', url: '#' }],
      },
      {
        _id: 'hw_4',
        title: 'Shakespeare Macbeth Act 1 Summary',
        description: 'Write a 200 word summary of Act 1 Scenes 1-3.',
        class: 'cls_10',
        subject: 'sub_9', // English for 10th
        dueDate: new Date('2026-05-31'),
        createdBy: 't_eng',
        attachments: [],
      },
    ];

    // 9. Results
    mockDb.results = [
      { _id: 'r_1', student: 's_amit', subject: 'sub_1', examType: 'Unit Test 1', marksObtained: 45, totalMarks: 50, grade: 'A', remarks: 'Excellent math skills!' },
      { _id: 'r_2', student: 's_amit', subject: 'sub_2', examType: 'Unit Test 1', marksObtained: 38, totalMarks: 50, grade: 'B+', remarks: 'Good progress, but pay attention to chemical terms.' },
      { _id: 'r_3', student: 's_rohan', subject: 'sub_4', examType: 'Unit Test 1', marksObtained: 42, totalMarks: 50, grade: 'A-', remarks: 'Well done, minor errors in calculations.' },
      { _id: 'r_4', student: 's_lucy', subject: 'sub_9', examType: 'Unit Test 1', marksObtained: 48, totalMarks: 50, grade: 'A+', remarks: 'Sensational composition and essay structure!' },
    ];

    // 10. Announcements
    mockDb.announcements = [
      { _id: 'ann_1', title: 'School Reopens on July 1st', content: 'Dear Parents, Students and Teachers, the summer vacation concludes on June 30th. School will resume regular timings starting July 1st.', targetAudience: 'all', date: new Date() },
      { _id: 'ann_2', title: 'Weekly Parent Teacher Meeting (PTM)', content: 'The monthly PTM is scheduled for Saturday, June 6th, 2026 from 9:00 AM to 1:00 PM. Parents are requested to attend in person to discuss academic reviews.', targetAudience: 'parent', date: new Date() },
      { _id: 'ann_3', title: 'New Syllabus Structure Submission', content: 'All teachers must upload their standard curriculum lesson plan structures for Term 2 in the administrative portal by the end of this week.', targetAudience: 'teacher', date: new Date() },
    ];

    // 11. Events
    mockDb.events = [
      { _id: 'ev_1', title: 'Annual Sports Meet 2026', description: 'A day of athletics, relay races, and team events showing remarkable spirit.', date: new Date('2026-03-12'), location: 'Main School Ground', images: ['sports1.jpg', 'sports2.jpg', 'sports3.jpg'] },
      { _id: 'ev_2', title: 'Inter-School Science Fair', description: 'Students demonstrated working robotic models, clean energy systems, and biological projects.', date: new Date('2026-04-20'), location: 'Science Block Auditorium', images: ['science1.jpg', 'science2.jpg'] },
      { _id: 'ev_3', title: 'Independence Day Cultural Gala', description: 'Beautiful traditional dance performances, theatrical dramas and patriotic choir singing.', date: new Date('2026-08-15'), location: 'School Amphitheatre', images: ['cultural1.jpg', 'cultural2.jpg'] },
    ];

    // 12. Inquiries
    mockDb.inquiries = [
      { id: 'INQ001', name: 'Alok Sharma', email: 'alok.sharma@gmail.com', subject: 'Admission Fee Structure', message: 'Hello, I want to know the fee structure for 8th standard admission. Also please let me know if there are options for term-wise split payments. Thanks!', date: new Date(Date.now() - 2 * 3600000 * 24), status: 'New' },
      { id: 'INQ002', name: 'Ritu Verma', email: 'ritu.verma@yahoo.com', subject: 'Syllabus guidelines for standard 5', message: 'Dear principal, I want to review standard 5 curriculum before enrolling my son. Is computer science taught as a core subject or lab extra? Kindly share standard 5 syllabus blueprint.', date: new Date(Date.now() - 3600000 * 5), status: 'New' }
    ];

    console.log('Fallback In-Memory Mock Database Pre-populated.');
  } catch (err) {
    console.error('Error initializing mock DB:', err);
  }
};

initializeMockData();

module.exports = mockDb;
