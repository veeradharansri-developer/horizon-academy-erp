const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');

// Load Models
const User = require('../models/User');
const Student = require('../models/Student');
const Teacher = require('../models/Teacher');
const Parent = require('../models/Parent');
const Class = require('../models/Class');
const Subject = require('../models/Subject');
const Attendance = require('../models/Attendance');
const Homework = require('../models/Homework');
const Result = require('../models/Result');
const Announcement = require('../models/Announcement');
const Event = require('../models/Event');

dotenv.config({ path: './.env' });

const seedData = async () => {
  try {
    // Connect to database
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/school_management');
    console.log('MongoDB Connected for Seeding...');

    // Clear existing data
    await User.deleteMany();
    await Student.deleteMany();
    await Teacher.deleteMany();
    await Parent.deleteMany();
    await Class.deleteMany();
    await Subject.deleteMany();
    await Attendance.deleteMany();
    await Homework.deleteMany();
    await Result.deleteMany();
    await Announcement.deleteMany();
    await Event.deleteMany();
    console.log('Existing DB collections wiped clean.');

    // 1. Create Admin User
    const adminUser = await User.create({
      username: 'admin',
      email: 'admin@school.com',
      password: 'password123',
      role: 'admin',
    });
    console.log('Created Admin account: admin@school.com (password123)');

    // 2. Create Teachers (Users + Profiles)
    const teacherUsers = await User.create([
      { username: 'teacher_math', email: 'teacher.math@school.com', password: 'password123', role: 'teacher' },
      { username: 'teacher_science', email: 'teacher.science@school.com', password: 'password123', role: 'teacher' },
      { username: 'teacher_english', email: 'teacher.english@school.com', password: 'password123', role: 'teacher' },
    ]);

    const mathTeacher = await Teacher.create({
      user: teacherUsers[0]._id,
      name: 'Mr. John Doe',
      email: 'teacher.math@school.com',
      phone: '+91 9999911111',
      qualification: 'M.Sc. in Mathematics, B.Ed.',
      specialization: 'Algebra & Geometry',
    });

    const scienceTeacher = await Teacher.create({
      user: teacherUsers[1]._id,
      name: 'Dr. Alan Turing',
      email: 'teacher.science@school.com',
      phone: '+91 9999922222',
      qualification: 'Ph.D. in Physics, B.Ed.',
      specialization: 'Quantum Mechanics & Chemistry',
    });

    const englishTeacher = await Teacher.create({
      user: teacherUsers[2]._id,
      name: 'Mrs. Sarah Smith',
      email: 'teacher.english@school.com',
      phone: '+91 9999933333',
      qualification: 'M.A. in English Literature, M.Ed.',
      specialization: 'Grammar & Prose',
    });
    console.log('Created Teacher profiles (John, Alan, Sarah).');

    // 3. Create Classes (1st to 10th Standard)
    const classesData = [];
    const standards = ['1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th', '9th', '10th'];
    
    for (let i = 0; i < standards.length; i++) {
      let tTeacher = mathTeacher._id;
      if (i % 3 === 1) tTeacher = scienceTeacher._id;
      if (i % 3 === 2) tTeacher = englishTeacher._id;

      const cls = await Class.create({
        name: `${standards[i]} Standard`,
        section: 'A',
        classTeacher: tTeacher,
      });
      classesData.push(cls);
    }
    console.log('Created classes for standards 1st to 10th.');

    // 4. Create Subjects
    const subjectsData = [];
    // For 5th Standard, 8th Standard, and 10th Standard
    const targetClasses = [classesData[4], classesData[7], classesData[9]]; // 5th, 8th, 10th

    for (const cls of targetClasses) {
      const subMath = await Subject.create({ name: 'Mathematics', class: cls._id, teacher: mathTeacher._id });
      const subSci = await Subject.create({ name: 'Science', class: cls._id, teacher: scienceTeacher._id });
      const subEng = await Subject.create({ name: 'English', class: cls._id, teacher: englishTeacher._id });
      subjectsData.push(subMath, subSci, subEng);
    }
    console.log('Created Core Subjects (Math, Science, English) for key grades.');

    // 5. Create Parents
    const parentUsers = await User.create([
      { username: 'parent_rajesh', email: 'parent.rajesh@gmail.com', password: 'password123', role: 'parent' },
      { username: 'parent_anjali', email: 'parent.anjali@gmail.com', password: 'password123', role: 'parent' },
      { username: 'parent_david', email: 'parent.david@gmail.com', password: 'password123', role: 'parent' },
    ]);

    const parents = await Parent.create([
      {
        user: parentUsers[0]._id,
        name: 'Mr. Rajesh Kumar',
        email: 'parent.rajesh@gmail.com',
        phone: '+91 9876500001',
        occupation: 'Software Engineer',
      },
      {
        user: parentUsers[1]._id,
        name: 'Mrs. Anjali Mehta',
        email: 'parent.anjali@gmail.com',
        phone: '+91 9876500002',
        occupation: 'Business Owner',
      },
      {
        user: parentUsers[2]._id,
        name: 'Mr. David Vance',
        email: 'parent.david@gmail.com',
        phone: '+91 9876500003',
        occupation: 'Architect',
      },
    ]);
    console.log('Created Parent accounts: parent.rajesh@gmail.com, parent.anjali@gmail.com, parent.david@gmail.com');

    // 6. Create Students
    const studentUsers = await User.create([
      { username: 'student_amit', email: 'student.amit@school.com', password: 'password123', role: 'student' },
      { username: 'student_rohan', email: 'student.rohan@school.com', password: 'password123', role: 'student' },
      { username: 'student_lucy', email: 'student.lucy@school.com', password: 'password123', role: 'student' },
    ]);

    const studentAmit = await Student.create({
      user: studentUsers[0]._id,
      name: 'Amit Kumar',
      rollNo: '501',
      class: classesData[4]._id, // 5th Standard
      parent: parents[0]._id,
      dob: new Date('2016-04-12'),
      gender: 'Male',
      address: 'Sector 15, Dwarka, New Delhi',
    });

    const studentRohan = await Student.create({
      user: studentUsers[1]._id,
      name: 'Rohan Mehta',
      rollNo: '801',
      class: classesData[7]._id, // 8th Standard
      parent: parents[1]._id,
      dob: new Date('2013-09-22'),
      gender: 'Male',
      address: 'M.G. Road, Pune, Maharashtra',
    });

    const studentLucy = await Student.create({
      user: studentUsers[2]._id,
      name: 'Lucy Vance',
      rollNo: '1001',
      class: classesData[9]._id, // 10th Standard
      parent: parents[2]._id,
      dob: new Date('2011-01-05'),
      gender: 'Female',
      address: 'Park Street, Kolkata, West Bengal',
    });
    console.log('Created Student profiles (Amit: 5th, Rohan: 8th, Lucy: 10th).');

    // 7. Seed Attendance (Last 5 Days)
    const dates = [
      new Date('2026-05-22'),
      new Date('2026-05-23'),
      new Date('2026-05-24'),
      new Date('2026-05-25'),
      new Date('2026-05-26'),
    ];

    const students = [studentAmit, studentRohan, studentLucy];
    
    for (const student of students) {
      for (let i = 0; i < dates.length; i++) {
        // Let's make most present, and Amit absent on day 3
        let status = 'Present';
        if (student._id.toString() === studentAmit._id.toString() && i === 2) {
          status = 'Absent';
        }
        await Attendance.create({
          student: student._id,
          date: dates[i],
          status: status,
          markedBy: mathTeacher._id,
        });
      }
    }
    console.log('Seeded Attendance logs for last 5 working days.');

    // 8. Seed Homework
    // Find subjects for Amit (5th Class), Rohan (8th Class), Lucy (10th Class)
    const amtSubs = subjectsData.filter((s) => s.class.toString() === classesData[4]._id.toString());
    const rhnSubs = subjectsData.filter((s) => s.class.toString() === classesData[7]._id.toString());
    const lcySubs = subjectsData.filter((s) => s.class.toString() === classesData[9]._id.toString());

    await Homework.create([
      {
        title: 'Exercise 5.2 - Fractions',
        description: 'Complete questions 1 to 10 on page 78 of your text book.',
        class: classesData[4]._id,
        subject: amtSubs.find((s) => s.name === 'Mathematics')._id,
        dueDate: new Date('2026-06-01'),
        createdBy: mathTeacher._id,
      },
      {
        title: 'Photosynthesis Diagram',
        description: 'Draw a neat labeled diagram of photosynthesis on an A4 sheet.',
        class: classesData[4]._id,
        subject: amtSubs.find((s) => s.name === 'Science')._id,
        dueDate: new Date('2026-05-29'),
        createdBy: scienceTeacher._id,
      },
      {
        title: 'Algebraic Identities Sheet',
        description: 'Solve the attached PDF worksheet for identities practice.',
        class: classesData[7]._id,
        subject: rhnSubs.find((s) => s.name === 'Mathematics')._id,
        dueDate: new Date('2026-05-30'),
        createdBy: mathTeacher._id,
        attachments: [{ name: 'worksheet.pdf', url: 'https://school.com/files/identities_worksheet.pdf' }],
      },
      {
        title: 'Shakespeare Macbeth Act 1 Summary',
        description: 'Write a 200 word summary of Act 1 Scenes 1-3.',
        class: classesData[9]._id,
        subject: lcySubs.find((s) => s.name === 'English')._id,
        dueDate: new Date('2026-05-31'),
        createdBy: englishTeacher._id,
      },
    ]);
    console.log('Seeded active homework assignments.');

    // 9. Seed Exam Results
    // Unit Test 1 results
    await Result.create([
      // Amit results
      {
        student: studentAmit._id,
        subject: amtSubs.find((s) => s.name === 'Mathematics')._id,
        examType: 'Unit Test 1',
        marksObtained: 45,
        totalMarks: 50,
        grade: 'A',
        remarks: 'Excellent math skills!',
      },
      {
        student: studentAmit._id,
        subject: amtSubs.find((s) => s.name === 'Science')._id,
        examType: 'Unit Test 1',
        marksObtained: 38,
        totalMarks: 50,
        grade: 'B+',
        remarks: 'Good progress, but pay attention to chemical terms.',
      },
      // Rohan results
      {
        student: studentRohan._id,
        subject: rhnSubs.find((s) => s.name === 'Mathematics')._id,
        examType: 'Unit Test 1',
        marksObtained: 42,
        totalMarks: 50,
        grade: 'A-',
        remarks: 'Well done, minor errors in calculations.',
      },
      // Lucy results
      {
        student: studentLucy._id,
        subject: lcySubs.find((s) => s.name === 'English')._id,
        examType: 'Unit Test 1',
        marksObtained: 48,
        totalMarks: 50,
        grade: 'A+',
        remarks: 'Sensational composition and essay structure!',
      },
    ]);
    console.log('Seeded exam results records.');

    // 10. Seed Announcements
    await Announcement.create([
      {
        title: 'School Reopens on July 1st',
        content: 'Dear Parents, Students and Teachers, the summer vacation concludes on June 30th. School will resume regular timings starting July 1st.',
        targetAudience: 'all',
      },
      {
        title: 'Weekly Parent Teacher Meeting (PTM)',
        content: 'The monthly PTM is scheduled for Saturday, June 6th, 2026 from 9:00 AM to 1:00 PM. Parents are requested to attend in person to discuss academic reviews.',
        targetAudience: 'parent',
      },
      {
        title: 'New Syllabus Structure Submission',
        content: 'All teachers must upload their standard curriculum lesson plan structures for Term 2 in the administrative portal by the end of this week.',
        targetAudience: 'teacher',
      },
    ]);
    console.log('Seeded system notifications and announcements.');

    // 11. Seed Events (with mock image structures)
    await Event.create([
      {
        title: 'Annual Sports Meet 2026',
        description: 'A day of athletics, relay races, and team events showing remarkable spirit.',
        date: new Date('2026-03-12'),
        location: 'Main School Ground',
        images: ['sports1.jpg', 'sports2.jpg', 'sports3.jpg'],
      },
      {
        title: 'Inter-School Science Fair',
        description: 'Students demonstrated working robotic models, clean energy systems, and biological projects.',
        date: new Date('2026-04-20'),
        location: 'Science Block Auditorium',
        images: ['science1.jpg', 'science2.jpg'],
      },
      {
        title: 'Independence Day Cultural Gala',
        description: 'Beautiful traditional dance performances, theatrical dramas and patriotic choir singing.',
        date: new Date('2026-08-15'),
        location: 'School Amphitheatre',
        images: ['cultural1.jpg', 'cultural2.jpg'],
      },
    ]);
    console.log('Seeded school events and photo gallery.');

    console.log('Database Seeding Completed Successfully.');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

seedData();
