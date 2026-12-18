const Customer = require("../models/customer");

// Add Customer
const addCustomer = async (req, res, next) => {
  try {
    const { name, email, phone, company, notes } = req.body;

    const customer = await Customer.create({
      name,
      email,
      phone,
      company,
      notes,
      user: req.user.id,
    });

    res.status(201).json({
      success: true,
      message: "Customer added successfully",
      customer,
    });
  } 
  catch (error) {
    next(error);
  }
};

// Get All Customers
const getCustomers = async (req, res, next) => {
  try {
    const customers = await Customer.find({
      user: req.user.id,
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      customers,
    });
  } 
  catch (error) {
    next(error);
  }
};

// Update Customer
const updateCustomer = async (req, res, next) => {
  try {
    const { name, email, phone, company, notes } = req.body;

    const customer = await Customer.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user.id,
      },
      { name, email, phone, company, notes },
      { new: true, runValidators: true }
    );

    if (!customer) {
      return res.status(404).json({
        success: false,
        message: "Customer not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Customer updated successfully",
      customer,
    });
  } 
  catch (error) {
    next(error);
  }
};

// Delete Customer
const deleteCustomer = async (req, res, next) => {
  try {
    const customer = await Customer.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!customer) {
      return res.status(404).json({
        success: false,
        message: "Customer not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Customer deleted successfully",
    });
  } 
  catch (error) {
    next(error);
  }
};

module.exports = {
  addCustomer,
  getCustomers,
  updateCustomer,
  deleteCustomer,
};
