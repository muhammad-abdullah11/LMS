const User = require('../models/user.model');
const Department = require("../models/Department.model");
const generateToken = require('../utils/jwt').generateToken;

// User registration
module.exports.registerUser = async (req, res) => {
    try {
        const { fullName, email, password, role, semester, department } = req.body;

        // Validate Required Fields
        if (!fullName || !email || !password || !role || !department) {
            return res.status(400).json({ 
                message: "All fields are required" 
            });
        }

        // Check if user already exists
        const isAlreadyUser = await User.findOne({ email });
        if (isAlreadyUser) {
            return res.status(409).json({ 
                message: "User already exists with this email"
            });
        }

        // Check if department exists
        const isDepartment = await Department.findOne({ name: department });
        if (!isDepartment) {
            return res.status(404).json({ 
                message: "Department not found" 
            });
        }

        // Create User
        const user = await User.create({
            fullName,
            email,
            password,
            role,
            semester,
            department: isDepartment._id
        });

        // Add user to department
        isDepartment.enrolledStudents.push(user._id);
        await isDepartment.save();

        // Generate Token
        const token = generateToken(user, res);

        return res.status(201).json({
            message: "User registered successfully",
            token,
            user
        });

    } catch (error) {
        console.error("Error in user registration:", error);
        return res.status(500).json({
            message: "Internal server error",
            error: error.message
        });
    }
};

// User login 
module.exports.loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        status: 'error',
        message: 'Email and password are required',
      });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({
        status: 'error',
        message: 'Invalid credentials'
      });
    }

    const isPasswordMatch = await user.comparePassword(password);
    if (!isPasswordMatch) {
      return res.status(401).json({
        status: 'error',
        message: 'Invalid credentials',
      });
    }


    const token = generateToken(user, res);

    

    return res.status(200).json({
      status: 'success',
      message: 'Login successful',
      token,
      user
    });
  } catch (error) {
    console.error('Login Error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Internal server error',
      error: error.message,
    });
  }
};


// User logout
module.exports.logoutUser = async(req,res)=>{
    try {   
        res.cookie("token","",{httpOnly:true,expires:new Date(0),path:'/'});
        const token = req.cookies?.token || req.headers.authorization?.split(' ')[1];
        if (token) {
            try {
                const jwt = require('jsonwebtoken');
                const decoded = jwt.verify(token, process.env.JWT_SECRET);
                const User = require('../models/user.model');
                await User.findByIdAndUpdate(decoded.id, { $unset: { refreshToken: 1, refreshTokenExpires: 1 } });
            } catch (e) {}
        }
        return res.status(200).json({message:"Logout successful"})
    } catch (error) {
        console.error("Error in user logout:", error);
        return res.status(500).json({message:"Internal server error"})        
    }
}