const express = require('express')
const router = express.Router()
const db = require("../config/db")


router.get("/fetchPracticeTasks/:lessonId", (req, res) => {

    const { lessonId } = req.params;
    
    db.query(`SELECT * FROM practice_tasks WHERE lesson_id = ${lessonId}`, (err, rows) => {
        if (err) {
            console.log(err)
            
            return
        }
        console.log(rows)
        res.send(rows)
    })
})

router.get("/fetchPracticeAnswers", (req, res) => {

    const { taskId } = req.query;
    
    db.query(`SELECT * FROM practice_answers WHERE task_id = ${taskId}`, (err, rows) => {
        if (err) {
            console.log(err)

            
            return
        }
        console.log(rows)
        res.send(rows)
    })
})

module.exports = router


