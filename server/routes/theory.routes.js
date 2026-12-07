const express = require('express')
const router = express.Router()
const db = require("../config/db")


router.get("/fetchLessonBlocks", (req, res) => {    
    const { id } = req.query;
    db.query(`SELECT * FROM lesson_blocks WHERE lesson_id = ${id}`, (err, rows) => {
        if (err) {
            console.log(err)
            return
        }
        console.log(rows)
        res.send(rows)
    })
})

router.get("/fetchLessonBlockItems", (req, res) => {

    const { block_id } = req.query;
    
    db.query(`SELECT * FROM lesson_block_items WHERE block_id = ${block_id}`, (err, rows) => {
        if (err) {
            console.log(err)

            return
        }
        console.log(rows)
        res.send(rows)
    })
})

module.exports = router