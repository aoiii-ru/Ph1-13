import './style.css'
import javascriptLogo from './assets/javascript.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import { setupCounter } from './counter.js'

document.querySelector('#app').innerHTML = `
<div class="flex justify-center">
  <section class="bg-stone-800 w-72 rounded-lg mt-20 p-4 pb-12">
    <header class="text-4xl font-bold font-serif text-white text-center py-2 mb-8">Counter</header>
    <span id="count" class="bg-gray-50 text-center text-6xl font-bold font-mono text-gray-900 px-20 py-4 rounded-lg">0</span>
    <div class="flex justify-center gap-4 mt-12">
      <button id="plus" class="rounded-full bg-stone-400 text-5xl text-gray-800 p-2 hover:bg-stone-600 hover:text-gray-300">＋</button>
      <button id="minus" class="rounded-full bg-stone-400 text-5xl text-gray-800 p-2 hover:bg-stone-600 hover:text-gray-300">－</button>
      <button id="reset" class="rounded-lg bg-stone-400 text-2xl font-mono font-bold text-gray-800 p-2 hover:bg-stone-600 hover:text-gray-300">RESET</button>
    </div>
  </section>
</div>
`

const countText = document.querySelector("#count");
let count = Number(localStorage.getItem("count")) || 0;
const plusBtn = document.querySelector("#plus");
const minusBtn = document.querySelector("#minus");
const resetBtn = document.querySelector("#reset");

function updated() {
  countText.textContent = count;

  localStorage.setItem("count", count);

  if (count < 0) {
    countText.classList.remove("text-gray-900")
    countText.classList.add("text-red-500")
  } else {
    countText.classList.remove("text-red-500")
    countText.classList.add("text-gray-900")
  };
};

plusBtn.addEventListener("click", () => {
  count += 1;
  countText.textContent = count;
  updated();
});

minusBtn.addEventListener("click", () => {
  count -= 1;
  countText.textContent = count;
  updated();
});

resetBtn.addEventListener("click", () => {
  count = 0;
  countText.textContent = count;
  updated();
});

updated();
