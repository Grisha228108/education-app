import { resize } from './resize.js';
import { createSaveLogo } from './createSaveLogo.js';
import { getOrder } from '../getOrder.js';

function addSubheading(preview) {
  const check_btn_save = document.querySelector(".save-btn")

  if (check_btn_save == null) {
    const order = getOrder()
    const headLine = document.createElement("textarea")
    headLine.className = "subheading subheading_create"
    headLine.placeholder = "Введите заголовок"
    headLine.style.height = "1.95em"
    headLine.name = `subheading-${order}`
    headLine.required = true
    headLine.style.width = preview.offsetWidth-150 + "px"
    headLine.addEventListener("input", () => resize(headLine))

    createSaveLogo(headLine, "h2", preview)
    return
  }
    alert("Заполните предыдущее поле")
}

export { addSubheading };