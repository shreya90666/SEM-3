const express = require('express');
const path = require('path');
const app = express();
const pages = path.join(__dirname, 'public');

app.use((req, res, next) => {
    console.log(req.method, req.path);
    next();
});

app.use(express.static(pages));
app.get('/', (req, res) => res.sendFile(path.join(pages, 'home.html')));
app.get('/about', (req, res) => res.sendFile(path.join(pages, 'about.html')));
app.get('/contact', (req, res) => res.sendFile(path.join(pages, 'contact.html')));

app.listen(3000, '127.0.0.1', () => {
    console.log('Website running at http://127.0.0.1:3000');
});
