const mongoose = require('mongoose')

const announcementSchema = new mongoose.Schema({
	title: {
		type: String,
		required: [true, 'Title is required'],
		trim: true,
		maxlength: [150, 'Title max length is 150 characters']
	},
	message: {
		type: String,
		required: [true, 'Message is required'],
		trim: true
	},
	author: {
		type: mongoose.Schema.Types.ObjectId,
		ref: 'User',
		required: true
	},
	audience: {
		type: String,
		enum: ['all', 'campus', 'department', 'course', 'custom'],
		default: 'all'
	},
	department: {
		type: mongoose.Schema.Types.ObjectId,
		ref: 'Department'
	},
	expiresAt: {
		type: Date
	},
	attachments: [
		{
			filename: String,
			url: String
		}
	]
}, { timestamps: true })

announcementSchema.index({ title: 'text', message: 'text' })

const Announcement = mongoose.model('Announcement', announcementSchema)
module.exports = Announcement
