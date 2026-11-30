async function fetchLessonForId(pageId) {
    const res = await fetch(`/fetchLessonForId?id=${pageId}`, { method: 'GET' })

    const [ lesson ] = await res.json()

    console.log(lesson)
    return lesson.title
}

let isOpen = false;

function renderImage(blockId) {
    const image = document.getElementById(blockId)
    if (!isOpen) {
        const shadow = document.createElement("div")
        shadow.style.backgroundColor = "rgba(0, 0, 0, 0.9)"
        shadow.style.position = "fixed"
        shadow.className = "shadowKill"
        shadow.style.zIndex = "9998"
        shadow.style.width = "100%"
        shadow.style.height = "100%"
        shadow.style.top = "0";
        shadow.style.left = "0";

        image.style.position = "fixed"
        image.style.zIndex = "9999"
        image.style.width = "600px";
        image.style.left = "50%";
        image.style.top = "50%";
        image.style.transform = "translate(-50%, -50%)"

        document.body.appendChild(shadow)
        isOpen = true;
    } else {
        const shadow = document.querySelector(".shadowKill")
        if (shadow) shadow.remove()

        image.style.position = "";
        image.style.width = ""
        image.style.transform = ""
        isOpen = false;
    }
}
export {fetchLessonForId, renderImage}