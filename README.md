# Zen Class Programme - MongoDB Database Design

This project contains a complete MongoDB database design for the Zen Class Programme with sample data and all required queries.

## Database Collections

1. **users** - Student information
2. **codekata** - Coding problems solved by users
3. **attendance** - Attendance records
4. **topics** - Topics taught in the course
5. **tasks** - Tasks assigned to users
6. **company_drives** - Company drive information
7. **mentors** - Mentor information

## Prerequisites

- MongoDB installed and running on `localhost:27017`
- Node.js installed
- npm installed

## Setup Instructions

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Insert Sample Data**
   ```bash
   npm run insert-data
   ```
   or
   ```bash
   node insertSampleData.js
   ```

3. **Run All Queries**
   ```bash
   npm run run-queries
   ```
   or
   ```bash
   node queries.js
   ```

## Database Schema

### Users Collection
```javascript
{
  _id: ObjectId,
  userId: String (unique),
  name: String,
  email: String (unique),
  batch: String,
  mentorId: ObjectId (reference to mentors)
}
```

### Codekata Collection
```javascript
{
  _id: ObjectId,
  userId: ObjectId (reference to users),
  problemId: String,
  problemName: String,
  difficulty: String (Easy/Medium/Hard),
  solvedDate: Date,
  language: String
}
```

### Attendance Collection
```javascript
{
  _id: ObjectId,
  userId: ObjectId (reference to users),
  date: Date,
  status: String (Present/Absent),
  topicId: ObjectId (reference to topics)
}
```

### Topics Collection
```javascript
{
  _id: ObjectId,
  topicId: String (unique),
  topicName: String,
  date: Date,
  mentorId: ObjectId (reference to mentors),
  description: String
}
```

### Tasks Collection
```javascript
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
```

### Company Drives Collection
```javascript
{
  _id: ObjectId,
  driveId: String (unique),
  companyName: String,
  date: Date,
  students: [ObjectId] (array of user references),
  position: String,
  package: String
}
```

### Mentors Collection
```javascript
{
  _id: ObjectId,
  mentorId: String (unique),
  name: String,
  email: String (unique),
  batch: [String] (array of batches),
  specialization: String
}
```

## Queries

### Query 1: Topics and Tasks in October 2020
Finds all topics and tasks that were taught/assigned in the month of October 2020.

### Query 2: Company Drives (15-Oct to 31-Oct 2020)
Finds all company drives that appeared between October 15, 2020 and October 31, 2020.

### Query 3: Company Drives with Students
Finds all company drives along with the list of students who appeared for each drive.

### Query 4: Codekata Problems Solved
Finds the number of problems solved by each user in codekata.

### Query 5: Mentors with More than 15 Mentees
Finds all mentors who have more than 15 mentees.

### Query 6: Absent Users with Unsubmitted Tasks (15-Oct to 31-Oct 2020)
Finds the number of users who were absent and did not submit tasks between October 15, 2020 and October 31, 2020.

## File Structure

```
mongoDB/
├── schema.js              # Database schema documentation
├── insertSampleData.js    # Script to insert sample data
├── queries.js             # All required queries
├── package.json           # Node.js dependencies
└── README.md              # This file
```

## Sample Data

The sample data includes:
- 4 mentors
- 20 users (students)
- 8 topics (including October topics)
- 8 tasks (including October tasks)
- Multiple attendance records
- Multiple codekata records
- 6 company drives (including October drives)

## Notes

- All dates in the sample data are from October 2020 for testing purposes
- The database name is `zenclass`
- MongoDB connection string: `mongodb://localhost:27017`
- Make sure MongoDB is running before executing the scripts

## Troubleshooting

If you encounter connection errors:
1. Make sure MongoDB is running: `mongod` or start MongoDB service
2. Check if MongoDB is running on the default port (27017)
3. Update the connection string in the scripts if using a different MongoDB instance

