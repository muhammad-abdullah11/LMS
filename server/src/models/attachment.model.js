const mongoose = require("mongoose");
const { submissionSchema} = require("./assignment.model");

const attachmentSchema = new mongoose.Schema({
    author:{
         type: mongoose.Schema.Types.ObjectId,
         ref: "User",     
        require:true
    },
    course:{
         type: mongoose.Schema.Types.ObjectId,
         ref: "Course",     
        require:true,
    },
    title: {              
        type: String,
        default: null
    },
    description: { type: String },
    typeSubmission:{
        type:Boolean,
        required:true
    },
    allowSubmissionsAfterDueDate :{
        type:Boolean,
        default:true
    },
    maxMarks:{type:Number},
    dueDate:{type:String},
    files: [
        {
            fileName: String,
            fileUrl: String
        }
    ],
    submissions: [submissionSchema],
    isPublic:{
        type:Boolean,
        default:true
    },
},{timestamps:true})

const Attachment = new mongoose.model("Attachment",attachmentSchema);
module.exports = Attachment;