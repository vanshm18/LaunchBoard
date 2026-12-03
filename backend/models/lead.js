const mongoose = require("mongoose");

const leadSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      lowercase: true,
      trim: true,
    },

    phone: {
      type: String,
      trim: true,
    },

    company: {
      type: String,
      trim: true,
    },

    status: {
      type: String,
      enum: ["New", "Contacted", "Converted", "Lost"],
      default: "New",
    },

    source: {
      type: String,
      enum: ["Website", "Referral", "Social Media", "Advertisement", "Other"],
      default: "Other",
    },

    user: {           //This creates a relationship between two MongoDB documents. Specifically, it tells Mongoose that this field stores the ID of a document belonging to the User model.
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",                              // "User" refers to the userSchema model we created:
      required: true,
    },
  },
  { timestamps: true }
);

leadSchema.index({ user: 1, status: 1 });  //creates index with 2 fields - user and status and helps in searching leads with an index field.  1 means ascending index order.  

module.exports = mongoose.model("Lead", leadSchema);