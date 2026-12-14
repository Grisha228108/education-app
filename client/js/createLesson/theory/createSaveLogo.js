export function createSaveLogo(element, tag, preview, btnAppend=null) {
    const wrapper = document.createElement('div');
    const btn = document.createElement('button');

    btn.textContent = 'Сохранить';
    btn.className = "save-btn"
    btn.type = "button"

    // При нажатии на кнопку сохранить, удаляется поле ввода и кнопка, на их месте появляется заголовок
    btn.addEventListener('click', () => {
      if (tag == "ul" || element.value.length != 0) {
        if (tag == "ul") {

          // проверяем что все пункты списка заполнены
          for (let i = 0; i < element.children.length; i++) {
            if (element.children[i].children[0].value == "") {
              alert("Введите текст в каждый добавленый пункт!")
              return
            }
          }
          console.log(element.children)
          // а только после этого меняем тэг при этом сохраняя изменения
          for (let i = 0; i < element.children.length; i++) {

            const itemTextarea = element.children[i].children[0]
            itemTextarea.hidden = true
            
            const itemParagraph = document.createElement("p")
            itemParagraph.textContent = itemTextarea.value
            element.children[i].appendChild(itemParagraph)
            element.children[i].className += " paragraph"
          }
          
          // удаляем лишнюю кнопку, добавляющую новый элемент списка. "addElementButton"
          if (btnAppend) {
            btnAppend.remove()
          }

          btn.remove()
          return
        }

        const newEl = document.createElement(tag);
        newEl.textContent = element.value;
        newEl.className = element.className
        element.hidden = true
        console.log(element.value)
        btn.remove();
        wrapper.appendChild(newEl);
        return;
      };

      alert('Сохраните текст!');
    });

    wrapper.appendChild(element);
    if (btnAppend) {
      wrapper.appendChild(btnAppend)
    }
    wrapper.appendChild(btn);
    
    preview.appendChild(wrapper);
}