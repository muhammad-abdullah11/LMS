const mongoose = require('mongoose');

const departmentSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, unique: true },
  code: { type: String, trim: true, required: true, unique: true },
  description: { type: String, trim: true },
  courses: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Course' }],
  enrolledStudents: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }]
}, { timestamps: true });

departmentSchema.index({ name: 1 });

module.exports = mongoose.models.Department || mongoose.model('Department', departmentSchema);
