const express = require('express');
const Student = require('./models/student');
const app = express();
const students = new Map();

app.use(express.json());

app.post('/students', (req, res) => {
    const { name, rollno } = req.body || {};
    if (!Student.validName(name) || !Student.validRoll(rollno)) {
        return res.status(400).json({ message: 'Enter a name and numeric roll number' });
    }
    const student = new Student(name, rollno);
    if (students.has(student.rollno)) {
        return res.status(409).json({ message: 'Roll number already exists' });
    }
    students.set(student.rollno, student);
    res.status(201).json({ message: 'Student created', student });
});

app.get('/students', (req, res) => {
    res.json({ students: Array.from(students.values()) });
});

app.put('/students/:rollno', (req, res) => {
    const student = students.get(req.params.rollno);
    if (!student) return res.status(404).json({ message: 'Student not found' });

    const { name, rollno } = req.body || {};
    if (!Student.validName(name) ||
        (rollno !== undefined && String(rollno) !== student.rollno)) {
        return res.status(400).json({ message: 'Enter a valid name and keep the same roll number' });
    }
    student.name = name.trim();
    res.json({ message: 'Student updated', student });
});

app.delete('/students/:rollno', (req, res) => {
    if (!students.delete(req.params.rollno)) {
        return res.status(404).json({ message: 'Student not found' });
    }
    res.json({ message: 'Student deleted' });
});

app.listen(3000, '127.0.0.1', () => {
    console.log('Student API running at http://127.0.0.1:3000/students');
});
