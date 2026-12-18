const Lead = require('../models/lead');
const Customer = require("../models/customer");

// Add a new lead
const addLead = async (req, res, next) => {
  try {
    const { name, email, phone, company, status, source } = req.body;

    const newLead = await Lead.create({
      name,
      email,
      phone,
      company,
      status,
      source,
      user: req.user.id,
    });

    res.status(201).json({
      success: true,
      message: "Lead added successfully",
      lead: newLead,
    });

  } 
  catch (error) {
    next(error);
  }
};


// Get all leads of logged-in user
const getLeads = async (req, res, next) => {
  try {
    const leads = await Lead.find({
      user: req.user.id,
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      leads,
    });

  } 
  catch (error) {
    next(error);
  }
};

const updateLeads = async (req,res, next) => {
  try {
    const { name, email, phone, company, status, source } = req.body;

    const updatedLead = await Lead.findOneAndUpdate(
      {
        _id: req.params.id,     // gets the lead id from URL
        user: req.user.id,
      },
      {
        name,
        email,
        phone, 
        company,
        status,
        source,
      },
      {
        new: true,                  // Returns the updated document.
        runValidators: true,        // Checks the updated values against your Mongoose schema.
      }
    );

    if (!updatedLead) {
      return res.status(404).json({
        success: false,
        message: "Lead not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Lead updated successfully",
      lead: updatedLead,
    });
  }
  catch (error) {
    next(error);
  }
};

// Delete a lead
const deleteLead = async (req, res, next) => {
  try {
    const deletedLead = await Lead.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!deletedLead) {
      return res.status(404).json({
        success: false,
        message: "Lead not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Lead deleted successfully",
    });

  } 
  catch (error) {
    next(error);
  }
};


const convertLeadToCustomer = async (req, res, next) => {
  try {
    // Find the lead belonging to the logged-in user
    const lead = await Lead.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!lead) {
      return res.status(404).json({
        success: false,
        message: "Lead not found",
      });
    }

    // Check if already converted
    const existingCustomer = await Customer.findOne({
      convertedFromLead: lead._id,
      user: req.user.id,
    });

    if (existingCustomer) {
      return res.status(400).json({
        success: false,
        message: "This lead is already converted",
      });
    }

    // Create customer using lead details
    const customer = await Customer.create({
      name: lead.name,
      email: lead.email,
      phone: lead.phone,
      company: lead.company,
      convertedFromLead: lead._id,
      user: req.user.id,
    });

    // Update lead status
    lead.status = "Converted";
    await lead.save();

    res.status(201).json({
      success: true,
      message: "Lead converted into customer successfully",
      customer,
      lead,
    });

  } 
  catch (error) {
    next(error);
  }
};

module.exports = { addLead, getLeads, updateLeads, deleteLead, convertLeadToCustomer, };
