const jwt = require("jsonwebtoken");
const User = require("../models/user.model");

module.exports.isUserTeacher = async (req, res, next) => {
    try {
        let token;

        // Check Authorization header or cookies
        if (req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
            token = req.headers.authorization.split(' ')[1]; // remove 'Bearer '
        } else if (req.cookies.token) {
            token = req.cookies.token;
        }

        if (!token) {
            return res.status(401).json({ message: "Unauthorized: No token provided" });
        }

        // Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await User.findById(decoded.id);

        if (!user) {
            return res.status(401).json({ message: "Unauthorized: User not found" });
        }

        // Check role
        if (user.role !== "teacher") {
            return res.status(401).json({ message: "Unauthorized: Only teacher can access this permission" });
        }

        req.user = user; // attach user to request object
        next();

    } catch (error) {
        console.error(error);
        return res.status(401).json({ message: "Error verifying user token" });
    }
};
