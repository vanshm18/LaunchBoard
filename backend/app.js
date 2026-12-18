const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const cookieParser = require("cookie-parser");

dotenv.config();    // loads environment variables (process.env.VARIABLE_NAME)

const app = express();           // creates express application
const PORT = process.env.PORT || 8080;

const errorMiddleware = require("./middlewares/errorMiddleware");

// Middleware
app.use(cors({               //app.use() registers middleware with your Express application.
  origin: [
    "http://localhost:5173",
    "https://launch-board-sandy.vercel.app"
  ],
  credentials: true              //allows cross-origin requests to include credentials such as cookies
}));

app.use(cookieParser());     //When a browser sends a request containing a cookie, cookie-parser reads it and makes parsed cookies available through: 'req.cookies'
app.use(express.json());    //parses incoming JSON request bodies.
app.use(express.urlencoded({ extended: true }));    //parses incoming URL-encoded form data. It is useful for traditional HTML form submissions.

// Database
const connectDB = require("./config/db.js");
connectDB();

// Routes
const authRoutes = require("./routes/authRoute.js");
app.use("/api/auth", authRoutes);         // This tells Express: Whenever a request starts with /api/auth, pass it to authRoutes for further routing.

const leadRoutes = require("./routes/leadRoute.js");
app.use("/api/leads", leadRoutes);

const customerRoutes = require("./routes/customerRoute.js");
app.use("/api/customers", customerRoutes);

const taskRoutes = require("./routes/taskRoute.js");
app.use("/api/tasks", taskRoutes);

const activityRoutes = require("./routes/activityRoute");
app.use("/api/activities", activityRoutes);

// Home route
app.get("/", (req, res) => {
  res.send("Server is running");
});

app.use(errorMiddleware);

// Start server
app.listen(PORT, () => {                                //starts the server and makes it listen for incoming requests on a port.
  console.log(`App is listening on port ${PORT}`);
});
