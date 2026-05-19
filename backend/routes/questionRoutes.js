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

// Get all topics
router.get("/topics", (req, res) => {

    const sql = `
        SELECT * FROM TOPIC
    `;

    db.query(sql, (err, result) => {

        if (err) {

            console.log(err);
            res.status(500).send("Error fetching topics");

        }
        else {

            res.json(result);

        }

    });

});

// Get topics by subject
router.get("/topics/:subject", (req, res) => {

    const subject = req.params.subject;

    const sql = `
SELECT
MIN(topic_id) AS topic_id,
name,
subject
FROM TOPIC
WHERE subject = ?
GROUP BY name, subject
`;

    db.query(sql, [subject], (err, result) => {

        if (err) {

            console.log(err);
            res.status(500).send("Error fetching topics");

        }
        else {

            res.json(result);

        }

    });

});

/* -----------------------------------
   GET EXPLANATION
----------------------------------- */

router.get(

"/explanation/:questionId",

(req,res)=>{

const questionId=
req.params.questionId;

const sql=`

SELECT *

FROM EXPLANATION

WHERE
question_id=?

`;

db.query(

sql,

[questionId],

(err,result)=>{

if(err){

console.log(err);

res.status(500).send(
"Error fetching explanation"
);

}

else{

res.json(result);

}

}

);

});

module.exports = router;