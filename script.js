//images
let mainImg = document.getElementById("main-image");
let previews = document.querySelectorAll(".images__preview-img");

console.log(mainImg);

previews.forEach((preview) => {
  preview.addEventListener("click", () => {
    mainImg.src = preview.src;
  });
});
//size selection
let selectedSize = null;
let sizeItems = document.querySelectorAll(".size__item");

sizeItems.forEach((sizeItem) => {
  sizeItem.addEventListener("click", () => {
    sizeItems.forEach((sizeItem) => {
      sizeItem.classList.remove("active");
    });
    sizeItem.classList.add("active");
    selectedSize = sizeItem.textContent;
  });
});
// button buy
let buttonBuy = document.getElementById("button-buy");
let message = document.getElementById("message");

buttonBuy.addEventListener("click", () => {
  message.classList.remove("error");
  message.classList.remove("success");
  if (selectedSize === null) {
    message.classList.add("error");
    message.textContent = "First choose the size";
  } else {
    message.textContent = `You have selected a size ${selectedSize}`;
    message.classList.add("success");
  }
});
