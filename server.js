const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static(path.join(__dirname, 'public')));

let doc = { text: 'Welcome to collaborative editor. Start typing...' };

io.on('connection', (socket) => {
  console.log('a user connected', socket.id);
  socket.emit('init', doc);
  socket.on('update', (newDoc) => {
    doc = newDoc;
    socket.broadcast.emit('remote-update', doc);
  });
  socket.on('disconnect', ()=> console.log('user disconnected', socket.id));
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, ()=> console.log('Realtime Collab app listening on', PORT));
