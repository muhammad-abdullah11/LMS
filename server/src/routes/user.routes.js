const express = require("express");
// controller imports
const { getCurrentUser, getAllUsers, getStudentsBaseOnSemester,getAllStudentsAndTeacher, getAllData } = require("../controllers/user.controller");

// login middlewares
const {isUserTeacher} = require("../middlewares/isUserTeacher")
const {isUserStudent} = require("../middlewares/isUserStudent");
const {isUserAdmin} = require("../middlewares/isUserAdmin");

//router
const router = express.Router()

// __________________________________________________________

// get login user
// common route
router.get("/get-current-user",isUserStudent,getCurrentUser);


// get all user along teacher and students
router.get("/get-all--users",isUserStudent,getAllStudentsAndTeacher);


// get users on the base of role
router.get("/get-all-users",isUserAdmin,getAllUsers);

// get students on the base on semester
router.get("/get-students-on-base-semester/:semester",isUserTeacher,getStudentsBaseOnSemester);

// _____________________________________________________________

//admin route get all data
router.get("/get-all-info",isUserAdmin ,getAllData)

// _____________________________________________________________________

module.exports = router;