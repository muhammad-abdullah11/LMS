const User  = require("../models/user.model");
const Course = require("../models/course.model")
const Department = require("../models/department.model");


// get current user
module.exports.getCurrentUser = async (req,res)=>{
    try {
        if(req.user){
            return res.status(200).json({message:"Current user Profile",user:req.user})
        }
    } catch (error) {
        console.log("Error in current user profile",error)
        return res.status(500).json({message:"Error in fetching current user"})
        
    }   
}

// get users on the base on role and semester
module.exports.getAllUsers = async (req, res) => {
  const { role, semester } = req.query;

  if (!role) {
    return res.status(400).json({
      success: false,
      message: "Role is required",
    });
  }

  try {
    const query = { role };
    if (semester) query.semester = semester;

    const users = await User.find(query);

    if (!users.length) {
      return res.status(404).json({
        success: false,
        message: `No ${role}${semester ? ` in semester ${semester}` : ""} found`,
      });
    }

    return res.status(200).json({
      success: true,
      message: `${users.length} ${role}${semester ? ` in semester ${semester}` : ""} found successfully`,
      users,
    });
  } catch (error) {
    console.error("Error fetching users:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

// get all users- student and teacher
module.exports.getAllStudentsAndTeacher = async (req, res) => {
  try {
    const users = await User.find({role:{$ne:"admin"}})
    .populate("department","name");

    if (!users.length) {
      return res.status(404).json({
        success: false,
        message:"User not found!"
      });
    }

    return res.status(200).json({
      success: true,
      message: `${users.length} users found successfully`,
      users,
    });
  } catch (error) {
    console.error("Error fetching users:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};


// get user courses
module.exports.getUserCourse = async (req,res) => {
  const {id} = req.params
  try {
    const course = await Course.findById(id)
    if(!course){
      return res.status(404).json({message})
    }
  } catch (error) {
    
  }
}

//get students on the base of department
module.exports.getStudentsBaseOnSemester = async (req,res) => {
  const {semester} = req.params
  try {
    const students  = await User.find({semester})
    if(!students.length){
      return res.status(404).json({message:"Students not found!"})
    }
      return res.status(200).json({message:"Students found successfully",students})
  } catch (error) {
    console.log(error)
      return res.status(500).json({message:"Internal server error",})
  }
}

//admin controllers
// get All Data
module.exports.getAllData = async (req, res) => {
  try {
    // Run queries in parallel for better performance
    const [users,instructors, courses, departments] = await Promise.all([
      User.find().select("email -_id"),
      User.find({role:"teacher"}).select("email -_id"),
      Course.find().select("title name courseCode -_id"),
      Department.find().select("name code -_id"),
    ]);

      return res.json({success: true,
      message: "All data fetched successfully",
 data: { users, instructors,courses, departments }})

  } catch (error) {
    console.error("Error fetching all data:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};
