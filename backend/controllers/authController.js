const User = require('../models/user');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');


const generateToken = (userId) => {
  return jwt.sign(
    { id: userId },              // payload which is extracted when jwt is verified in req
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || "1d" }
  );
};

const registerUser = async (req,res, next) => {
    try {
        const {name, email, password} = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({                     // 400 - bad request / bad syntax
                message: "Please provide all required fields"
            });
        }

        //Check if user already exists
        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(409).json({          // 409 - state collision/mismatch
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
        const token = generateToken(user._id);

        res.cookie("token", token, {
          httpOnly: true,                 //It prevents JavaScript running in the browser from reading the cookie
          secure: process.env.NODE_ENV === "production",  //the browser only sends the cookie over HTTPS. as it is deployed on vercel, render which uses HTTPS
          sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",   // This allows the browser to send the cookie with cross-site requests, eg: vercel and render
          maxAge: 24 * 60 * 60 * 1000      // 1 day in mili-seconds
        }); 

        res.status(201).json({
            message: "Registration successful",
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        });
    }
    catch (error) {
      next(error);
    }
}

const loginUser = async (req, res, next) => {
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

    res.cookie("token", token, {
      httpOnly: true,                 //It prevents JavaScript running in the browser from reading the cookie
      secure: process.env.NODE_ENV === "production",  //the browser only sends the cookie over HTTPS. as it is deployed on vercel, render which uses HTTPS
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",   // This allows the browser to send the cookie with cross-site requests, eg: vercel and render
      maxAge: 24 * 60 * 60 * 1000      // 1 day in mili-seconds
    }); 

    res.status(200).json({
      message: "Login successful",
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    });

  } 
  catch (error) {
    next(error);
  }
};

const logoutUser = (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
    path: "/"
  });

  res.status(200).json({
    message: "Logout successful"
  });
};

module.exports = {
  registerUser,
  loginUser,
  logoutUser,
};