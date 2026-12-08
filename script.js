const button = document.getElementById("helloButton");
const intro = document.getElementById("introduction");

const sayThanks = function() {
    intro.textContent = "Hello!! Thanks For Visiting My Page!";
}

button.addEventListener("click",sayThanks);