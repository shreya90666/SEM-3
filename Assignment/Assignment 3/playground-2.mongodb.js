const college = db.getSiblingDB('college_db');
const students = college.getCollection('students');
const rollno = '2500321540177';

students.updateOne(
    { rollno },
    { $setOnInsert: { name: 'Shreya Sawan', branch: 'CSE-DS-A' } },
    { upsert: true }
);
printjson(students.findOne({ rollno }));
