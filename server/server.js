const express = require('express')
const app = express()
const PORT = 3500
const path = require("path")
const db = require('./config/db');
const errorHandler = require('./middleware/errorHandler');

const pagesRoutes = require('./routes/pages.routes.js');
const subjectsRoutes = require('./routes/subjects.routes.js');

app.use(express.static(path.join(__dirname + "/../client")))
app.use(express.json())

app.use(pagesRoutes);
app.use(subjectsRoutes);

app.get('/fetchLessons/:id', (req, res) => {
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

app.get('/fetchLessonForId', (req, res) => {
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

app.get("/fetchLessonBlocks", (req, res) => {    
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

app.get("/fetchLessonBlockItems", (req, res) => {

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

app.get("/fetchPracticeTasks/:lessonId", (req, res) => {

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

app.get("/fetchPracticeAnswers", (req, res) => {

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

app.use(errorHandler);

app.listen(PORT, () => {
    console.log(`Сервер запущен по адресу: http://localhost:${PORT}`)
          
})