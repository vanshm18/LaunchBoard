const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, "Name is required"],
            trim: true
        },

        email: {
            type: String,
            required: [true, "email is required"],
            unique: true,
            lowercase: true,          // Converts email to lowercase before saving
            trim: true
        },

        password: {
            type: String,
            required: [true, "Password is required"],
            minlength: 8,
            select: false         // Password is excluded from normal query results
        },
    },

    { timestamp: true }           // Automatically adds createdAt and updatedAt
);

module.exports = mongoose.model("User" , userSchema);