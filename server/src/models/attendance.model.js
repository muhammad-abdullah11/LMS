const mongoose = require("mongoose")

const attendanceSchema = new mongoose.Schema({
    class:{ type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    student: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    status: { type: String, enum: ['present', 'absent', 'late', 'excused'], default: 'present' },
    startAt: { type: Date, default: Date.now },
    endAt: { type: Date, default: Date.now }
}, {timestamps:true})

const Attendance = mongoose.model("Attendance",attendanceSchema)

module.exports = Attendance;