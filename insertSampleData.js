/**
 * Insert Sample Data for Zen Class Programme
 * Run this script to populate the database with sample data
 */

// Connect to MongoDB
const { MongoClient } = require('mongodb');
const uri = 'mongodb://localhost:27017';
const dbName = 'zenclass';

async function insertSampleData() {
  const client = new MongoClient(uri);
  
  try {
    await client.connect();
    console.log('Connected to MongoDB');
    const db = client.db(dbName);

    // Clear existing collections
    await db.collection('users').deleteMany({});
    await db.collection('codekata').deleteMany({});
    await db.collection('attendance').deleteMany({});
    await db.collection('topics').deleteMany({});
    await db.collection('tasks').deleteMany({});
    await db.collection('company_drives').deleteMany({});
    await db.collection('mentors').deleteMany({});
    console.log('Cleared existing data');

    // Insert Mentors
    const mentorsResult = await db.collection('mentors').insertMany([
      {
        mentorId: 'M001',
        name: 'Rajesh Kumar',
        email: 'rajesh@zenclass.com',
        batch: ['WD40', 'WD41'],
        specialization: 'Full Stack Development'
      },
      {
        mentorId: 'M002',
        name: 'Priya Sharma',
        email: 'priya@zenclass.com',
        batch: ['WD40', 'WD41', 'WD42'],
        specialization: 'React & Node.js'
      },
      {
        mentorId: 'M003',
        name: 'Amit Patel',
        email: 'amit@zenclass.com',
        batch: ['WD40'],
        specialization: 'MongoDB & Backend'
      },
      {
        mentorId: 'M004',
        name: 'Sneha Reddy',
        email: 'sneha@zenclass.com',
        batch: ['WD41', 'WD42', 'WD43', 'WD44', 'WD45'],
        specialization: 'Frontend Development'
      }
    ]);
    const mentorIds = Object.values(mentorsResult.insertedIds);
    console.log('Inserted mentors');

    // Insert Users
    const usersResult = await db.collection('users').insertMany([
      { userId: 'U001', name: 'Alice Johnson', email: 'alice@example.com', batch: 'WD40', mentorId: mentorIds[0] },
      { userId: 'U002', name: 'Bob Smith', email: 'bob@example.com', batch: 'WD40', mentorId: mentorIds[0] },
      { userId: 'U003', name: 'Charlie Brown', email: 'charlie@example.com', batch: 'WD40', mentorId: mentorIds[0] },
      { userId: 'U004', name: 'Diana Prince', email: 'diana@example.com', batch: 'WD41', mentorId: mentorIds[1] },
      { userId: 'U005', name: 'Eve Davis', email: 'eve@example.com', batch: 'WD41', mentorId: mentorIds[1] },
      { userId: 'U006', name: 'Frank Miller', email: 'frank@example.com', batch: 'WD41', mentorId: mentorIds[1] },
      { userId: 'U007', name: 'Grace Lee', email: 'grace@example.com', batch: 'WD40', mentorId: mentorIds[2] },
      { userId: 'U008', name: 'Henry Wilson', email: 'henry@example.com', batch: 'WD42', mentorId: mentorIds[3] },
      { userId: 'U009', name: 'Ivy Chen', email: 'ivy@example.com', batch: 'WD42', mentorId: mentorIds[3] },
      { userId: 'U010', name: 'Jack Taylor', email: 'jack@example.com', batch: 'WD43', mentorId: mentorIds[3] },
      { userId: 'U011', name: 'Kate Anderson', email: 'kate@example.com', batch: 'WD43', mentorId: mentorIds[3] },
      { userId: 'U012', name: 'Liam O\'Connor', email: 'liam@example.com', batch: 'WD44', mentorId: mentorIds[3] },
      { userId: 'U013', name: 'Mia Rodriguez', email: 'mia@example.com', batch: 'WD44', mentorId: mentorIds[3] },
      { userId: 'U014', name: 'Noah Kim', email: 'noah@example.com', batch: 'WD45', mentorId: mentorIds[3] },
      { userId: 'U015', name: 'Olivia Martinez', email: 'olivia@example.com', batch: 'WD45', mentorId: mentorIds[3] },
      { userId: 'U016', name: 'Peter Jackson', email: 'peter@example.com', batch: 'WD41', mentorId: mentorIds[1] },
      { userId: 'U017', name: 'Quinn Thompson', email: 'quinn@example.com', batch: 'WD42', mentorId: mentorIds[3] },
      { userId: 'U018', name: 'Rachel Green', email: 'rachel@example.com', batch: 'WD43', mentorId: mentorIds[3] },
      { userId: 'U019', name: 'Sam White', email: 'sam@example.com', batch: 'WD44', mentorId: mentorIds[3] },
      { userId: 'U020', name: 'Tina Moore', email: 'tina@example.com', batch: 'WD45', mentorId: mentorIds[3] }
    ]);
    const userIds = Object.values(usersResult.insertedIds);
    console.log('Inserted users');

    // Insert Topics (including October topics)
    const topicsResult = await db.collection('topics').insertMany([
      {
        topicId: 'T001',
        topicName: 'Introduction to JavaScript',
        date: new Date('2020-09-15'),
        mentorId: mentorIds[0],
        description: 'Basic JavaScript concepts'
      },
      {
        topicId: 'T002',
        topicName: 'React Fundamentals',
        date: new Date('2020-10-05'),
        mentorId: mentorIds[1],
        description: 'React components and props'
      },
      {
        topicId: 'T003',
        topicName: 'MongoDB Basics',
        date: new Date('2020-10-10'),
        mentorId: mentorIds[2],
        description: 'Introduction to MongoDB'
      },
      {
        topicId: 'T004',
        topicName: 'Node.js and Express',
        date: new Date('2020-10-15'),
        mentorId: mentorIds[1],
        description: 'Server-side development with Node.js'
      },
      {
        topicId: 'T005',
        topicName: 'React Hooks',
        date: new Date('2020-10-20'),
        mentorId: mentorIds[1],
        description: 'Advanced React hooks'
      },
      {
        topicId: 'T006',
        topicName: 'MongoDB Aggregation',
        date: new Date('2020-10-25'),
        mentorId: mentorIds[2],
        description: 'Advanced MongoDB queries'
      },
      {
        topicId: 'T007',
        topicName: 'Authentication & Authorization',
        date: new Date('2020-10-28'),
        mentorId: mentorIds[0],
        description: 'JWT and session management'
      },
      {
        topicId: 'T008',
        topicName: 'CSS Advanced',
        date: new Date('2020-11-05'),
        mentorId: mentorIds[3],
        description: 'CSS Grid and Flexbox'
      }
    ]);
    const topicIds = Object.values(topicsResult.insertedIds);
    console.log('Inserted topics');

    // Insert Tasks (including October tasks)
    const tasksResult = await db.collection('tasks').insertMany([
      {
        taskId: 'TA001',
        taskName: 'JavaScript Array Methods',
        assignedDate: new Date('2020-10-06'),
        dueDate: new Date('2020-10-12'),
        topicId: topicIds[1],
        userId: userIds[0],
        status: 'Submitted',
        submittedDate: new Date('2020-10-11')
      },
      {
        taskId: 'TA002',
        taskName: 'React Component Creation',
        assignedDate: new Date('2020-10-06'),
        dueDate: new Date('2020-10-13'),
        topicId: topicIds[1],
        userId: userIds[1],
        status: 'Not Submitted',
        submittedDate: null
      },
      {
        taskId: 'TA003',
        taskName: 'MongoDB CRUD Operations',
        assignedDate: new Date('2020-10-11'),
        dueDate: new Date('2020-10-18'),
        topicId: topicIds[2],
        userId: userIds[2],
        status: 'Submitted',
        submittedDate: new Date('2020-10-17')
      },
      {
        taskId: 'TA004',
        taskName: 'Express API Development',
        assignedDate: new Date('2020-10-16'),
        dueDate: new Date('2020-10-23'),
        topicId: topicIds[3],
        userId: userIds[3],
        status: 'Not Submitted',
        submittedDate: null
      },
      {
        taskId: 'TA005',
        taskName: 'React Hooks Implementation',
        assignedDate: new Date('2020-10-21'),
        dueDate: new Date('2020-10-28'),
        topicId: topicIds[4],
        userId: userIds[4],
        status: 'Submitted',
        submittedDate: new Date('2020-10-27')
      },
      {
        taskId: 'TA006',
        taskName: 'MongoDB Aggregation Pipeline',
        assignedDate: new Date('2020-10-26'),
        dueDate: new Date('2020-11-02'),
        topicId: topicIds[5],
        userId: userIds[5],
        status: 'Not Submitted',
        submittedDate: null
      },
      {
        taskId: 'TA007',
        taskName: 'JWT Implementation',
        assignedDate: new Date('2020-10-29'),
        dueDate: new Date('2020-11-05'),
        topicId: topicIds[6],
        userId: userIds[6],
        status: 'Not Submitted',
        submittedDate: null
      },
      {
        taskId: 'TA008',
        taskName: 'React Component Creation',
        assignedDate: new Date('2020-10-06'),
        dueDate: new Date('2020-10-13'),
        topicId: topicIds[1],
        userId: userIds[7],
        status: 'Submitted',
        submittedDate: new Date('2020-10-12')
      }
    ]);
    console.log('Inserted tasks');

    // Insert Attendance
    const attendanceData = [];
    const dates = [
      new Date('2020-10-06'), new Date('2020-10-07'), new Date('2020-10-08'),
      new Date('2020-10-11'), new Date('2020-10-12'), new Date('2020-10-13'),
      new Date('2020-10-14'), new Date('2020-10-15'), new Date('2020-10-16'),
      new Date('2020-10-17'), new Date('2020-10-18'), new Date('2020-10-19'),
      new Date('2020-10-20'), new Date('2020-10-21'), new Date('2020-10-22'),
      new Date('2020-10-25'), new Date('2020-10-26'), new Date('2020-10-27'),
      new Date('2020-10-28'), new Date('2020-10-29'), new Date('2020-10-30')
    ];
    
    dates.forEach((date, idx) => {
      userIds.forEach((userId, userIdx) => {
        const status = Math.random() > 0.2 ? 'Present' : 'Absent'; // 80% present
        attendanceData.push({
          userId: userId,
          date: date,
          status: status,
          topicId: topicIds[Math.floor(idx / 3) % topicIds.length]
        });
      });
    });

    await db.collection('attendance').insertMany(attendanceData);
    console.log('Inserted attendance records');

    // Insert Codekata
    const codekataData = [];
    const problems = [
      { name: 'Two Sum', difficulty: 'Easy' },
      { name: 'Reverse String', difficulty: 'Easy' },
      { name: 'Palindrome Check', difficulty: 'Easy' },
      { name: 'Binary Search', difficulty: 'Medium' },
      { name: 'Merge Sort', difficulty: 'Medium' },
      { name: 'Binary Tree Traversal', difficulty: 'Medium' },
      { name: 'Graph Algorithms', difficulty: 'Hard' },
      { name: 'Dynamic Programming', difficulty: 'Hard' }
    ];

    userIds.forEach((userId, idx) => {
      const numProblems = Math.floor(Math.random() * 30) + 5; // 5-34 problems per user
      for (let i = 0; i < numProblems; i++) {
        const problem = problems[Math.floor(Math.random() * problems.length)];
        const solvedDate = new Date(2020, 9, Math.floor(Math.random() * 31) + 1); // October 2020
        codekataData.push({
          userId: userId,
          problemId: `P${String(idx * 100 + i).padStart(4, '0')}`,
          problemName: problem.name,
          difficulty: problem.difficulty,
          solvedDate: solvedDate,
          language: ['JavaScript', 'Python', 'Java'][Math.floor(Math.random() * 3)]
        });
      }
    });

    await db.collection('codekata').insertMany(codekataData);
    console.log('Inserted codekata records');

    // Insert Company Drives (including October drives)
    const companyDrivesResult = await db.collection('company_drives').insertMany([
      {
        driveId: 'CD001',
        companyName: 'TechCorp',
        date: new Date('2020-10-18'),
        students: [userIds[0], userIds[1], userIds[2], userIds[3]],
        position: 'Full Stack Developer',
        package: '8 LPA'
      },
      {
        driveId: 'CD002',
        companyName: 'WebSolutions',
        date: new Date('2020-10-22'),
        students: [userIds[4], userIds[5], userIds[6]],
        position: 'Frontend Developer',
        package: '6 LPA'
      },
      {
        driveId: 'CD003',
        companyName: 'DataSoft',
        date: new Date('2020-10-28'),
        students: [userIds[7], userIds[8], userIds[9], userIds[10], userIds[11]],
        position: 'Backend Developer',
        package: '7.5 LPA'
      },
      {
        driveId: 'CD004',
        companyName: 'CloudTech',
        date: new Date('2020-10-30'),
        students: [userIds[12], userIds[13], userIds[14]],
        position: 'DevOps Engineer',
        package: '9 LPA'
      },
      {
        driveId: 'CD005',
        companyName: 'StartupXYZ',
        date: new Date('2020-11-05'),
        students: [userIds[15], userIds[16]],
        position: 'Full Stack Developer',
        package: '5 LPA'
      },
      {
        driveId: 'CD006',
        companyName: 'BigTech',
        date: new Date('2020-10-16'),
        students: [userIds[0], userIds[4], userIds[7]],
        position: 'Software Engineer',
        package: '12 LPA'
      }
    ]);
    console.log('Inserted company drives');

    console.log('\n✅ Sample data inserted successfully!');
    console.log(`   - ${mentorsResult.insertedCount} mentors`);
    console.log(`   - ${usersResult.insertedCount} users`);
    console.log(`   - ${topicsResult.insertedCount} topics`);
    console.log(`   - ${tasksResult.insertedCount} tasks`);
    console.log(`   - ${attendanceData.length} attendance records`);
    console.log(`   - ${codekataData.length} codekata records`);
    console.log(`   - ${companyDrivesResult.insertedCount} company drives`);

  } catch (error) {
    console.error('Error inserting sample data:', error);
  } finally {
    await client.close();
    console.log('MongoDB connection closed');
  }
}

// Run the script
insertSampleData();

