const mongoose = require("mongoose");

const attendanceSchema = new mongoose.Schema(
  {
    PresentStudent: [
      { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    ],
    AbsentStudent: [
      { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    ],   
  },
  { timestamps: true }
);

const Attendance = mongoose.model("Attendance", attendanceSchema);
module.exports = Attendance;

const classSchema = new mongoose.Schema(
  {
    className: {
      type: String,
      required: [true, "Class name is required"],
      trim: true,
    },
    instructor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "Instructor is required"],
      index: true,
    },
    course: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Course",
      required: [true, "Course is required"],
      index: true,
    },
    Date:{
      type:Date,
      default:Date.now
    },
    startTime: { type: String, default: Date.now },
    endTime: { type: String, default: Date.now },
    sessionType: {
      type: String,
      enum: ["lecture", "lab", "tutorial", "seminar", "other"],
      default: "lecture",
    },
    attendance: [attendanceSchema],
    allStudents: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
  },
  { timestamps: true }
);

// compound index for quick queries by course + date range
classSchema.index({ course: 1, startTime: 1 });

const Class = mongoose.model("Class", classSchema);
module.exports = Class;
