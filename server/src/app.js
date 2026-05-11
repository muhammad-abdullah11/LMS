const express = require('express');
const http = require("http");
const { Server } = require("socket.io");
const cors = require('cors');
const { initSocket } = require('./sockets/socket.Io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

initSocket(io);



const cookieParser = require('cookie-parser');
require('dotenv').config();



app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(cookieParser());



// Import routes
const authRoutes = require('./routes/auth.routes');
const userRoutes = require("./routes/user.routes");
const departmentRoutes = require("./routes/department.routes");
const courseRoutes = require("./routes/course.routes");
const classRoutes = require("./routes/class.routes");
const announcementRoutes = require("./routes/announcement.routes");
const assignmentRoutes = require("./routes/assignment.routes");
const attachmentRoute = require("./routes/attachment.routes");

app.use('/api/v1/auth/user', authRoutes);
app.use("/api/v1/user", userRoutes);
app.use("/api/v1/departments", departmentRoutes);
app.use("/api/v1/courses", courseRoutes);
app.use("/api/v1/classes", classRoutes);
app.use("/api/v1/announcements", announcementRoutes);
app.use("/api/v1/assignments", assignmentRoutes);
app.use("/api/v1/attachment", attachmentRoute);


module.exports = { app, server };