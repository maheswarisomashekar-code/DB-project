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

        const hashedPassword =
        await bcrypt.hash(password,10);

        const sql = `
        INSERT INTO STUDENT
        (
        name,
        email,
        password_hash,
        target_exam
        )
        VALUES
        (
        ?,
        ?,
        ?,
        ?
        )
        `;

        db.query(

        sql,

        [
        name,
        email,
        hashedPassword,
        target_exam
        ],

        (err,result)=>{

        if(err){

        console.log(err);

        res.status(500).send(
        "Registration failed"
        );

        }

        else{

        res.send(
        "Student registered successfully"
        );

        }

        }

        );

    }

    catch(error){

    console.log(error);

    res.status(500).send(
    "Server error"
    );

    }

});


/* -----------------------------------
   LOGIN STUDENT
----------------------------------- */

router.post("/login",(req,res)=>{

const {

email,
password

}=req.body;

const sql=`

SELECT *

FROM STUDENT

WHERE email=?

`;

db.query(

sql,

[email],

async(err,result)=>{

if(err){

console.log(err);

return res.status(500).send(
"Login failed"
);

}

if(result.length===0){

return res.status(401).json({

message:
"Invalid email or password"

});

}

const student=
result[0];

const isMatch=

await bcrypt.compare(

password,
student.password_hash

);

if(isMatch){

const {

password_hash,
...safeStudent

}=student;

res.json({

message:
"Login successful",

student:
safeStudent

});

}

else{

res.status(401).json({

message:
"Invalid email or password"

});

}

}

);

});


/* -----------------------------------
   SAVE REVIEW QUESTION
----------------------------------- */

router.post("/save-review",(req,res)=>{

const {

student_id,
question_id,
note

}=req.body;

const sql=`

INSERT INTO REVIEW
(
student_id,
question_id,
saved_at,
note
)

VALUES
(
?,
?,
NOW(),
?
)

`;

db.query(

sql,

[
student_id,
question_id,
note
],

(err,result)=>{

if(err){

console.log(err);

res.status(500).send(
"Error saving review"
);

}

else{

res.json({

message:
"Question saved"

});

}

}

);

});


/* -----------------------------------
   GET REVIEW QUESTIONS
----------------------------------- */

router.get(
"/review/:studentId",

(req,res)=>{

const studentId=
req.params.studentId;

const sql=`

SELECT

REVIEW.review_id,
REVIEW.note,
QUESTION.question_id,
QUESTION.text

FROM REVIEW

JOIN QUESTION

ON REVIEW.question_id=
QUESTION.question_id

WHERE
REVIEW.student_id=?

`;

db.query(

sql,

[studentId],

(err,result)=>{

if(err){

console.log(err);

res.status(500).send(
"Error fetching review"
);

}

else{

res.json(result);

}

}

);

});


/* -----------------------------------
   DELETE REVIEW QUESTION
----------------------------------- */

router.delete(

"/review/:reviewId",

(req,res)=>{

const reviewId=
req.params.reviewId;

const sql=`

DELETE FROM REVIEW

WHERE review_id=?

`;

db.query(

sql,

[reviewId],

(err,result)=>{

if(err){

console.log(err);

res.status(500).send(
"Delete failed"
);

}

else{

res.json({

message:
"Deleted"

});

}

}

);

});


/* -----------------------------------
   SAVE / UPDATE LEADERBOARD SCORE
----------------------------------- */

router.post(
"/leaderboard",

(req,res)=>{

const {

mock_test_id,
student_id,
score

}=req.body;

const checkSql=`

SELECT *

FROM LEADERBOARD

WHERE student_id=?

`;

db.query(

checkSql,

[student_id],

(err,result)=>{

if(err){

console.log(err);

return res.status(500).send(
"Error checking score"
);

}

if(result.length>0){

const updateSql=`

UPDATE LEADERBOARD

SET
score=?,
mock_test_id=?

WHERE student_id=?

`;

db.query(

updateSql,

[
parseInt(score),
mock_test_id,
student_id
],

(err)=>{

if(err){

console.log(err);

res.status(500).send(
"Update failed"
);

}

else{

res.json({

message:
"Score updated"

});

}

}

);

}

else{

const insertSql=`

INSERT INTO LEADERBOARD
(
mock_test_id,
student_id,
score,
student_rank
)

VALUES
(
?,
?,
?,
0
)

`;

db.query(

insertSql,

[
mock_test_id,
student_id,
parseInt(score)
],

(err)=>{

if(err){

console.log(err);

res.status(500).send(
"Insertion failed"
);

}

else{

res.json({

message:
"Score inserted"

});

}

}

);

}

}

);

});

/* -----------------------------------
   GET LEADERBOARD
----------------------------------- */

router.get(
"/leaderboard",
(req,res)=>{

const sql=`

SELECT

STUDENT.name,
LEADERBOARD.score

FROM LEADERBOARD

JOIN STUDENT

ON LEADERBOARD.student_id=
STUDENT.student_id

ORDER BY
LEADERBOARD.score DESC

`;

db.query(
sql,
(err,result)=>{

if(err){

console.log(err);

res.status(500).send(
"Error fetching leaderboard"
);

}
else{

const rankedResult=

result.map(
(item,index)=>({

rank:index+1,
...item

})
);

res.json(
rankedResult
);

}

}
);

});

module.exports=router;