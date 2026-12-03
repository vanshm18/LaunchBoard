const express = require('express');
const app = express();

const User = require('../models/user');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const generateToken = (userEmail) => {
  return jwt.sign(
    { email: userEmail },
    process.env.JWT_SECRET,      // JWT secret key
    { expiresIn: process.env.JWT_EXPIRES_IN || "1d" }   // token expires in 1 day
  );
};

const registerUser = async (req,res) => {
    try {
        const {name, email, password} = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                message: "Please provide all required fields"
            });
        }

        //Check if user already exists
        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(409).json({
                message: "User already exists"
            });
        }

        //hashing password using bcrypt
        const hashedPassword = await bcrypt.hash(password, 10);   // 10 = salt rounds

        const user = await User.create({
            name,
            email,
            password: hashedPassword          // store password hash in database
        });

        // Generate token
        const token = generateToken(user.email);

        res.status(201).json({
            message: "Registration successful",
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        });
    }
    catch (error) {
        console.error("REGISTER ERROR:", error);

        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
}

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Please provide email and password"
      });
    }

    // Find user and include password
    const user = await User.findOne({ email }).select("+password");   //We deliberately excluded passwords from normal database queries. So during loging, we explicitly request the password hash because bcrypt needs it to verify the submitted password.

    if (!user) {
      return res.status(401).json({
        message: "Invalid email or password"
      });
    }

    // Compare passwords
    const isMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid email or password"
      });
    }

    // Generate token
    const token = generateToken(user._id);

    res.status(200).json({
      message: "Login successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    });

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = {
  registerUser,
  loginUser
};