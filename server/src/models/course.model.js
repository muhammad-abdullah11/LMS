const mongoose = require('mongoose')

const courseSchema = new mongoose.Schema({    
    name: {
        type: String,
        required: [true, 'Name is required'],
        trim: true
    },
    title: {
        type: String,
        required: [true, 'Title is required'],
        trim: true
    },
    courseCode: {
        type: String,
        required: [true, 'Course code is required'],
        unique: true,
        uppercase: true,
        trim: true
    },
    description: {
        type: String,
        trim: true,
    },
    department: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Department',
        required: [true, 'Department is required'],
    },
    instructor: 
        { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    semester: 
       [{ type: Number, min: 1, max: 12 }],
    enrolledStudents: 
        [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    isActive: { 
        type: Boolean, 
        default: false
    }

}, { timestamps: true })


const Course = mongoose.model('Course', courseSchema)
module.exports = Course
