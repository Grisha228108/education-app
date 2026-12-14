import { addSubheading } from './createLesson/theory/addSubheading.js';
import { addParagraph } from './createLesson/theory/addParagraph.js';
import { addList } from './createLesson/theory/createList.js';
import { addImage } from './createLesson/theory/addImage.js';
import { addLessonTopic } from './createLesson/theory/addLessonTopic.js';

localStorage.setItem("order", 0)

const previewDiv = document.querySelector(".preview-developments")


const subjectsList = document.getElementById("lessons-select")
function createOptions(subjects) {

    subjects.forEach(element => {
        const sub = document.createElement("option")
        sub.textContent = element.name
        sub.value = element.slug
        subjectsList.appendChild(sub)
    });
}

async function fetchSubjects() {
    const res = await fetch('fetchSubjects')
    const data = await res.json()
    const updatedSubjects = data.map((subject) => {
        return {name: subject.name, slug: subject.slug}
    })
    createOptions(updatedSubjects)
}

fetchSubjects()

function previewSite() {
    
    const buttonHeadline = document.getElementById("headline")
    const buttonParagraph = document.getElementById("paragraph")
    const buttonList = document.getElementById("list")
    const buttonImage = document.getElementById("image")

    addLessonTopic(previewDiv)

    buttonHeadline.addEventListener("click", () => addSubheading(previewDiv))
    buttonParagraph.addEventListener("click", () => addParagraph(previewDiv))
    buttonList.addEventListener("click", () => addList(previewDiv))
    buttonImage.addEventListener("click", () => addImage(previewDiv))
}

previewSite()

previewDiv.addEventListener("submit", async (event) => {
    event.preventDefault()

})