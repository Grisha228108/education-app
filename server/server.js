
const express = require('express')
const app = express()
const PORT = 3500
const path = require("path")
const db = require('./config/db');
const errorHandler = require('./middleware/errorHandler');

const pagesRoutes = require('./routes/pages.routes.js');
const subjectsRoutes = require('./routes/subjects.routes.js');
const lessonsRoutes = require('./routes/lessons.routes.js');
const theoryRoutes = require('./routes/theory.routes.js');
const practiceRoutes = require('./routes/practice.routes.js');

app.use(express.static(path.join(__dirname + "/../client")))
app.use(express.json())

app.use(pagesRoutes);
app.use(subjectsRoutes);
app.use(lessonsRoutes)
app.use(theoryRoutes)
app.use(practiceRoutes)

app.use(errorHandler);

app.listen(PORT, () => {
    console.log(`Сервер запущен по адресу: http://localhost:${PORT}`)
          
})
