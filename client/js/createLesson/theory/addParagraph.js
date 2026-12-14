import { resize } from './resize.js';
import { createSaveLogo } from './createSaveLogo.js';
import { getOrder } from '../getOrder.js';

export function addParagraph(preview) {
    const check_btn_save = document.querySelector(".save-btn")
    if (check_btn_save == null) {
        const order = getOrder()
        const paragraph = document.createElement("textarea")

        paragraph.className = "paragraph paragraph_create"
        paragraph.placeholder = "Введите абзац"
        paragraph.style.width = preview.offsetWidth-200 + "px"
        paragraph.required = true
        paragraph.name = `paragraph-${order}`
        paragraph.style.height = "1.95em"
        paragraph.addEventListener("input", () => resize(paragraph))

        createSaveLogo(paragraph, 'p', preview);
        
        return;
    }
    alert("Заполните предыдущее поле")
};