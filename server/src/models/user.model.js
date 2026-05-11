const mongoose = require("mongoose");
const { role, campus, department } = require("../../constants");
const bcrypt = require("bcrypt");

// User schema
const userSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, "Full name is required"],
      minlength: [3, "Full name needs minimum 3 characters"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      trim: true,
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: [8, "Password needs at least 8 characters"],
      maxlength: [100, "Password max length is 100 characters"],
    },
    role: { 
      type: String,
      enum:["student","teacher","admin"],
        required: true },
    profilePic: {
      type: String,
      default:
        "https://e7.pngegg.com/pngimages/81/570/png-clipart-profile-logo-computer-icons-user-user-blue-heroes-thumbnail.png",
    },
    campus: {
      type: String,
      enum: campus,
      default: "fsd",
    },
    department: {
       type: mongoose.Schema.Types.ObjectId,
       ref: "Department"
    },
    semester: { 
      type: Number, 
      min: 1, 
      max: 12 
    },
    contactNumber: { 
      type: String, 
      minlength: 7, 
      maxlength: 20 
    },
    address: { 
      type: String, 
      minlength: 3 
    },
    status: { 
      type: String, 
      enum: ["active", "inactive"], 
      default: "inactive" 
    },
    socketId: { 
      type: String 
    },
    refreshToken: {
      type: String
    },
    refreshTokenExpires: {
      type: Date
    },
    resetPasswordToken: { 
      type: String 
    },
    resetPasswordExpires: { 
      type: Date 
    },
  },
  { timestamps: true }
);

// hash password before save
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

// compare password helper
userSchema.methods.comparePassword = async function (candidatePassword) {
  try {
    if (!this.password) {
      throw new Error('Password field not available for comparison');
    }
    return await bcrypt.compare(candidatePassword, this.password);
  } catch (error) {
    console.error('Password comparison error:', error);
    throw error;
  }
};

// sanitize output
userSchema.methods.toJSON = function () {
  const obj = this.toObject();
  delete obj.password;
  delete obj.resetPasswordToken;
  delete obj.resetPasswordExpires;
  return obj;
};


const User = mongoose.model("User", userSchema);
module.exports = User;
