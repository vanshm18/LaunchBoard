const express = require("express");
const app = express();

const PORT = process.env.PORT || 8080;

const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const connectDB = require("./config/db.js");
connectDB();

const authRoutes = require("./routes/authRoute.js");
app.use("/api/auth", authRoutes);

app.get("/" , (req,res) => {
    res.send("Server is running");
})

app.listen(PORT, () => {
    console.log(`app is listening on port ${PORT}`);
});