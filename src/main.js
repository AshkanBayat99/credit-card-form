import "./style.css";

const showModalEl = document.getElementById("showModal");
console.log(showModalEl);
const payBtnEL = document.getElementById("payBtn");
console.log(payBtnEL);
const doneBtnEL = document.getElementById("doneBtn");
console.log(doneBtnEL);

payBtnEL.addEventListener("click", () => {
  showModalEl.classList.toggle("!flex");
  showModalEl.classList.remove("!hidden");
});

doneBtnEL.addEventListener("click", () => {
  showModalEl.classList.add("!hidden");
  showModalEl.classList.remove("!flex");
});
