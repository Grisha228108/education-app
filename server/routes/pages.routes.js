const express = require('express')
const router = express.Router()
const path = require("path")

router.get("/", (req, res) => {
    res.sendFile(path.join(__dirname + "/../../client/index.html"))
})

router.get("/subject/:subjectName/:id", (req, res) => {
    res.sendFile(path.join(__dirname + "/../../client/subject.html"))
})

router.get("/createLesson", (req, res) => {
    res.sendFile(path.join(__dirname + "/../../client/addLesson.html"))
})

module.exports = router