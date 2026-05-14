const express = require("express");

const router = express.Router();

const db = require("../db");

/* -----------------------------------
   QUESTION APIs
----------------------------------- */

// Get all questions
router.get("/questions", (req, res) => {

    const sql = "SELECT * FROM QUESTION";

    db.query(sql, (err, result) => {

        if (err) {

            console.log(err);
            res.status(500).send("Error fetching questions");

        }
        else {

            res.json(result);

        }

    });

});

// Get questions by topic
router.get("/questions/:topicId", (req, res) => {

    const topicId = req.params.topicId;

    const sql = `
        SELECT * FROM QUESTION
        WHERE topic_id = ?
    `;

    db.query(sql, [topicId], (err, result) => {

        if (err) {

            console.log(err);
            res.status(500).send("Error fetching questions");

        }
        else {

            res.json(result);

        }

    });

});

// Get options for question
router.get("/options/:questionId", (req, res) => {

    const questionId = req.params.questionId;

    const sql = `
        SELECT * FROM OPTIONS
        WHERE question_id = ?
    `;

    db.query(sql, [questionId], (err, result) => {

        if (err) {

            console.log(err);
            res.status(500).send("Error fetching options");

        }
        else {

            res.json(result);

        }

    });

});

module.exports = router;