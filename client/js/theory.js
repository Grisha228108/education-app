import { checkTheme } from "./theme.js"
import { fetchLessonForId } from "./generalFunction.js"

const title = document.querySelector(".theory-title")
const contentBlock = document.querySelector(".content")
const url = window.location.search
const urlParams = new URLSearchParams(url)
const pageId = urlParams.get("id")

title.textContent = await fetchLessonForId(pageId)


// async function fetchLessonForId() {
//     const res = await fetch(`/fetchLessonForId?id=${pageId}`, { method: 'GET' })

//     const [ lesson ] = await res.json()

//     console.log(lesson)
//     title.textContent = lesson.title
// }

async function fetchLessonBlocks() {
    const res = await fetch(`/fetchLessonBlocks?id=${pageId}`, { method: 'GET' })

    const lessonBlocks = await res.json()
    const sortLessonBlocks = lessonBlocks.sort((a, b) => a.order_number - b.order_number)

    renderLesson(sortLessonBlocks)
}

fetchLessonForId()
fetchLessonBlocks()



function renderLesson(lessonBlocks) {
    lessonBlocks.forEach((block) => {
        const item = document.createElement("div");
        console.log(block)
        switch (block.block_type) {
            case "title":
                const title = document.createElement("h2");
                title.textContent = block.content;
                title.className = "subheading"
                item.appendChild(title)
                break
            case "paragraph":
                const text = document.createElement("p");
                text.textContent = block.content;
                text.className = "paragraph"
                item.appendChild(text)

                break
            case "image":
                const image = document.createElement("img")
                image.src = block.image_url
                image.id = `${block.id}`
                image.className = "img"
                image.addEventListener("click", () => renderImage(block.id))

                item.appendChild(image)
                break
            case "list":
                if (block.content != null) {
                    const textBeforeUl = document.createElement("p");
                    textBeforeUl.textContent = block.content;
                    textBeforeUl.className = "paragraph"
                    item.appendChild(textBeforeUl)
                }
                fetchLessonBlocksItems(block.id, item)
                break


        }
        contentBlock.appendChild(item)
    })
}


async function fetchLessonBlocksItems(block_id, item) {
    const res = await fetch(`/fetchLessonBlockItems?block_id=${block_id}`, { method: 'GET' })

    const lessonBlocksItems = await res.json()
    const sortLessonBlocksItems = lessonBlocksItems.sort((a, b) => a.order_number - b.order_number)
    
    const ul = document.createElement("ul")
    sortLessonBlocksItems.forEach((item) => {
        const li = document.createElement("li")
        li.className = "element-ul"
        const text = document.createElement("p")
        text.style.display = "inline"
        text.textContent = item.text;
        text.className = "paragraph"
        li.appendChild(text)
        ul.appendChild(li)
    })
    item.appendChild(ul)
    
}

checkTheme()