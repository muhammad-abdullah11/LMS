const Course = require("../models/course.model");
const Department = require("../models/department.model");
const User = require("../models/user.model");
const Class = require("../models/class.model");
const mongoose = require("mongoose")
const { Assignment } = require("../models/assignment.model");
const Attachment = require("../models/attachment.model")

// create new course
module.exports.createCourse = async (req, res) => {
  const { name, title, courseCode, description, departmentName } = req.body;

  // Validate required fields
  if (!name || !title || !courseCode) {
    return res.status(400).json({
      success: false,
      message: "Course name, title, and courseCode are required.",
    });
  }

  try {
    // Check department
    const department = await Department.findOne({ name: departmentName });
    if (!department) {
      return res.status(404).json({
        success: false,
        message: "Department not found.",
      });
    }

    // Check course name
    const existingName = await Course.findOne({ name });
    if (existingName) {
      return res.status(400).json({
        success: false,
        message: "A course with this name already exists.",
        course: existingName,
      });
    }

    // Check course code
    const existingCode = await Course.findOne({ courseCode });
    if (existingCode) {
      return res.status(400).json({
        success: false,
        message: "A course with this courseCode already exists.",
        course: existingCode,
      });
    }

    // Create new course
    const newCourse = await Course.create({
      name,
      title,
      description,
      courseCode,
      department: department._id,
    });

    // Push course into department and save
    department.courses.push(newCourse._id);
    await department.save();

    return res.status(201).json({
      success: true,
      message: `New course added under department: ${department.name}`,
      course: newCourse,
    });

  } catch (error) {
    console.error("Error creating course:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error.",
    });
  }
};

//get course by id
module.exports.getCourseById = async (req, res) => {
  const { id } = req.params;
  if (id == null) {
    return res.status(400).json({ message: "ID is required!" })
  }

  try {
    const course = await Course.findById(id)
      .populate("enrolledStudents", "fullName email")
      .populate("instructor", "fullName email")

    if (course == null) {
      return res.status(404).json({ message: "Course not found!" })
    }
    return res.status(200).json({ message: "Course fetch successfully", course })
  } catch (error) {
    console.log(error)
    return res.status(500).json({ message: "Internal server error" })
  }
}


// activate Course + assign instructor + assign students
module.exports.activateAndAssignCourse = async (req, res) => {
  const { title, instructor, semester } = req.body;

  if (!title || !instructor || !semester) {
    return res.status(400).json({
      success: false,
      message: "All fields (title, instructor, semester) are required",
    });
  }

  try {
    // Find the course
    const course = await Course.findOne({ title }).populate(
      "instructor",
      "fullName email"
    );

    if (!course) {
      return res.status(404).json({ success: false, message: "Course not found" });
    }

    // Find instructor
    const instructorUser = await User.findOne({ email: instructor });
    if (!instructorUser) {
      return res.status(404).json({ success: false, message: "Instructor not found" });
    }

    // Activate course and assign instructor
    course.isActive = true;
    course.semester = semester;
    course.instructor = instructorUser._id;

    // Find students of the given semester
    const students = await User.find({ semester });
    if (!students.length) {
      return res.status(404).json({
        success: false,
        message: "No students found for the given semester",
      });
    }

    // Add students to course (avoiding duplicates)
    const newStudentIds = students
      .filter((s) => !course.enrolledStudents.includes(s._id))
      .map((s) => s._id);

    course.enrolledStudents = [
      ...new Set([...course.enrolledStudents, ...newStudentIds]),
    ];

    // Find all departments that contain this course
    const departments = await Department.find({ courses: course._id });

    for (const dept of departments) {
      const newDeptStudentIds = students
        .filter((s) => !dept.enrolledStudents.includes(s._id))
        .map((s) => s._id);

      dept.enrolledStudents = [
        ...new Set([...dept.enrolledStudents, ...newDeptStudentIds]),
      ];

      await dept.save();
    }

    await course.save();

    return res.status(200).json({
      success: true,
      message: `Course activated, instructor assigned, and ${newStudentIds.length} new students enrolled.`,
      activatedSemester: semester,
      instructor: instructorUser.fullName,
      newlyAddedStudents: newStudentIds.length,
      totalEnrolledStudents: course.enrolledStudents.length,
      course,
    });

  } catch (error) {
    console.error("Error in activateAndAssignCourse:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

// get courses per student
module.exports.getCoursePerStudent = async (req, res) => {
  const { id } = req.params;
  try {
    if (req.user.role === "student" && req.user._id.toString() !== id) {
      return res.status(403).json({ message: "Access denied!" });
    }

    const user = await User.findById(id);
    if (!user) {
      return res.status(404).json({ message: "User not found!" });
    }

    const courses = await Course.find({ enrolledStudents: id }).populate(
      "department",
      "name"
    );
    if (!courses.length) {
      return res.status(200).json({ message: "No courses found", courses: [] });
    }

    return res
      .status(200)
      .json({ message: "Student Courses found successfully!", courses });
  } catch (error) {
    console.error("error in course per student", error);
    res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
  }
};


//teacher routes
//get teacher enroll courses--
module.exports.getCoursesPerTeacher = async (req, res) => {
  const { id } = req.params;

  if (!id) {
    return res.status(400).json({ message: "Teacher ID is required!" });
  }

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: "Invalid teacher ID" });
  }

  try {
    const courses = await Course.find({ instructor: id })
      .select("name title courseCode description semester")
      .populate("department", "name");

    if (courses.length === 0) {
      return res.status(404).json({ message: "Courses not found" });
    }

    return res.status(200).json({
      success: true,
      message: "Courses found successfully",
      courses
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};


//admin routes
//get all courses
module.exports.getAllCourses = async (req, res) => {
  try {
    const courses = await Course.find()
      .populate("department", "name");
    if (!courses) {
      return res.status(404).json({ message: "Courses not found" })
    };
    return res.status(200).json({ success: true, message: "Courses found successfully", courses });

  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal server error" })

  }
}

// edit course
module.exports.editCourse = async (req, res) => {
  const { id } = req.params;
  if (!id) {
    return res.status(400).json({ message: "Course ID is required!" })
  };

  const { name, title, courseCode, description, departmentName } = req.body;

  if (!name || !title || !courseCode) {
    return res.status(400).json({
      success: false,
      message: "Course name, title, and courseCode are required.",
    });
  }


  const department = await Department.findOne({ name: departmentName });
  if (!department) {
    return res.status(404).json({
      success: false,
      message: "Department not found.",
    });
  }

  try {
    const course = await Course.findById(id);

    if (!course) {
      return res.status(404).json({ message: "Course not found!" })
    };

    course.name = name;
    course.title = title;
    course.courseCode = courseCode;
    course.description = description;
    course.department = department._id;

    await course.save();

    return res.status(200).json({ success: true, message: "Course updated successfully", course });

  } catch (error) {
    console.log(error)
    return res.status(500).json({ message: "Internal server error" });
  }

}

// get course by id
// controllers/courseController.js

module.exports.getCourseByIdAdmin = async (req, res) => {
  try {
    const { id } = req.params;

    // Find the course
    const course = await Course.findById(id)
      .populate({
        path: "instructor",
        select: "fullName email role profilePic"
      })
      .populate({
        path: "enrolledStudents",
        select: "fullName email role profilePic semester"
      })
      .populate({
        path: "department",
        select: "name code"
      });

    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    // Populate Assignments with submissions and student info
    const assignments = await Assignment.find({ course: id })
      .populate({
        path: "author",
        select: "fullName email"
      })
      .populate({
        path: "submissions.student",
        select: "fullName email"
      });

    // Populate Attachments with submissions and student info
    const attachments = await Attachment.find({ course: id })
      .populate({
        path: "author",
        select: "fullName email"
      })
      .populate({
        path: "submissions.student",
        select: "fullName email"
      });

    res.status(200).json({
      success: true,
      data: {
        course,
        assignments,
        attachments
      }
    });

  } catch (error) {
    console.error("Error fetching course:", error);
    res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};


//delete a course by its id
module.exports.deleteCourse = async (req,res) => {
  const {id} = req.params;
  if(!id){
    return res.status(400).json({message:"ID is required!"})
  }

  try {
      const course = await Course.findByIdAndDelete(id);
      if(!course){
        return res.status(404).json({message:"Course not found"})
      };
      return res.status(200).json({message:"Course deleted successfully"})
  } catch (error) {
    console.log(error);
    return res.status(500).json({message:"Internal server error"})
  }
}