const express = require("express");

const router = express.Router();

const db = require("../db");
const bcrypt = require("bcrypt");

/* -----------------------------------
   STUDENT APIs
----------------------------------- */

// Get all students
router.get("/students", (req, res) => {

    const sql = "SELECT * FROM STUDENT";

    db.query(sql, (err, result) => {

        if (err) {

            console.log(err);
            res.status(500).send("Error fetching students");

        }
        else {

            res.json(result);

        }

    });

});

// Register student
router.post("/register", async (req, res) => {

    const { name, email, password, target_exam } = req.body;

    try {

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        const sql = `
            INSERT INTO STUDENT
            (name, email, password_hash, target_exam)
            VALUES (?, ?, ?, ?)
        `;

        db.query(
            sql,
            [name, email, hashedPassword, target_exam],
            (err, result) => {

                if (err) {

                    console.log(err);
                    res.status(500).send("Registration failed");

                }
                else {

                    res.send("Student registered successfully");

                }

            }
        );

    }
    catch (error) {

        console.log(error);
        res.status(500).send("Server error");

    }

});

// Login student
router.post("/login", (req, res) => {

    const { email, password } = req.body;

    const sql = `
        SELECT * FROM STUDENT
        WHERE email = ?
    `;

    db.query(sql, [email], async (err, result) => {

        if (err) {

            console.log(err);
            res.status(500).send("Login failed");

        }
        else {

            if (result.length === 0) {

                return res.status(401).json({
                    message: "Invalid email or password"
                });

            }

            const student = result[0];

            // Compare password with hash
            const isMatch = await bcrypt.compare(
                password,
                student.password_hash
            );

            if (isMatch) {

                res.json({
                    message: "Login successful",
                    student: student
                });

            }
            else {

                res.status(401).json({
                    message: "Invalid email or password"
                });

            }

        }

    });

});

// Student submissions/history
router.get("/submissions/:studentId", (req, res) => {

    const studentId = req.params.studentId;

    const sql = `
        SELECT *
        FROM SUBMISSION
        WHERE student_id = ?
    `;

    db.query(sql, [studentId], (err, result) => {

        if (err) {

            console.log(err);
            res.status(500).send("Error fetching submissions");

        }
        else {

            res.json(result);

        }

    });

});

module.exports = router;