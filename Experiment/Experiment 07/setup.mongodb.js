const studentDB = db.getSiblingDB('studentDB');
if (!studentDB.getCollectionNames().includes('students')) {
    studentDB.createCollection('students');
}
print('Database: ' + studentDB.getName());
printjson(studentDB.getCollectionNames());
