const User = require("../models/user.model");
const Course = require("../models/course.model");
const Class = require("../models/class.model");
const { course } = require("../../constants");

// create class
module.exports.createClass = async (req, res) => {
  const {
    className,
    instructor,
    course,
    startTime,
    endTime,
  } = req.body;

  if (!className || !instructor || !course || !startTime || !endTime) {
    return res.status(400).json({ message: "All fields are required!" });
  }

  try {
    const isInstructor = await User.findById(instructor);

    if (isInstructor == null || isInstructor == undefined) {
      return res.status(404).json({ message: "Instructor not found!" });
    }

    const isCourse = await Course.findById(course);

    if (isCourse == null || isCourse == undefined) {
      return res.status(404).json({ message: "Course not found!" });
    }

    
    const newclass = new Class({
      className,
      instructor,
      course,
      startTime,
      endTime,
      allStudents: isCourse.enrolledStudents
    });

    await newclass.save();

    return res
      .status(201)
      .json({ success: true, message: "Class created successfully", newclass });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

//take and edit attendance per class
module.exports.takeAttendance = async(req,res)=>{
  const {id} = req.params;
  const {PresentStudent,AbsentStudent} = req.body;

  if(!id){
    return res.status(400).json({message:"Class Id is required!"})
  };

  try {
    const isClass = await Class.findById(id);
    if(!isClass){
      return res.status(404).json({message:"Class not found"});
    };
    
    const attendance={
      PresentStudent,
      AbsentStudent
    }
    isClass.attendance=attendance;
    await isClass.save();
    return res.status(200).json({message:"Class Attendance Update successfully"})

  } catch (error) {
      console.log(error);
      return res.status(500).json({message:"Internal server error"});
  }
}

// get student attendance per course
module.exports.getCourseAttendancePerStudent = async (req, res) => {
  const { userId, courseId } = req.params;
  if (!userId || !courseId) {
    return res
      .status(400)
      .json({ message: "All field required--userId-courseId" });
  }

  if (req.user.role === "student" && req.user._id.toString() !== userId) {
    return res.status(403).json({ message: "Access denied!" });
  }

  try {
  
    const attendance = await Class.find({
      "allStudents": userId,course:courseId
    }).populate({
            path: "instructor",
            select: "-_id fullName email"
      })
      .populate({
            path: "course",
            select: "-_id name title courseCode description"
      })
      return res.status(200).json({message:"All attendance fetch successfully ",totalClasses:attendance.length,attendance})
    } catch (error) {
        console.log(error)
        return res.status(500).json({message:"Internal server error"})
    }
};

//get all classes of a course
module.exports.getAllAttendances = async(req,res)=>{
  const {id} = req.params;
  if(!id){
    return res.status(400).json({message:"Course Id is required!"})
  };

  try {
    const classes = await Class.find({ course: id })
    .select("className createdAt")
    
    if(!classes){
      return res.status(400).json({message:"Classes not found"});
    }

    return res.status(200).json({success:true,message:"Classes found successfully",classes})
  } catch (error) {
    console.log(error);
    return res.status(500).json({message:"Internal server error"})
  }
}

// teacher route
//get a singular class by id
module.exports.getClassById = async (req,res) => {
  const {id} = req.params;
  if(!id){
    return res.status(400).json({message:"Class Id is required!"})
  };
  
  try {

    const classById = await Class.findById(id)
    .populate("course", "name title courseCode description")
    .populate("instructor","fullName email")
    .populate("allStudents","fullName email")
    .populate("attendance.PresentStudent","fullName email")
    .populate("attendance.AbsentStudent","fullName email")

    if(!classById){
      return res.status(400).json({message:"Class not found!"})
    };
    return res.status(200).json({success:true,message:"Class found successfully",class:classById});

  } catch (error) {
    
    console.log(error);
    return res.status(500).json({message:"Internal server error"});
  }
}