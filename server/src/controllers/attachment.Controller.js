const Attachment = require("../models/attachment.model");
const Course = require("../models/course.model");


//create Attachment
module.exports.createAttachment = async (req,res) => {
    const {courseId,userId,title,typeSubmission,fileName,isPublic,description,maxMarks,dueDate,allowSubmissionsAfterDueDate} = req.body;
    if(!courseId){
        return res.status(400).json({message:"course ID is required!"})
    };

    const files=[{fileName: fileName || req?.uploadInfo?.filename,
            fileUrl:req?.uploadInfo?.url,
            }];
    try {
        const attachment = new Attachment({
            title,
            typeSubmission,
            course:courseId,
            author:userId,
            description,
            files,
            maxMarks,
            dueDate,
            allowSubmissionsAfterDueDate,
            isPublic
        });
        await attachment.save();
        return res.status(201).json({success:true,message:"attachment created successfully",attachment})
    } catch (error) {
        console.log(error);
        return res.status(500).json({message:"Internal server error"})
    }
}

//add new files in the existing attachment
module.exports.editAttachment = async (req,res) => {
    const {id} = req.params;
    const {fileName} = req.body;
    if(!id){
        return res.status(400).json({message:"Attachment ID is required!"})
    };

    try {
        const attachment = await Attachment.findById(id).select("files")
        if(!attachment){
        return res.status(404).json({message:"Course not found"})
        };
        const newFile = {fileName: fileName || req?.file?.originalname,
            fileUrl:req?.uploadInfo?.url,
            }

            attachment.files.push(newFile);
            await attachment.save();
            
            return res.status(200).json({success:true,message:"File added successfully",attachment
            });

    } catch (error) {
        console.log(error);
        return res.status(500).json({message:"Internal server error"});
    }
    
}

// get attachment by id
//teacher route
module.exports.getAttachmentByIdSubmission = async (req,res) => {
    const {id} = req.params;
    if(!id){
        return res.status(400).json({message:"Attachment ID is required!"})
    };
    try {
        const attachment = await Attachment.findById(id)
        .populate("submissions.student","fullName email")
        .populate("course","title enrolledStudents")
        .populate({
            path: 'course',
            populate: {
            path: 'enrolledStudents',
            select: 'fullName email -_id'}});
    
        if(!attachment){
            return res.status(404).json({message:"Attachment not found!"})
        };
        return res.status(200).json({success:true,message:"Attachment found successfully",attachment});

    } catch (error) {
        console.log(error);
        return res.status(500).json({message:"Internal server error"});
    }
}

// student route
module.exports.getAttachmentById = async (req,res) => {
  const {id,uId} = req.params;
  if(!id){
    return res.status(400).json({message:"Id is required!"})
  };

  try {
    const attachment = await Attachment.findById(id).select("-submissions");
      if(!attachment){
        return res.status(404).json({message:"attachment not found"})
      };
      const submissionStatus = await Attachment.findOne({_id:id,"submissions.student": req.user._id}).select("submissions.submittedAt submissions.files submissions.remarks submissions.marks -_id");
      return res.status(200).json({success:true,message:"attachment found successfully",attachment,submissionStatus});
  } catch (error) {
    
     console.log(error);
     return res.status(500).json({message:"Internal server error"}); 
  }
  
}


//get attachment by course
module.exports.getAttachmentByCourse = async (req,res) => {
    const {id,isPublic} = req.params
        
    if(!id){
        return res.status(400).json({message:"Course ID is required!"})
    };

    try {
        const filter = { course: id };
        if (isPublic =="true") {filter.isPublic = true;}
        const attachments = await Attachment.find(filter).select('title isPublic _id');
        if(!attachments){
        return res.status(404).json({message:"attachments not found"})
        };

        return res.status(200).json({success:true,message:"attachment found successfully",attachments})

    } catch (error) {

        console.log(error);
        return res.status(500).json({message:"Internal server error"});
        
    }
    
}


// submission by attachment
module.exports.attachmentsSubmissions = async (req, res) => {
  const { aId, sId } = req.params;
  const { remarks, filename } = req.body;

  if (!aId || !sId) {
    return res.status(400).json({
      message: "attachment ID and Student ID are required!"
    });
  }

  if(!req.file){
    return res.status(400).json({message:"File is required"})
  }
  try {
    const attachment = await Attachment.findById(aId);
    if (!attachment) {
      return res.status(404).json({ message: "attachment not found" });
    }

    const submission = {
      student: sId,
      files: req.uploadInfo
        ? 
          {
              filename: filename || req.uploadInfo.filename,
              url: req.uploadInfo.url
          }
        : [], 
      remarks: remarks || ""
    };

    attachment.submissions.push(submission);
    await attachment.save();

    return res.status(200).json({
      success: true,
      message: "attachment submitted successfully"
    });

  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Internal server error",
      error: error.message
    });
  }
};


//making attachment set as isPublic and changing the type submissions
module.exports.togglePrivacy = async (req, res) => {
    const { id, item } = req.params;

    if (!id) {
        return res.status(400).json({ message: "Attachment ID is required!" });
    }
    if (!item) {
        return res.status(400).json({ message: "Attachment Item is required!" });
    }

    try {
        const attachment = await Attachment.findById(id).select("-submissions");

        if (!attachment) {
            return res.status(404).json({ message: "Attachment not found!" });
        }

        let newValue;

        if (item === "isPublic") {
            attachment.isPublic = !attachment.isPublic;
            newValue = attachment.isPublic;
        } else if (item === "typeSubmission") {
            attachment.typeSubmission = !attachment.typeSubmission;
            newValue = attachment.typeSubmission;
        } else if(item === "allowSubmissionsAfterDueDate"){
                attachment.allowSubmissionsAfterDueDate = !attachment.allowSubmissionsAfterDueDate;
            newValue = attachment.allowSubmissionsAfterDueDate;
        } else {
            return res.status(400).json({ message: "Invalid item field!" });
        }

        await attachment.save();

        return res.status(200).json({
            success: true,
            message: `Attachment ${item} changed to ${newValue} successfully`,
            attachment,
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Internal server error" });
    }
};


//edit-attachment--
module.exports.updateAttachment = async (req,res) => {
  const {id} = req.params;
  if(!id){
    return res.status(400).json({message:"Attachment ID is required!"})
  };
  const {title,description,course,author,dueDate,maxMarks,fileName,allowSubmissionsAfterDueDate,isPublic,typeSubmission} = req.   
    body;

    const updateData = {title,description,course,author,dueDate,maxMarks,allowSubmissionsAfterDueDate,isPublic,typeSubmission};
    if (req.uploadInfo) {
        updateData.files = [{
            fileName: fileName || req.uploadInfo.filename,
            fileUrl: req.uploadInfo.url
        }];
    }
    
  try {
    const attachment = await Attachment.findByIdAndUpdate(id, updateData, {new:true})
    
    if(!attachment){
      return res.status(404).json({message:"Assignment not found!"})
    }
    return res.status(201).json({success:true,message:"Assignment updated successfully",attachment})


  } catch (error) {
             console.log(error);
            return res.status(500).json({message:"Internal server error"})        
   
  }
}

// delete a attachment
module.exports.deleteAttachment = async (req,res) => {
  const {id} = req.params;
  try {
    const attachment = await Attachment.findByIdAndDelete(id);
    if(!attachment){
      return res.status(404).json({message:"Attachment not found!"})
    };
    return res.status(200).json({success:true,message:"AAttachment deleted successfully"})
  } catch (error) {
    console.log(error);
    return res.status(500).json({message:"Internal server error"})
  }
}
