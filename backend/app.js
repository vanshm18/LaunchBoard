const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const cookieParser = require("cookie-parser");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8080;

// Middleware
app.use(cors({
  origin: [
    "http://localhost:5173",
    "https://launch-board-sandy.vercel.app"
  ],
  credentials: true
}));

app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Database
const connectDB = require("./config/db.js");
connectDB();

// Routes
const authRoutes = require("./routes/authRoute.js");
app.use("/api/auth", authRoutes);

// Home route
app.get("/", (req, res) => {
  res.send("Server is running");
});

// Start server
app.listen(PORT, () => {
  console.log(`App is listening on port ${PORT}`);
});
