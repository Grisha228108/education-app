export function addLessonTopic(preview) {
    const lessonTopicText = document.querySelector("#lesson-name")
    let lessonTopic = document.querySelector(".theory-title")

    if (lessonTopic == null) {
        lessonTopic = document.createElement("h1") 
        lessonTopic.className = "title theory-title"
        preview.appendChild(lessonTopic)
    }
    lessonTopicText.addEventListener("input", () => {
        if (lessonTopicText.value.lenght >= 255)
            lessonTopicText.textContent
        lessonTopic.textContent = lessonTopicText.value
    })
}
