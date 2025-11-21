/**
 * Zen Class Programme - MongoDB Queries
 * All required queries for the Zen Class database
 */

const { MongoClient, ObjectId } = require('mongodb');
const uri = 'mongodb://localhost:27017';
const dbName = 'zenclass';

async function runQueries() {
  const client = new MongoClient(uri);
  
  try {
    await client.connect();
    console.log('Connected to MongoDB\n');
    const db = client.db(dbName);

    // ============================================
    // Query 1: Find all topics and tasks taught in October
    // ============================================
    console.log('='.repeat(60));
    console.log('QUERY 1: Topics and Tasks taught in October 2020');
    console.log('='.repeat(60));
    
    const octoberStart = new Date('2020-10-01');
    const octoberEnd = new Date('2020-10-31');
    
    // Find topics in October
    const octoberTopics = await db.collection('topics').find({
      date: {
        $gte: octoberStart,
        $lte: octoberEnd
      }
    }).toArray();
    
    console.log('\nTopics taught in October 2020:');
    octoberTopics.forEach(topic => {
      console.log(`  - ${topic.topicName} (${topic.date.toISOString().split('T')[0]})`);
    });
    
    // Find tasks assigned in October
    const octoberTasks = await db.collection('tasks').find({
      assignedDate: {
        $gte: octoberStart,
        $lte: octoberEnd
      }
    }).toArray();
    
    console.log('\nTasks assigned in October 2020:');
    octoberTasks.forEach(task => {
      console.log(`  - ${task.taskName} (Assigned: ${task.assignedDate.toISOString().split('T')[0]})`);
    });
    
    console.log(`\nTotal Topics: ${octoberTopics.length}`);
    console.log(`Total Tasks: ${octoberTasks.length}`);

    // ============================================
    // Query 2: Find company drives between 15-Oct-2020 and 31-Oct-2020
    // ============================================
    console.log('\n' + '='.repeat(60));
    console.log('QUERY 2: Company Drives between 15-Oct-2020 and 31-Oct-2020');
    console.log('='.repeat(60));
    
    const startDate = new Date('2020-10-15');
    const endDate = new Date('2020-10-31');
    
    const companyDrives = await db.collection('company_drives').find({
      date: {
        $gte: startDate,
        $lte: endDate
      }
    }).toArray();
    
    console.log('\nCompany Drives:');
    companyDrives.forEach(drive => {
      console.log(`  - ${drive.companyName} on ${drive.date.toISOString().split('T')[0]}`);
      console.log(`    Position: ${drive.position} | Package: ${drive.package}`);
      console.log(`    Students appeared: ${drive.students.length}`);
    });
    
    console.log(`\nTotal Drives: ${companyDrives.length}`);

    // ============================================
    // Query 3: Find all company drives and students who appeared
    // ============================================
    console.log('\n' + '='.repeat(60));
    console.log('QUERY 3: All Company Drives with Students who Appeared');
    console.log('='.repeat(60));
    
    const allDrives = await db.collection('company_drives').find({}).toArray();
    
    for (const drive of allDrives) {
      console.log(`\n${drive.companyName} (${drive.date.toISOString().split('T')[0]})`);
      console.log(`  Position: ${drive.position} | Package: ${drive.package}`);
      
      const students = await db.collection('users').find({
        _id: { $in: drive.students }
      }).toArray();
      
      console.log(`  Students who appeared:`);
      students.forEach(student => {
        console.log(`    - ${student.name} (${student.userId})`);
      });
      console.log(`  Total: ${students.length} students`);
    }

    // ============================================
    // Query 4: Find number of problems solved by each user in codekata
    // ============================================
    console.log('\n' + '='.repeat(60));
    console.log('QUERY 4: Number of Problems Solved by Each User in Codekata');
    console.log('='.repeat(60));
    
    const codekataStats = await db.collection('codekata').aggregate([
      {
        $group: {
          _id: '$userId',
          totalProblems: { $sum: 1 },
          problems: { $push: '$$ROOT' }
        }
      },
      {
        $lookup: {
          from: 'users',
          localField: '_id',
          foreignField: '_id',
          as: 'user'
        }
      },
      {
        $unwind: '$user'
      },
      {
        $project: {
          userId: '$user.userId',
          userName: '$user.name',
          totalProblems: 1,
          _id: 0
        }
      },
      {
        $sort: { totalProblems: -1 }
      }
    ]).toArray();
    
    console.log('\nUser Codekata Statistics:');
    codekataStats.forEach(stat => {
      console.log(`  ${stat.userName} (${stat.userId}): ${stat.totalProblems} problems solved`);
    });
    
    console.log(`\nTotal Users with Codekata records: ${codekataStats.length}`);

    // ============================================
    // Query 5: Find mentors with mentee count > 15
    // ============================================
    console.log('\n' + '='.repeat(60));
    console.log('QUERY 5: Mentors with Mentee Count > 15');
    console.log('='.repeat(60));
    
    const mentorStats = await db.collection('users').aggregate([
      {
        $group: {
          _id: '$mentorId',
          menteeCount: { $sum: 1 },
          mentees: { $push: '$$ROOT' }
        }
      },
      {
        $match: {
          menteeCount: { $gt: 15 }
        }
      },
      {
        $lookup: {
          from: 'mentors',
          localField: '_id',
          foreignField: '_id',
          as: 'mentor'
        }
      },
      {
        $unwind: '$mentor'
      },
      {
        $project: {
          mentorId: '$mentor.mentorId',
          mentorName: '$mentor.name',
          email: '$mentor.email',
          menteeCount: 1,
          specialization: '$mentor.specialization',
          _id: 0
        }
      }
    ]).toArray();
    
    if (mentorStats.length > 0) {
      console.log('\nMentors with more than 15 mentees:');
      mentorStats.forEach(stat => {
        console.log(`  ${stat.mentorName} (${stat.mentorId})`);
        console.log(`    Email: ${stat.email}`);
        console.log(`    Specialization: ${stat.specialization}`);
        console.log(`    Mentee Count: ${stat.menteeCount}`);
        console.log('');
      });
    } else {
      console.log('\nNo mentors found with more than 15 mentees.');
    }

    // ============================================
    // Query 6: Users absent and task not submitted between 15-Oct-2020 and 31-Oct-2020
    // ============================================
    console.log('='.repeat(60));
    console.log('QUERY 6: Users Absent and Task Not Submitted (15-Oct to 31-Oct 2020)');
    console.log('='.repeat(60));
    
    // Find users who were absent in the date range
    const absentUsers = await db.collection('attendance').find({
      date: {
        $gte: startDate,
        $lte: endDate
      },
      status: 'Absent'
    }).toArray();
    
    const absentUserIds = [...new Set(absentUsers.map(a => a.userId.toString()))];
    
    // Find tasks not submitted in the date range
    const notSubmittedTasks = await db.collection('tasks').find({
      assignedDate: {
        $gte: startDate,
        $lte: endDate
      },
      status: 'Not Submitted'
    }).toArray();
    
    const notSubmittedUserIds = [...new Set(notSubmittedTasks.map(t => t.userId.toString()))];
    
    // Find intersection: users who were absent AND have not submitted tasks
    const problematicUsers = absentUserIds.filter(uid => notSubmittedUserIds.includes(uid));
    
    const userDetails = await db.collection('users').find({
      _id: { $in: problematicUsers.map(id => new ObjectId(id)) }
    }).toArray();
    
    console.log('\nUsers who were absent AND did not submit tasks:');
    if (userDetails.length > 0) {
      userDetails.forEach(user => {
        const userAbsences = absentUsers.filter(a => a.userId.toString() === user._id.toString());
        const userMissingTasks = notSubmittedTasks.filter(t => t.userId.toString() === user._id.toString());
        
        console.log(`  ${user.name} (${user.userId})`);
        console.log(`    Absent days: ${userAbsences.length}`);
        console.log(`    Tasks not submitted: ${userMissingTasks.length}`);
        userMissingTasks.forEach(task => {
          console.log(`      - ${task.taskName}`);
        });
        console.log('');
      });
      console.log(`\nTotal Users: ${userDetails.length}`);
    } else {
      console.log('\nNo users found who were both absent and did not submit tasks in this period.');
    }

    console.log('\n' + '='.repeat(60));
    console.log('All queries completed successfully!');
    console.log('='.repeat(60));

  } catch (error) {
    console.error('Error running queries:', error);
  } finally {
    await client.close();
    console.log('\nMongoDB connection closed');
  }
}

// Run the queries
runQueries();

