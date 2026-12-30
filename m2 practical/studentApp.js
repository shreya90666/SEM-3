const express = require('express');
const mongoose = require('mongoose');
const app = express();
app.use(express.json());
const studentSchema = new mongoose.Schema({
    name: { type: String, required: true, trim: true },
    age: { type: Number, required: true, min: 1, max: 120 },
    course: { type: String, required: true, trim: true }
});
const Student = mongoose.model('Student', studentSchema, 'students');
app.get('/students', async (req, res) => {
    try { res.json(await Student.find()); }
    catch (err) { res.status(500).json({ message: err.message }); }
});
app.get('/students/:id', async (req, res) => {
    try {
        if (!mongoose.isObjectIdOrHexString(req.params.id)) {
            return res.status(400).json({ message: 'Invalid ID' });
        }
        const student = await Student.findById(req.params.id);
        if (!student) return res.status(404).json({ message: 'Student not found' });
        res.json(student);
    } catch (err) { res.status(400).json({ message: err.message }); }
});
app.post('/students', async (req, res) => {
    try { res.status(201).json(await Student.create(req.body)); }
    catch (err) { res.status(400).json({ message: err.message }); }
});
app.put('/students/:id', async (req, res) => {
    try {
        if (!mongoose.isObjectIdOrHexString(req.params.id)) {
            return res.status(400).json({ message: 'Invalid ID' });
        }
        const student = await Student.findByIdAndUpdate(req.params.id, req.body,
            { new: true, runValidators: true });
        if (!student) return res.status(404).json({ message: 'Student not found' });
        res.json(student);
    } catch (err) { res.status(400).json({ message: err.message }); }
});
app.delete('/students/:id', async (req, res) => {
    try {
        if (!mongoose.isObjectIdOrHexString(req.params.id)) {
            return res.status(400).json({ message: 'Invalid ID' });
        }
        const student = await Student.findByIdAndDelete(req.params.id);
        if (!student) return res.status(404).json({ message: 'Student not found' });
        res.json({ message: 'Student deleted', student });
    } catch (err) { res.status(400).json({ message: err.message }); }
});
app.get('/', (req, res) => res.sendFile(__dirname + '/studentForm.html'));
app.get('/health', (req, res) => res.json({ status: 'ok' }));
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/studentDB';
mongoose.connect(MONGO_URI).then(() => {
    console.log('MongoDB connected');
    app.listen(PORT, () => console.log('Server running at http://localhost:' + PORT));
}).catch(err => { console.error('MongoDB error:', err.message); process.exitCode = 1; });
