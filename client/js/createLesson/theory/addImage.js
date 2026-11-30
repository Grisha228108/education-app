import { renderImage } from "../../theory";

export function addImage(parent) {
  const check_btn_save = document.querySelector(".save-btn")
  const check_img_input = document.querySelector("img-input")
  if (check_btn_save == null || check_img_input) {
    const input = document.createElement('input');
    input.className = "img-input"
    input.type = 'file';
    input.accept = 'image/*';

    input.addEventListener('change', (event) => {
      const image = showPreview(event);
      parent.appendChild(image);
      input.remove();
      // Удалить input
    });

    parent.appendChild(input);
    return
  }
  alert("Заполните предыдущее поле")
};

function showPreview(event) {
  const file = event.target.files[0];

  const src = URL.createObjectURL(file);

  const image = document.createElement('img');

  image.src = src;
  image.className = "img"
  image.id = src
  image.addEventListener("click", () => renderImage(image.id))

  return image;
};