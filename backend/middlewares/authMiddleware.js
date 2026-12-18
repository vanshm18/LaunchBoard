const jwt = require("jsonwebtoken");
const User = require("../models/user");

const protect = async (req, res, next) => {
  try {
    // Get JWT from browser cookie
    const token = req.cookies.token;

    if (!token) {
      return res.status(401).json({
        message: "Not authorized. Please login."
      });
    }

    // Verify JWT
    const decoded = jwt.verify(token, process.env.JWT_SECRET);       // it returns the payload of token which is _id 

    // Find user in database
    // This is useful in case the user has valid token but the user has been deleted from the database, so we verify both - token and user
    const user = await User.findById(decoded.id).select("-password");     // find user by id and exclude password from the database

    if (!user) {
      return res.status(401).json({
        message: "User not found. Please login again."
      });
    }

    // Attach user to request
    req.user = user;    //the /me handler in authRoute accesses that same property.

    // Continue to next function
    next();

  } catch (error) {
    return res.status(401).json({
      message: "Invalid or expired token. Please login again."
    });
  }
};

module.exports = protect;
