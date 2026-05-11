const onlineUsers = {};

const logOnlineUsers = () => {
  console.log("Current Online Users:", onlineUsers);
};

const initSocket = (io) => {
  // Handle new connections
  io.on('connection', (socket) => {
    console.log('A user connected:', socket.id);

    // When a user logs in / joins, save their username
    socket.on('user_online', (username) => {
      onlineUsers[socket.id] = username;
      console.log('Online users:', Object.values(onlineUsers));
      io.emit('online_users', Object.values(onlineUsers)); // Send list to all clients
      logOnlineUsers();
    });

    // When a user disconnects
    socket.on('disconnect', () => {
      delete onlineUsers[socket.id];
      console.log('User disconnected:', socket.id);
      io.emit('online_users', Object.values(onlineUsers)); // Update list for all clients
      logOnlineUsers();
    });
  });
};

module.exports = { initSocket, logOnlineUsers };
