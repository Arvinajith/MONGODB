/**
 * Zen Class Programme - MongoDB Database Schema
 * 
 * Collections:
 * 1. users - Student information
 * 2. codekata - Coding problems solved by users
 * 3. attendance - Attendance records
 * 4. topics - Topics taught in the course
 * 5. tasks - Tasks assigned to users
 * 6. company_drives - Company drive information
 * 7. mentors - Mentor information
 */

// ============================================
// 1. USERS Collection Schema
// ============================================
/*
{
  _id: ObjectId,
  userId: String (unique),
  name: String,
  email: String (unique),
  batch: String,
  mentorId: ObjectId (reference to mentors),
  createdAt: Date
}
*/

// ============================================
// 2. CODEKATA Collection Schema
// ============================================
/*
{
  _id: ObjectId,
  userId: ObjectId (reference to users),
  problemId: String,
  problemName: String,
  difficulty: String (Easy/Medium/Hard),
  solvedDate: Date,
  language: String
}
*/

// ============================================
// 3. ATTENDANCE Collection Schema
// ============================================
/*
{
  _id: ObjectId,
  userId: ObjectId (reference to users),
  date: Date,
  status: String (Present/Absent),
  topicId: ObjectId (reference to topics)
}
*/

// ============================================
// 4. TOPICS Collection Schema
// ============================================
/*
{
  _id: ObjectId,
  topicId: String (unique),
  topicName: String,
  date: Date,
  mentorId: ObjectId (reference to mentors),
  description: String
}
*/

// ============================================
// 5. TASKS Collection Schema
// ============================================
/*
{
  _id: ObjectId,
  taskId: String (unique),
  taskName: String,
  assignedDate: Date,
  dueDate: Date,
  topicId: ObjectId (reference to topics),
  userId: ObjectId (reference to users),
  status: String (Submitted/Not Submitted),
  submittedDate: Date (null if not submitted)
}
*/

// ============================================
// 6. COMPANY_DRIVES Collection Schema
// ============================================
/*
{
  _id: ObjectId,
  driveId: String (unique),
  companyName: String,
  date: Date,
  students: [ObjectId] (array of user references who appeared),
  position: String,
  package: String
}
*/

// ============================================
// 7. MENTORS Collection Schema
// ============================================
/*
{
  _id: ObjectId,
  mentorId: String (unique),
  name: String,
  email: String (unique),
  batch: [String] (array of batches they mentor),
  specialization: String
}
*/

