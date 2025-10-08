//Importer http module
const http = require('http');

//Serverkonfiguration
const hostname = '127.0.0.1';
const port = 3000;

//Opret server
//Callback funktion der håndtere requests -> statuscode 200 = OK
const server = http.createServer((req, res) => {
    if (req.url === '/') {
        res.statusCode = 200;
        res.setHeader('Content-Type', 'text/plain');
        res.end('Velkommen til MiniTube');
    } else if (req.url === '/video') {
        res.statusCode = 200;
        res.setHeader('Content-Type', 'text/plain');
        res.end('Video afspilles: "Javascript for beginners"');
    } else {
        res.statusCode = 404;
        res.setHeader('Content-Type', 'text/plain');
        res.end('404: Siden findes ikke');
    }
});

//Starter serveren
server.listen(port, hostname, () => {
    console.log(`Server kører på http://${hostname}:§{port}/`);
});