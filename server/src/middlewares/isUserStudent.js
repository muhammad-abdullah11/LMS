const jwt = require("jsonwebtoken");
const User = require("../models/user.model");

module.exports.isUserStudent = async (req, res, next) => {

  let token;

  // Read token safely
  if (req.headers.authorization && req.headers.authorization.startsWith("Bearer ")) {
    token = req.headers.authorization.split(" ")[1]; // extract actual token
  } else if (req.cookies?.token) {
    token = req.cookies.token;
  }

  // No token at all
  if (!token || token === "undefined" || token === "null") {
    return res.status(401).json({ message: "Unauthorized: No token provided" });
  }

  try {
    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findById(decoded.id);
    if (!user) {
      return res.status(401).json({ message: "Unauthorized: User not found" });
    }

    const userObj = user.toObject();
    delete userObj.password;
    delete userObj.resetPasswordToken;
    delete userObj.resetPasswordExpires;
    delete userObj.refreshToken;
    delete userObj.refreshTokenExpires;
    req.user = userObj;
    next();

  } catch (error) {
    console.error("JWT verification error:", error);
    return res.status(401).json({ message: "Unauthorized: Invalid token" });
  }
};
