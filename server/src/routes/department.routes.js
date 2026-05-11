const express = require("express")
//controller imports
const { createDepartment, getAllDepartment, getDepartmentById, deleteDepartment, editDepartment } = require("../controllers/department.controller")

// login middlewares
const {isUserTeacher} = require("../middlewares/isUserTeacher")
const {isUserStudent} = require("../middlewares/isUserStudent");
const {isUserAdmin} = require("../middlewares/isUserAdmin");


// router
const router = express.Router()

// ____________________________________________

// admin route
// create -department
router.post("/create-department",isUserAdmin,createDepartment)
// get all department 
router.get("/get-all-departments",isUserAdmin,getAllDepartment);
// get department info by department id
router.get("/get-department-by-id/:id",isUserAdmin,getDepartmentById);
// delete a department by id
router.delete("/delete-department/:id",isUserAdmin,deleteDepartment)
// edit a department by its id and along its name code and descriptions
router.put("/edit-department/:id",isUserAdmin,editDepartment);



// ________________________

module.exports = router