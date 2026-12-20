const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();
const PORT = 3000;
function servePage(file) {
    return (req, res) => {
        const location = path.join(__dirname, file);
        fs.readFile(location, 'utf8', (err, html) => {
            if (err) {
                console.error(err);
                return res.status(500).send('Cannot load page');
            }
            res.type('html').send(html);
        });
    };
}
app.get(['/', '/home'], servePage('home.html'));
app.get('/about', servePage('about.html'));
app.get('/contact', servePage('contact.html'));
app.get('/style.css', (req, res) => {
    res.sendFile(path.join(__dirname, 'style.css'));
});
app.use((req, res) => {
    res.status(404).send('Page not found');
});
app.listen(PORT, () => {
    console.log('Server running at http://localhost:' + PORT);
});
