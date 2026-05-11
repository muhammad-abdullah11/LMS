const express = require("express");
const {getAnnouncementByDepartment, createAnnouncement, getAllAnnouncement, deleteAnnouncement, editAnnouncement, getAnnouncementById } = require("../controllers/announcement.controller");

// cloudinary middlewares
const {uploadCloud,uploadMiddleware} = require("../utils/fileUploads");

//login middlewares
const { isUserAdmin } = require("../middlewares/isUserAdmin");
const {isUserStudent} = require("../middlewares/isUserStudent")

// router
const router = express.Router();


// ____________________________________________________

//admin routes
//craete announcement
router.post("/create-new",isUserAdmin,uploadCloud.single("attachment"),uploadMiddleware,createAnnouncement);

//get all without departments
router.get("/get-all-announcement",isUserAdmin,getAllAnnouncement)

//delete announcement
router.delete("/delete-announcement/:id",isUserAdmin,deleteAnnouncement)

//edit announcement
router.put("/edit-announcement/:id",isUserAdmin,uploadCloud.single("attachment"),uploadMiddleware,editAnnouncement)

//get by id
router.get("/get-announcement/:id",isUserAdmin ,getAnnouncementById)


// ________________________________________________________

// student route
//get announcement by department  id of user
router.get("/get-all-announcements",isUserStudent, getAnnouncementByDepartment);


module.exports = router;