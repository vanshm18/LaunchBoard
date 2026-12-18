
const express = require("express");
const router = express.Router();

const {
  addActivity,
  getActivities,
  updateActivity,
  deleteActivity,
} = require("../controllers/activityController");

const authMiddleware = require("../middlewares/authMiddleware");

router.post("/", authMiddleware, addActivity);
router.get("/", authMiddleware, getActivities);
router.put("/:id", authMiddleware, updateActivity);
router.delete("/:id", authMiddleware, deleteActivity);

module.exports = router;
