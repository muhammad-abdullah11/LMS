const express = require('express');
const router = express.Router();
const { registerUser, loginUser,logoutUser } = require('../controllers/auth.controller');

// login middlewares
const {isUserAdmin} = require("../middlewares/isUserAdmin");


//auth routes
router.post('/register',isUserAdmin, registerUser);
router.post('/login', loginUser);
router.post('/logout', logoutUser);

module.exports = router;
