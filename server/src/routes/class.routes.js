const express = require("express")

// controller imports
const { createClass, getCourseAttendancePerStudent ,getAllAttendances, getClassById, takeAttendance } = require("../controllers/class.controller");

// login middlewares
const {isUserTeacher} = require("../middlewares/isUserTeacher")
const {isUserStudent} = require("../middlewares/isUserStudent");
const {isUserAdmin} = require("../middlewares/isUserAdmin");

// router
const router = express.Router()


// __________________________________________________________

//teacher routes
// craete new class
router.post("/craete-new",isUserTeacher,createClass);

//teacher route
// get a class by id
router.get("/get-class-by-id/:id",isUserTeacher,getClassById);
// get and take attendance
router.put("/add-attendance/:id",isUserTeacher,takeAttendance)


// _______________________________________________________________
// student route 
//get attendance of a student by a student and course Per
router.get("/get-user-attendance/:userId/:courseId", isUserStudent,             getCourseAttendancePerStudent);
// get all attendance of a single class
router.get("/get-all-classes/:id",isUserStudent,getAllAttendances);


module.exports  = router