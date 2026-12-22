const express = require('express');
const fs = require('fs');

const app = express();


fs.writeFileSync('welcome.html', '<h1>Welcome Page</h1>');
fs.writeFileSync('services.html', '<h1>Services Page</h1>');
fs.writeFileSync('gallery.html', '<h1>Gallery Page</h1>');


app.get('/', (req, res) => {
    res.send(fs.readFileSync('welcome.html', 'utf8'));
});


app.get('/services', (req, res) => {
    res.send(fs.readFileSync('services.html', 'utf8'));
});


app.get('/gallery', (req, res) => {
    res.send(fs.readFileSync('gallery.html', 'utf8'));
});


app.listen(3000, () => {
    console.log('Server running on port 3000');
});