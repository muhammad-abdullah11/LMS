const express = require("express");

// controller imports
const { createAssignments, getAssignmentsByCourse, assignmentsSubmissions, getAssignmentById, getAssignmentBySubmission, togglePrivacy, editAssignment, deleteAssignment } = require("../controllers/assignment.controller");

// cloudinary middlewares
const { uploadCloud, uploadMiddleware } = require("../utils/fileUploads");

// login middlewares
const {isUserTeacher} = require("../middlewares/isUserTeacher")
const {isUserStudent} = require("../middlewares/isUserStudent");
const {isUserAdmin} = require("../middlewares/isUserAdmin");

//router
const router = express.Router();


// ____________________________________________________________
//teacher routes
// create assignments
router.post("/create-new",isUserTeacher,uploadCloud.single("att"),uploadMiddleware,createAssignments);


// get assignment along all its submissions
router.get("/get-assignment/:id",isUserTeacher,getAssignmentBySubmission)


//toggle privacy of attachment by isPubic or typeSubmissions
router.patch("/toggle-privacy/:id/:item",isUserTeacher,togglePrivacy)

//edit -assignment
router.put("/edit-assignment/:id",isUserTeacher,uploadCloud.single("attac"),uploadMiddleware,editAssignment)

//delete a assignment by id
router.delete("/delete-assignment/:id",isUserTeacher,deleteAssignment);

// _______________________________________________________________________________

// student routes
// get all assignments
router.get("/get-all-assignments-by-course/:id/:isPublic",isUserStudent,uploadCloud.single("att"),uploadMiddleware,getAssignmentsByCourse);

// submit assignment by student
router.post("/assignment-submissions/:aId/:sId",isUserStudent,uploadCloud.single("at"),uploadMiddleware,assignmentsSubmissions);

// get submit assignment by student
router.get("/get-assignment/:id/:uId",isUserStudent,getAssignmentById);


module.exports = router;