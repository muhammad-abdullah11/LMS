const {Assignment} = require("../models/assignment.model");
const Course = require("../models/course.model");
const User = require("../models/user.model");

//create assignment
module.exports.createAssignments = async(req,res)=>{

    const {title,description,course,author,dueDate,maxMarks,fileName,allowSubmissionsAfterDueDate,isPublic,typeSubmission} = req.   
    body;
    
    if(!title  || !course || !author || !dueDate || !maxMarks){
        return res.status(400).json({message:"All field required!"})
    };
    
    try {

        const isCourseExist = await Course.findById(course)
        if(isCourseExist == null || isCourseExist == undefined){
            return res.status(404).json({message:"Course not found!"});
        };
        const isAuthorExist = await User.findById(author);
        if(isAuthorExist == null || isAuthorExist == undefined){
            return res.status(404).json({message:"Author not found!"});
        };

        let attachments = null;
        if (req.uploadInfo) {
            attachments = {
                filename: fileName,
                url: req.uploadInfo.url,
            };
        }

        const newAssignment  = new Assignment({title,description,course,author, dueDate,maxMarks,attachments,allowSubmissionsAfterDueDate,isPublic,typeSubmission});

        await newAssignment.save()
            
        return res.status(201).json({success:true,message:"New Assignment created successfully",Assignment:newAssignment})

    } catch (error) {
  
            console.log(error);
            return res.status(500).json({message:"Internal server error"})        
    }
}; 

//get assignments by course id
module.exports.getAssignmentsByCourse = async (req,res) => {
    const {id,isPublic} = req.params;
    if(!id){
        return res.status(400).json({message:"Id is required!"})
    }

    try {
       const filter = { course: id };
        if (isPublic =="true") {filter.isPublic = true;}
        const course = await Course.findById(id);
        if(!course){
        return res.status(400).json({message:"Course not found"})
        }
        const AllAssignments = await Assignment.find(filter).select('title isPublic _id')
        if(!AllAssignments){
            return res.status(400).json({message:"Assignments not found on this course"});

        };
        return res.status(200).json({success:true,message:`All assignments are found of ${course.name}`,Assignment:AllAssignments});
    
    } catch (error) {
        console.log(error);    
        return res.status(500).json({message:"Internal server error"})
    }
};

// get list of all assignments
module.exports.getAllAssignmentsName = async (req,res) => {

      try {
          const Assignments = await Assignment.find({})

      } catch (error) {
        console.log(error);
        return res.status(500).json({message:"Internal server error"});

      }
  
}

//upload student assignments 
module.exports.assignmentsSubmissions = async (req, res) => {
  const { aId, sId } = req.params;
  const { remarks, filename } = req.body;

  if (!aId || !sId) {
    return res.status(400).json({
      message: "Assignment ID and Student ID are required!"
    });
  }

  if(!req.file){
    return res.status(400).json({message:"File is required"})
  }
  try {
    const assignment = await Assignment.findById(aId);
    if (!assignment) {
      return res.status(404).json({ message: "Assignment not found" });
    }

    const submission = {
      student: sId,
      files: req.uploadInfo
        ? 
          {
              filename: filename || req.file.originalname,
              url: req.uploadInfo.url
          }
        : [], 
      remarks: remarks || ""
    };

    assignment.submissions.push(submission);
    await assignment.save();

    return res.status(200).json({
      success: true,
      message: "Assignment submitted successfully",
      assignment
    });

  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Internal server error",
      error: error.message
    });
  }
};

// get assignment by assignment ID
module.exports.getAssignmentById = async (req,res) => {

  const {id,uId} = req.params;
  if(!id){
    return res.status(400).json({message:"Id is required!"})
  };

  try {

    const assignment = await Assignment.findById(id).select("-submissions");
      if(!assignment){
        return res.status(404).json({message:"Assignment not found"})
      };
      const submissionStatus = await Assignment.findOne({_id:id,"submissions.student": uId}).select("submissions.submittedAt submissions.files submissions.remarks -_id");

      return res.status(200).json({success:true,message:"Assignment found successfully",assignment,submissionStatus});

  } catch (error) {
    
     console.log(error);
     return res.status(500).json({message:"Internal server error"}); 
  }
  
}

//teacher routes
module.exports.getAssignmentBySubmission = async (req,res) => {

  const {id} = req.params;
  if(!id){
    return res.status(400).json({message:"Id is required!"})
  };

  try {

    const assignment = await Assignment.findById(id)
    .populate("submissions.student","fullName email")
    .populate("course","title enrolledStudents")
    .populate({
    path: 'course',
    populate: {
      path: 'enrolledStudents',
      select: 'fullName email -_id'}});
    if(!assignment){
        return res.status(404).json({message:"Assignment not found"})
      };
      
      return res.status(200).json({success:true,message:"Assignment found successfully",assignment});

  } catch (error) {
    
     console.log(error);
     return res.status(500).json({message:"Internal server error"}); 
  }
  
}


// toggle privacy of isPublic ,typeSubmission,allowSubmissionsAfterDueDate of a assignment
module.exports.togglePrivacy = async (req, res) => {
    const { id, item } = req.params;

    if (!id) {
        return res.status(400).json({ message: "assignment ID is required!" });
    }
    if (!item) {
        return res.status(400).json({ message: "assignment Item is required!" });
    }

    try {
        const assignment = await Assignment.findById(id).select("-submissions");

        if (!assignment) {
            return res.status(404).json({ message: "assignment not found!" });
        }

        let newValue;

        if (item === "isPublic") {
            assignment.isPublic = !assignment.isPublic;
            newValue = assignment.isPublic;
        } else if (item === "typeSubmission") {
            assignment.typeSubmission = !assignment.typeSubmission;
            newValue = assignment.typeSubmission;
        } else if(item === "allowSubmissionsAfterDueDate"){
                assignment.allowSubmissionsAfterDueDate = !assignment.allowSubmissionsAfterDueDate;
            newValue = assignment.allowSubmissionsAfterDueDate;
        } else {
            return res.status(400).json({ message: "Invalid item field!" });
        }

        await assignment.save();

        return res.status(200).json({
            success: true,
            message: `assignment ${item} changed to ${newValue} successfully`,
            assignment,
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Internal server error" });
    }
};


// edit assignment --
module.exports.editAssignment = async (req,res) => {
  const {id} = req.params;
  if(!id){
    return res.status(400).json({message:"Assignment ID is required!"})
  };
  const {title,description,course,author,dueDate,maxMarks,fileName,allowSubmissionsAfterDueDate,isPublic,typeSubmission} = req.   
    body;

    let attachments = null;
        if (req.uploadInfo) {
            attachments = {
                filename: fileName,
                url: req.uploadInfo.url,
            };
        }
    
  try {
    const assignment = await Assignment.findByIdAndUpdate(id,
        {title,description,course,author, dueDate,maxMarks,attachments,allowSubmissionsAfterDueDate,isPublic,typeSubmission
    },{new:true})
    
    if(!assignment){
      return res.status(404).json({message:"Assignment not found!"})
    }
    return res.status(201).json({success:true,message:"Assignment updated successfully",assignment})


  } catch (error) {
             console.log(error);
            return res.status(500).json({message:"Internal server error"})        
   
  }
}

//delete a assignment
module.exports.deleteAssignment = async (req,res) => {
  const {id} = req.params;
  try {
    const assignment = await Assignment.findByIdAndDelete(id);
    if(!assignment){
      return res.status(404).json({message:"Assignment not found!"})
    };
    return res.status(200).json({success:true,message:"Assignment deleted successfully"})
  } catch (error) {
    console.log(error);
    return res.status(500).json({message:"Internal server error"})
  }
}