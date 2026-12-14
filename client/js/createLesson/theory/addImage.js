import { renderImage } from "../../generalFunction.js"

export function addImage(parent) {
  const previewDiv = document.querySelector(".preview-developments")
  const inputInPreview = previewDiv.querySelector("input, textarea")
  console.log(previewDiv)
  if (inputInPreview == null) {
    const input = document.createElement('input');
    input.className = "img-input"
    input.type = 'file';
    input.accept = 'image/*';
    input.required = true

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