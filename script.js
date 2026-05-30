const createThemeButton = document.getElementById("theme-btn");

const themeGrid = document.querySelector(".theme-grid");

createThemeButton.addEventListener("click", buildNewTheme);

themeGrid.addEventListener("click", function(event){

  if(event.target.closest(".copy-color")){

    const button = event.target.closest(".copy-color");

    const codeText =
      button.parentElement.querySelector(".color-code").textContent;

    navigator.clipboard.writeText(codeText)
      .then(() => {
        showCopied(button);
      });

  }

});

function buildNewTheme(){

  const cards = document.querySelectorAll(".theme-card");

  cards.forEach((card) => {

    const randomHex = createRandomHex();

    const colorArea = card.querySelector(".theme-color");

    const codeLabel = card.querySelector(".color-code");

    colorArea.style.background = randomHex;

    codeLabel.textContent = randomHex;

  });

}

function createRandomHex(){

  const hexLetters = "0123456789ABCDEF";

  let finalColor = "#";

  for(let i = 0; i < 6; i++){

    finalColor += hexLetters[Math.floor(Math.random() * 16)];

  }

  return finalColor;

}

function showCopied(button){

  const icon = button.querySelector("i");

  icon.classList.remove("fa-copy");

  icon.classList.add("fa-check");

  button.style.background = "#22c55e";

  setTimeout(() => {

    icon.classList.remove("fa-check");

    icon.classList.add("fa-copy");

    button.style.background = "";

  }, 1200);

}