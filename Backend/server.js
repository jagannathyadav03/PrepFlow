require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();

// Connect Database
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/questions", require("./routes/questionRoutes"));

app.listen(5000, () => {
    console.log("Server running on port 5000");
});