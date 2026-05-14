const express = require("express");

const router = express.Router();

const db = require("../db");

/* -----------------------------------
   MOCK TEST APIs
----------------------------------- */

// Get all mock tests
router.get("/mocktests", (req, res) => {

    const sql = "SELECT * FROM MOCK_TEST";

    db.query(sql, (err, result) => {

        if (err) {

            console.log(err);
            res.status(500).send("Error fetching mock tests");

        }
        else {

            res.json(result);

        }

    });

});

// Get questions for a mock test
router.get("/mocktest/:mockTestId/questions", (req, res) => {

    const mockTestId = req.params.mockTestId;

    const sql = `
        SELECT QUESTION.*
        FROM QUESTION
        JOIN MOCK_TEST_QUESTION
        ON QUESTION.question_id = MOCK_TEST_QUESTION.question_id
        WHERE MOCK_TEST_QUESTION.mock_test_id = ?
    `;

    db.query(sql, [mockTestId], (err, result) => {

        if (err) {

            console.log(err);
            res.status(500).send("Error fetching mock test questions");

        }
        else {

            res.json(result);

        }

    });

});

// Submit test answers
router.post("/submit-test", (req, res) => {

    const {
        student_id,
        question_id,
        selected_option_id,
        mock_test_id,
        is_correct,
        time_taken_secs
    } = req.body;

    const sql = `
        INSERT INTO SUBMISSION
        (
            student_id,
            question_id,
            selected_option_id,
            mock_test_id,
            is_correct,
            time_taken_secs
        )
        VALUES (?, ?, ?, ?, ?, ?)
    `;

    db.query(
        sql,
        [
            student_id,
            question_id,
            selected_option_id,
            mock_test_id,
            is_correct,
            time_taken_secs
        ],
        (err, result) => {

            if (err) {

                console.log(err);
                res.status(500).send("Submission failed");

            }
            else {

                res.send("Answer submitted successfully");

            }

        }
    );

});

// Get result/score
router.get("/results/:studentId/:mockTestId", (req, res) => {

    const studentId = req.params.studentId;
    const mockTestId = req.params.mockTestId;

    const sql = `
        SELECT
            COUNT(*) AS total_attempted,
            SUM(is_correct) AS correct_answers
        FROM SUBMISSION
        WHERE student_id = ?
        AND mock_test_id = ?
    `;

    db.query(sql, [studentId, mockTestId], (err, result) => {

        if (err) {

            console.log(err);
            res.status(500).send("Error fetching result");

        }
        else {

            const total = result[0].total_attempted;
            const correct = result[0].correct_answers;

            const score = correct;

            res.json({
                total_attempted: total,
                correct_answers: correct,
                score: score
            });

        }

    });

});

// Leaderboard
router.get("/leaderboard", (req, res) => {

    const sql = `
        SELECT
            STUDENT.student_id,
            STUDENT.name,
            COUNT(SUBMISSION.submission_id) AS total_attempted,
            SUM(SUBMISSION.is_correct) AS total_correct
        FROM STUDENT
        JOIN SUBMISSION
        ON STUDENT.student_id = SUBMISSION.student_id
        GROUP BY STUDENT.student_id
        ORDER BY total_correct DESC
    `;

    db.query(sql, (err, result) => {

        if (err) {

            console.log(err);
            res.status(500).send("Error fetching leaderboard");

        }
        else {

            res.json(result);

        }

    });

});

module.exports = router;