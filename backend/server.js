const express = require("express");
const cors = require("cors");

const bcrypt = require("bcrypt");

const db = require("./db");

const app = express();


const studentRoutes = require("./routes/studentRoutes");
const questionRoutes = require("./routes/questionRoutes");
const mockTestRoutes = require("./routes/mockTestRoutes");


app.use(cors());
app.use(express.json());
app.use("/", studentRoutes);
app.use("/", questionRoutes);
app.use("/", mockTestRoutes);
/* -----------------------------------
   HOME ROUTE
----------------------------------- */

app.get("/", (req, res) => {
    res.send("Backend running successfully");
});

/* -----------------------------------
   STUDENT APIs
----------------------------------- */

// Get all students


// Register student


// Login student


// Get student submissions/history


/* -----------------------------------
   QUESTION APIs
----------------------------------- */

// Get all questions


// Get questions by topic


// Get options for question


/* -----------------------------------
   MOCK TEST APIs
----------------------------------- */

// Get all mock tests


// Get questions for a mock test


// Submit test answers

// Get result/score

// Leaderboard

/* -----------------------------------
   SERVER
----------------------------------- */

app.listen(5000, () => {
    console.log("Server running on port 5000");
});