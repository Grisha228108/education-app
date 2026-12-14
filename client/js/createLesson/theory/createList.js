import { resize } from './resize.js';
import { createSaveLogo } from './createSaveLogo.js';
import { getOrder } from '../getOrder.js';

function addList(preview) {
    const check_btn_save = document.querySelector(".save-btn");

    if (check_btn_save !== null) {
        alert("Заполните предыдущее поле");
        return;
    };

    const wrapper = document.createElement('div');
    wrapper.className = 'list-wrapper';

    const ul = document.createElement("ul")
    const nameList = document.createElement("textarea")
    const order = getOrder()
    const addElementButton = document.createElement("button")
    addElementButton.className = "auxil-btn"
    addElementButton.id = "elementList"
    addElementButton.type = "button"
    addElementButton.textContent = "Добавить новый элемент"
    addElementButton.addEventListener("click", () => createElementList(ul, preview));

    createElementList(ul, preview);
    
    nameList.className = "paragraph paragraph_create";
    nameList.placeholder = "Введите название списка";
    nameList.required = true
    nameList.name = `list-${order}`
    nameList.style.width = preview.offsetWidth-300 + "px";
    nameList.addEventListener("input", () => resize(nameList));
    
    wrapper.appendChild(nameList)
    wrapper.appendChild(ul);

    preview.appendChild(wrapper);
    createSaveLogo(nameList, "p", wrapper)
    createSaveLogo(ul, "ul", wrapper, addElementButton)
};

function createElementList(ul, preview) {
    const li = document.createElement("li");

    li.className = "element-ul";

    const order = getOrder()
    const paragraph = document.createElement("textarea");

    paragraph.className = "paragraph paragraph_create";
    paragraph.placeholder = "Введите элемент списка";
    paragraph.required = true
    paragraph.name = `list-item-${order}`

    paragraph.style.width = preview.offsetWidth-325 + "px";
    paragraph.addEventListener("input", () => resize(paragraph));

    li.appendChild(paragraph);
    ul.appendChild(li);
}

export { addList };