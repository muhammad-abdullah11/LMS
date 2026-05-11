const jwt = require("jsonwebtoken")
const User = require("../models/user.model")


module.exports.isUserAdmin = async (req, res, next) => {
    let token;

    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
        token = req.headers.authorization.split(' ')[1];
    } else if (req.cookies?.token) {
        token = req.cookies.token;
    }

    if (!token || token === "undefined" || token === "null") {
        return res.status(401).json({ message: "Unauthorized: No token provided" })
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await User.findById(decoded.id)
        if (!user) {
            return res.status(401).json({ message: "Unauthorized: No token provided" })
        }
        if (user.role !== "admin") {
            return res.status(401).json({ message: "Unauthorized: Only admin can access" })
        }
        else {
            next()
        }
    } catch (error) {
        console.log(error)
        return res.status(401).json({ message: "Error in verify -user-admin" })
    }
}