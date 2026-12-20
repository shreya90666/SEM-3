const students = db.getSiblingDB('studentDB').getCollection('students');
const batch = new ObjectId();
const result = students.insertMany([
    {name: 'Aditi', age: 19, course: 'CSE', demoBatch: batch},
    {name: 'Riya', age: 21, course: 'CSE-DS', demoBatch: batch},
    {name: 'Aman', age: 22, course: 'IT', demoBatch: batch},
    {name: 'Neha', age: 20, course: 'CSE', demoBatch: batch},
    {name: 'Kabir', age: 23, course: 'ECE', demoBatch: batch}
]);
print('Inserted records:'); printjson(result);
print('Students older than 20:'); printjson(students.find({age: {$gt: 20}}).toArray());
print('Update age:'); printjson(students.updateOne({_id: result.insertedIds[0]}, {$set: {age: 21}}));
print('Delete one:'); printjson(students.deleteOne({_id: result.insertedIds[4]}));
print('Remaining demo students:'); printjson(students.find({demoBatch: batch}).toArray());
