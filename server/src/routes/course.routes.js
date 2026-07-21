const express = require("express")

//  controller import
const { createCourse, getCoursePerStudent, getCourseById, getCoursesPerTeacher, getAllCourses, editCourse, activateAndAssignCourse, getCourseByIdAdmin, deleteCourse } = require("../controllers/course.controller")

// login middlewares
const {isUserTeacher} = require("../middlewares/isUserTeacher")
const {isUserStudent} = require("../middlewares/isUserStudent");
const {isUserAdmin} = require("../middlewares/isUserAdmin");

//router
const router = express.Router()

// __________________________________________________

// admin routes
// add new course
router.post("/add-course",isUserAdmin,createCourse);

//get all course not limit all departments
router.get("/get-all-courses",isUserAdmin,getAllCourses);

// edit- course
router.put("/edit-course/:id",isUserAdmin,editCourse)

// activate course by student of a semester and a teacher
router.put("/active-course",isUserAdmin,activateAndAssignCourse);

// get all course along -- with teacher-all students--all assignment--all attachment
router.get("/get-course-admin/:id",isUserAdmin,getCourseByIdAdmin);

//  delete a course ist ID
router.delete("/delete/:id",isUserAdmin,deleteCourse)
// ________________________________________________________________

//teacher routes
// get all enrolled students of a course by its id
router.get("/get-course/:id",isUserStudent,getCourseById);

// get teacher course by id
router.get("/get-instructor-courses/:id",isUserTeacher,getCoursesPerTeacher);

// _____________________________________________________________

// student routes
// get student course by id
router.get("/get-user-courses/:id",isUserStudent,getCoursePerStudent);




module.exports = router