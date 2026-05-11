const express = require("express");

//controller imports
const { createAttachment, getAttachmentByCourse, editAttachment, getAttachmentByIdSubmission, getAttachmentById, attachmentsSubmissions, togglePrivacy, updateAttachment, deleteAttachment } = require("../controllers/attachment.Controller");

// cloudinary middlewares
const {uploadCloud,uploadMiddleware} = require("../utils/fileUploads");

// login middlewares
const {isUserTeacher} = require("../middlewares/isUserTeacher")
const {isUserStudent} = require("../middlewares/isUserStudent");
const {isUserAdmin} = require("../middlewares/isUserAdmin");


//router
const router = express.Router();


//teacher routes
// craete new attachment
router.post("/create-new",isUserTeacher,uploadCloud.single("att"),uploadMiddleware,createAttachment);

// edit attachment--add new file in attachment
router.post("/edit-attachment/:id",isUserTeacher,uploadCloud.single("at"),uploadMiddleware,editAttachment)

// get attachment along all its submission if type is typeSubmissions
router.get("/get-attachment-by-id/:id",isUserTeacher,getAttachmentByIdSubmission);

//toggle privacy of attachment by isPubic or typeSubmissions
router.patch("/toggle-privacy/:id/:item",isUserTeacher,togglePrivacy);

// edit-attachment--totally update 
router.put("/update-attachment/:id",isUserTeacher,uploadCloud.single("att"),uploadMiddleware,updateAttachment)

// delete attachment
router.delete("/delete-attachment/:id",isUserTeacher,deleteAttachment);   


// -----------------------------

// student routes
// get all attachments
router.get("/get-all-attachments/:id/:isPublic",isUserStudent,getAttachmentByCourse)

// get attachment  by id and student id
router.get("/get-attachment/:id/:uId",isUserStudent,getAttachmentById)

// submission of attachment by student
router.post("/attachment-submissions/:aId/:sId",isUserStudent,uploadCloud.single("at"),uploadMiddleware,attachmentsSubmissions);



module.exports= router;