const express = require('express')
const router = express.Router()
const db = require("../config/db")

router.get("/fetchSubjects", (req, res) => {
    db.query("SELECT * FROM subjects", (err, rows) => {
        if (err) {
            console.log(err)
            return
        }
        console.log(rows)
        res.send(rows)
    })
})

module.exports = router
