(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})(),document.querySelector(`#app`).innerHTML=`
<div class="flex justify-center">
  <section class="bg-stone-800 w-72 rounded-lg mt-20 p-4 pb-12">
    <header class="text-4xl font-bold font-serif text-white text-center py-2 mb-8">Counter</header>
    <span id="count" class="bg-gray-50 text-center text-6xl font-bold font-mono text-gray-900 px-20 py-4 rounded-lg">0</span>
    <div class="flex justify-center gap-4 mt-12">
      <button id="plus" class="rounded-full bg-stone-400 text-5xl text-gray-800 p-2 hover:bg-stone-600 hover:text-gray-300">＋</button>
      <button id="minus" class="rounded-full bg-stone-400 text-5xl text-gray-800 p-2 hover:bg-stone-600 hover:text-gray-300">－</button>
      <button id="reset" class="rounded bg-stone-400 text-2xl font-mono font-bold text-gray-800 p-2 hover:bg-stone-600 hover:text-gray-300">RESET</button>
    </div>
  </section>
</div>
`;var e=document.querySelector(`#count`),t=Number(localStorage.getItem(`count`))||0,n=document.querySelector(`#plus`),r=document.querySelector(`#minus`),i=document.querySelector(`#reset`);function a(){e.textContent=t,localStorage.setItem(`count`,t),t<0?(e.classList.remove(`text-gray-900`),e.classList.add(`text-red-500`)):(e.classList.remove(`text-red-500`),e.classList.add(`text-gray-900`))}n.addEventListener(`click`,()=>{t+=1,e.textContent=t,a()}),r.addEventListener(`click`,()=>{--t,e.textContent=t,a()}),i.addEventListener(`click`,()=>{t=0,e.textContent=t,a()}),a();