const express = require("express");
const router = express.Router();

const {
  addLead, 
  getLeads, 
  updateLeads, 
  deleteLead, 
  convertLeadToCustomer,
} = require("../controllers/leadController");

const authMiddleware = require("../middlewares/authMiddleware");

// Add a new lead
router.post("/", authMiddleware, addLead);

// Get all leads
router.get("/", authMiddleware, getLeads);

// Update lead
router.put("/:id", authMiddleware, updateLeads);

// Delete a lead
router.delete("/:id", authMiddleware, deleteLead);

// Convert lead to customer
router.post("/:id/convert", authMiddleware, convertLeadToCustomer);

module.exports = router;
