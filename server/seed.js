const dotenv = require('dotenv');
const path = require('path');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const Student = require('./models/Student');
const Course = require('./models/Course');

dotenv.config({ path: path.join(__dirname, '.env') });

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/student_registration';

const seed = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('Connected to MongoDB for seeding');

    await Student.deleteMany({});
    await Course.deleteMany({});

    const salt = await bcrypt.genSalt(12);
    const hashed = await bcrypt.hash('Admin@123', salt);

    const admin = await Student.create({
      fullName: 'Dr. Admin',
      email: 'admin@college.edu',
      password: hashed,
      role: 'admin',
      department: 'CS',
      yearOfStudy: 4,
    });

    console.log('Created admin user:', admin.email);

    const courses = [
      {
        courseCode: 'CS101',
        courseName: 'Introduction to Programming',
        department: 'CS',
        instructor: 'Dr. Alice Johnson',
        creditHours: 3,
        capacity: 40,
        description: 'Learn the fundamentals of programming using modern languages.',
        schedule: 'Mon & Wed 10:00 - 11:30',
      },
      {
        courseCode: 'CS201',
        courseName: 'Data Structures & Algorithms',
        department: 'CS',
        instructor: 'Dr. Brian Lee',
        creditHours: 4,
        capacity: 35,
        description: 'Core data structures and algorithms for efficient problem-solving.',
        schedule: 'Tue & Thu 09:00 - 10:30',
      },
      {
        courseCode: 'ECE101',
        courseName: 'Circuit Analysis',
        department: 'ECE',
        instructor: 'Prof. Clara Singh',
        creditHours: 3,
        capacity: 30,
        description: 'Fundamentals of electrical circuits and analysis techniques.',
        schedule: 'Mon & Wed 14:00 - 15:30',
      },
      {
        courseCode: 'ME101',
        courseName: 'Engineering Mechanics',
        department: 'ME',
        instructor: 'Dr. Daniel Evans',
        creditHours: 3,
        capacity: 45,
        description: 'Statics and dynamics for mechanical engineering applications.',
        schedule: 'Tue & Thu 11:00 - 12:30',
      },
      {
        courseCode: 'MBA501',
        courseName: 'Business Strategy',
        department: 'MBA',
        instructor: 'Prof. Emma Wright',
        creditHours: 3,
        capacity: 50,
        description: 'Strategic planning and competitive analysis in modern business.',
        schedule: 'Fri 09:00 - 12:00',
      },
      {
        courseCode: 'CS301',
        courseName: 'Database Systems',
        department: 'CS',
        instructor: 'Dr. Farid Khan',
        creditHours: 3,
        capacity: 30,
        description: 'Relational databases, SQL, and data modeling.',
        schedule: 'Mon & Wed 16:00 - 17:30',
      },
      {
        courseCode: 'ECE201',
        courseName: 'Digital Electronics',
        department: 'ECE',
        instructor: 'Prof. Grace Patel',
        creditHours: 4,
        capacity: 25,
        description: 'Digital logic design and microcontroller fundamentals.',
        schedule: 'Tue & Thu 14:00 - 15:30',
      },
      {
        courseCode: 'ME201',
        courseName: 'Thermodynamics',
        department: 'ME',
        instructor: 'Dr. Henry Brooks',
        creditHours: 3,
        capacity: 40,
        description: 'Principles of thermodynamics and energy systems.',
        schedule: 'Mon & Wed 12:00 - 13:30',
      },
      {
        courseCode: 'BBA101',
        courseName: 'Principles of Management',
        department: 'BBA',
        instructor: 'Prof. Irene Chen',
        creditHours: 3,
        capacity: 60,
        description: 'Foundations of management and organizational behavior.',
        schedule: 'Tue & Thu 16:00 - 17:30',
      },
      {
        courseCode: 'CS401',
        courseName: 'Machine Learning',
        department: 'CS',
        instructor: 'Dr. James Morgan',
        creditHours: 4,
        capacity: 20,
        description: 'Supervised and unsupervised learning techniques with practical projects.',
        schedule: 'Fri 13:00 - 16:00',
      },
    ];

    await Course.insertMany(courses);
    console.log('Inserted sample courses');

    console.log('Seeding completed successfully');
    process.exit(0);
  } catch (error) {
    console.error('Seeding failed:', error);
    process.exit(1);
  }
};

seed();

