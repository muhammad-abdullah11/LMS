const Announcement = require("../models/announcement.model");
const Department = require("../models/department.model")

// create announcement
module.exports.createAnnouncement = async (req, res) => {
    const { title, message, author, department, expiresAt ,fileName} = req.body;

    if (!title || !message || !author || !department || !expiresAt) {
        return res.status(400).json({ message: "All fields are required!" });
    }

    try {
        const isDepartment = await Department.findOne({ name: department });

        if (!isDepartment) {
            return res.status(404).json({ message: "Department not found" });
        }

        let attachments = null;
        if (req.uploadInfo) {
            attachments = {
                filename: fileName,
                url: req.uploadInfo.url,
            };
        }

        const newAnnouncement = new Announcement({
            title,
            message,
            author,
            department: isDepartment._id,
            expiresAt,
            attachments,
        });

        await newAnnouncement.save();

        return res.status(201).json({
            success: true,
            message: "New Announcement created successfully",
            announcement: newAnnouncement,
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Internal server error" });
    }
};

// get announcements by department name???
module.exports.getAnnouncementByDepartment = async(req,res)=>{
    try {
        const announcements = await Announcement.find({department:req.user.department}).select("title message attachments")
        if(!announcements){
            return res.status(404).json({message:"Announcement not found!"})
        }
        return res.status(200).json({success:true,message:"Announcements fetch successfully",TotalAnnouncements:announcements.length,announcements})
    
    } catch (error) {
        console.log(error)
        return res.status(500).json({message:"Internal server error"})

    }
};


// get all announcement of every department
module.exports.getAllAnnouncement = async(req,res)=>{
    
    try {
        const announcements = await Announcement.find()
        .select("title message attachments author")
        .populate("department","name")
        .populate("author","fullName email")

        if(announcements==null){
            return res.status(404).json({message:"Announcement not found!"})
        }
        return res.status(200).json({success:true,message:"Announcements fetch successfully",TotalAnnouncements:announcements.length,announcements})
    
    } catch (error) {
        console.log(error)
        return res.status(500).json({message:"Internal server error"})

    }
};

// delete a announcement
module.exports.deleteAnnouncement = async (req,res) => {
    const {id} = req.params;
    if(!id){
        return res.status(400).json({message:"Announcement ID is required!"})
    };

    try {
        const announcement = await Announcement.findByIdAndDelete(id);
        if(!announcement){
            return res.status(404).json({message:"Announcement not found"})
        };
        return res.status(200).json({success:true,message:"Announcement deleted successfully"})
    } catch (error) {
        console.log(error);
        return res.status(500).json({message:"Internal server error"})
    }
};

//edit announcement
module.exports.editAnnouncement = async (req,res) => {
    const {id} = req.params;
    
    if(!id){
        return res.status(400).json({message:"Announcement ID is required!"})
    };

    const { title, message, author, department, expiresAt ,fileName} = req.body;

    if (!title || !message || !author || !department || !expiresAt) {
        return res.status(400).json({ message: "All fields are required!" });
    }

            let attachments = null;
        if (req.uploadInfo) {
            attachments = {
                filename: fileName,
                url: req.uploadInfo.url,
            };
        }
        const isDepartment = await Department.findOne({ name: department });

        if (!isDepartment) {
            return res.status(404).json({ message: "Department not found" });
        }


    try {
        const announcement = await Announcement.findByIdAndUpdate(id,{            title,
            message,
            author,
            department: isDepartment._id,
            expiresAt,
            attachments,
},{new:true})

if(!announcement){
    return res.status(404).json({message:"Announcement not found"})
};
return res.status(200).json({success:true,message:"Announcement Updated successfully",announcement})
    } catch (error) {
        console.log(error);
        return res.status(500).json({message:"Internal server error"})
    }
}

// get announcement by id
module.exports.getAnnouncementById = async (req,res) => {
    const {id} = req.params;
    if(!id){
        return res.status(400).json({message:"Announcement ID is required!"})
    };

    try {
        const announcement = await Announcement.findById(id);
        if(!announcement){
            return res.status(404).json({message:"Announcement not found"})
        };
        return res.status(200).json({success:true,message:"Announcement found successfully",announcement})
    } catch (error) {
        console.log(error);
        return res.status(500).json({message:"Internal server error"})
    }
};
