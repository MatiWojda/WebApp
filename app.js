const countEl = document.getElementById("count");
const btnMinus = document.getElementById("btnMinus");
const btnPlus = document.getElementById("btnPlus");

let count = 0;

function render() {
  countEl.textContent = String(count);
}

btnMinus.addEventListener("click", () => {
  count -= 1;
  render();
});

btnPlus.addEventListener("click", () => {
  count += 1;
  render();
});

render();
