/* const http =  require('http');
server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Hello World\n');
});

server.listen(3000, () => {
    console.log('Server running at http://localhost:3000/');
}); */

//const express = require('express');
import express from 'express';
import { EventEmitter } from 'node:events';
const app = express();
const port = 3000;


const evnt = new EventEmitter("customEvent", { maxListeners: 10 });

evnt.on("customEvent", (data) => {
  console.log(`Received custom event with data: ${data}`);
});

evnt.emit("customEvent", "Hello, World!");  

app.get('/', (req, res) => {
  res.send('Hello World!!!!!');
  event.emit("customEvent", "Hello, World!");
});



app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});