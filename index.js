const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 8080;

const server = http.createServer((req, res) => {
    let requestUrl = req.url.replace(/\/$/, '') || '/';

    let filePath;
    let statusCode = 200;
    if (requestUrl === '/') {
        filePath = path.join(__dirname, 'index.html');
    } else if (requestUrl === '/about') {
        filePath = path.join(__dirname, 'about.html');
    } else if (requestUrl === '/contact-me') {
        filePath = path.join(__dirname, 'contact-me.html');
    } else {
        filePath = path.join(__dirname, '404.html');
        statusCode = 404;
    }

    fs.readFile(filePath, (err, content) => {
        if (err) {
            res.writeHead(500, { 'Content-Type': 'text/plain' });
            res.end('Server Error');
        } else {
            res.writeHead(statusCode, { 'Content-Type': 'text/html' });
            res.end(content, 'utf8');
        }
    });
});

server.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});