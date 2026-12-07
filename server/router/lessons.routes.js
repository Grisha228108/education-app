const express = require('express')
const router = express.Router()
const db = require("../config/db")

router.get('/fetchLessons/:id', (req, res) => {
  const { id } = req.params;

  db.query(`SELECT * FROM lessons WHERE subject_id = ${id}`, (err, rows) => {
    if (err) {
            console.log(err)
            return
        }
        console.log(rows)
        res.json(rows)
  })
});


router.get('/fetchLessonForId', (req, res) => {
  const { id } = req.query;

  db.query(`SELECT * FROM lessons WHERE id = ${id}`, (err, rows) => {
    if (err) {
            console.log(err)
            return
        }
        console.log(rows)
        res.json(rows)
  })
});

module.exports = router