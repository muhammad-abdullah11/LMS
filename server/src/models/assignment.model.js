const mongoose = require("mongoose");

const submissionSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    submittedAt: { type: Date, default: Date.now },
    files: { filename: String, url: String },
    remarks: { type: String },
    marks: { type: Number, min: 0 },
  },
);


const assignmentSchema = new mongoose.Schema(
  {
    title: { type: String, required: [true, "Title required"], trim: true },
    description: { type: String },
    course: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Course",
      required: true,
      index: true,
    },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    allowSubmissionsAfterDueDate :{
        type:Boolean,
        default:true
    },
    isPublic:{
        type:Boolean,
        default:true
    },
    typeSubmission:{
        type:Boolean,
        required:true
    },
    dueDate: { type: Date, required: [true, "Due date required"] },
    maxMarks: { type: Number, default: 100, min: 0 },
    attachments: { filename: String, url: String },
    submissions: [submissionSchema] 
  },
  { timestamps: true }
);

const Assignment = mongoose.model("Assignment", assignmentSchema);

module.exports = {  
  Assignment,
  submissionSchema
};
