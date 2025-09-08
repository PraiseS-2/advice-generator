const adviceID = document.querySelector("span");
const adviceContent = document.querySelector("h1");
const actionButton = document.querySelector("button");
const URL = "https://api.adviceslip.com/advice";

actionButton.addEventListener("click", () => {
  async function getAdvice() {
    const response = await fetch(URL);
    const data = await response.json();
console.log(data);

    adviceID.textContent = data.slip.id;
    adviceContent.textContent = data.slip.advice;
  }
  getAdvice(); 07060440986
});
