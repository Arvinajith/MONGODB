/**
 * Individual Query Functions for Zen Class Programme
 * Each query can be run independently
 */

const { MongoClient, ObjectId } = require('mongodb');
const uri = 'mongodb://localhost:27017';
const dbName = 'zenclass';

// Connect to database
async function getDB() {
  const client = new MongoClient(uri);
  await client.connect();
  return { db: client.db(dbName), client };
}

// ============================================
// Query 1: Find all topics and tasks taught in October 2020
// ============================================
async function query1_TopicsAndTasksInOctober() {
  const { db, client } = await getDB();
  try {
    const octoberStart = new Date('2020-10-01');
    const octoberEnd = new Date('2020-10-31');
    
    const topics = await db.collection('topics').find({
      date: {
        $gte: octoberStart,
        $lte: octoberEnd
      }
    }).toArray();
    
    const tasks = await db.collection('tasks').find({
      assignedDate: {
        $gte: octoberStart,
        $lte: octoberEnd
      }
    }).toArray();
    
    return { topics, tasks };
  } finally {
    await client.close();
  }
}

// ============================================
// Query 2: Company drives between 15-Oct-2020 and 31-Oct-2020
// ============================================
async function query2_CompanyDrivesInDateRange() {
  const { db, client } = await getDB();
  try {
    const startDate = new Date('2020-10-15');
    const endDate = new Date('2020-10-31');
    
    const drives = await db.collection('company_drives').find({
      date: {
        $gte: startDate,
        $lte: endDate
      }
    }).toArray();
    
    return drives;
  } finally {
    await client.close();
  }
}

// ============================================
// Query 3: Company drives with students who appeared
// ============================================
async function query3_CompanyDrivesWithStudents() {
  const { db, client } = await getDB();
  try {
    const drives = await db.collection('company_drives').find({}).toArray();
    
    const result = [];
    for (const drive of drives) {
      const students = await db.collection('users').find({
        _id: { $in: drive.students }
      }).toArray();
      
      result.push({
        drive: drive,
        students: students
      });
    }
    
    return result;
  } finally {
    await client.close();
  }
}

// ============================================
// Query 4: Number of problems solved by each user in codekata
// ============================================
async function query4_CodekataStatsByUser() {
  const { db, client } = await getDB();
  try {
    const stats = await db.collection('codekata').aggregate([
      {
        $group: {
          _id: '$userId',
          totalProblems: { $sum: 1 }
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
    
    return stats;
  } finally {
    await client.close();
  }
}

// ============================================
// Query 5: Mentors with mentee count > 15
// ============================================
async function query5_MentorsWithMoreThan15Mentees() {
  const { db, client } = await getDB();
  try {
    const mentorStats = await db.collection('users').aggregate([
      {
        $group: {
          _id: '$mentorId',
          menteeCount: { $sum: 1 }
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
    
    return mentorStats;
  } finally {
    await client.close();
  }
}

// ============================================
// Query 6: Users absent and task not submitted (15-Oct to 31-Oct 2020)
// ============================================
async function query6_AbsentUsersWithUnsubmittedTasks() {
  const { db, client } = await getDB();
  try {
    const startDate = new Date('2020-10-15');
    const endDate = new Date('2020-10-31');
    
    // Find users who were absent
    const absentUsers = await db.collection('attendance').find({
      date: {
        $gte: startDate,
        $lte: endDate
      },
      status: 'Absent'
    }).toArray();
    
    const absentUserIds = [...new Set(absentUsers.map(a => a.userId.toString()))];
    
    // Find tasks not submitted
    const notSubmittedTasks = await db.collection('tasks').find({
      assignedDate: {
        $gte: startDate,
        $lte: endDate
      },
      status: 'Not Submitted'
    }).toArray();
    
    const notSubmittedUserIds = [...new Set(notSubmittedTasks.map(t => t.userId.toString()))];
    
    // Find intersection
    const problematicUsers = absentUserIds.filter(uid => notSubmittedUserIds.includes(uid));
    
    const userDetails = await db.collection('users').find({
      _id: { $in: problematicUsers.map(id => new ObjectId(id)) }
    }).toArray();
    
    return {
      count: userDetails.length,
      users: userDetails
    };
  } finally {
    await client.close();
  }
}

// Export all query functions
module.exports = {
  query1_TopicsAndTasksInOctober,
  query2_CompanyDrivesInDateRange,
  query3_CompanyDrivesWithStudents,
  query4_CodekataStatsByUser,
  query5_MentorsWithMoreThan15Mentees,
  query6_AbsentUsersWithUnsubmittedTasks
};

// Example usage
if (require.main === module) {
  (async () => {
    console.log('Running individual queries...\n');
    
    console.log('Query 1: Topics and Tasks in October');
    const q1 = await query1_TopicsAndTasksInOctober();
    console.log(`Found ${q1.topics.length} topics and ${q1.tasks.length} tasks\n`);
    
    console.log('Query 2: Company Drives (15-Oct to 31-Oct)');
    const q2 = await query2_CompanyDrivesInDateRange();
    console.log(`Found ${q2.length} company drives\n`);
    
    console.log('Query 3: Company Drives with Students');
    const q3 = await query3_CompanyDrivesWithStudents();
    console.log(`Found ${q3.length} company drives with students\n`);
    
    console.log('Query 4: Codekata Stats');
    const q4 = await query4_CodekataStatsByUser();
    console.log(`Found ${q4.length} users with codekata records\n`);
    
    console.log('Query 5: Mentors with >15 Mentees');
    const q5 = await query5_MentorsWithMoreThan15Mentees();
    console.log(`Found ${q5.length} mentors with more than 15 mentees\n`);
    
    console.log('Query 6: Absent Users with Unsubmitted Tasks');
    const q6 = await query6_AbsentUsersWithUnsubmittedTasks();
    console.log(`Found ${q6.count} users who were absent and did not submit tasks\n`);
  })();
}

