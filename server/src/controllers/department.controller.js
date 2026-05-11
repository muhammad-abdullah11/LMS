const Course = require("../models/course.model");
const Department = require("../models/department.model");

// Create Department
module.exports.createDepartment = async (req, res) => {
  try {
    const { name, code, description } = req.body;

    if (!name || !code) {
      return res.status(400).json({
        success: false,
        message: "Department name and code are required",
      });
    }

    const existingDepartment = await Department.findOne({
      $or: [{ name }, { code }],
    });

    if (existingDepartment) {
      return res.status(409).json({
        success: false,
        message: "Department with this name or code already exists",
        department: existingDepartment,
      });
    }

    const newDepartment = await Department.create({
      name,
      code,
      description,
    });

    return res.status(201).json({
      success: true,
      message: "New department created successfully",
      department: newDepartment,
    });

  } catch (error) {
    console.log("Create Department Error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};


// Get All Departments
module.exports.getAllDepartment = async (req, res) => {
  try {
    const departments = await Department.find().populate("courses","title name courseCode").populate("enrolledStudents","fullName email");
    
    if (departments.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No departments found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Departments retrieved successfully",
      departments,
    });

  } catch (error) {
    console.log("Get Departments Error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

//department by id
module.exports.getDepartmentById = async (req,res) => {
  const {id} = req.params;
  if(!id){
    return res.status(400).json({message:"Department ID is required!"})
  };
  try {
    const department = await Department.findById(id)
    .populate("courses","name title courseCode description -_id")
    .populate("enrolledStudents","fullName email -_id");
    if(!department){
      return res.status(404).json({message:"Department not found"});
    };
    return res.status(200).json({success:true,message:"Department found successfully",department});

  } catch (error) {
    
    console.log(error);
    return res.status(500).json({message:"Internal server error"})

  }
}


//delete a department 
module.exports.deleteDepartment = async (req, res) => {
  const { id } = req.params;

  if (!id) {
    return res.status(400).json({ success: false, message: "Department ID is required!" });
  }

  try {
    const department = await Department.findByIdAndDelete(id);

    if (!department) {
      return res.status(404).json({ success: false, message: "Department not found" });
    }

    // Deactivate all courses related to this department
    const courseIds = department.courses || [];

    // Run all course updates in parallel
    await Promise.all(
      courseIds.map(async (courseId) => {
        const course = await Course.findById(courseId);
        if (course) {
          course.isActive = false;
          await course.save();
        }
      })
    );

    return res.status(200).json({
      success: true,
      message: "Department deleted successfully and related courses deactivated",
    });

  } catch (error) {
    console.error("Delete Department Error:", error);
    return res.status(500).json({ success: false, message: "Internal server error" });
  }
};


// edit department
module.exports.editDepartment = async (req,res) => {

  const {id} = req.params;
  const { name, code, description } = req.body;

  if (!id) {
    return res.status(400).json({ success: false, message: "Department ID is required!" });
  };


  try {
    const department = await Department.findByIdAndUpdate(id,{name,code,description},{new:true});
  
    if (!department) {
      return res.status(404).json({ success: false, message: "Department not found" });
    }
    return res.status(200).json({success:true,message:"Department Updated successfully",department})
  }catch(error){
    console.log(error);
    return res.status(500).json({message:"Internal server error"})
  }

}