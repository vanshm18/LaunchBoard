const express = require("express");
const router = express.Router();       //We use express.Router() to organize routes into separate modules instead of putting all routes in server.js.
// For example, LaunchBoard has different route groups:  authRoute, leadRoute, customerRoute. and each router will manage their group operations

const {
  registerUser,
  loginUser,
  logoutUser
} = require("../controllers/authController");

const protect = require("../middlewares/authMiddleware");

// Existing routes
router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/logout", logoutUser);

// New protected route
router.get("/me", protect, (req, res) => {       // First, 'protect' is called which checks authentication. If authentication succeeds, it calls next() which is second function. if it fails, the second function is never executed.
  res.status(200).json({
    user: req.user
  });
});

module.exports = router;