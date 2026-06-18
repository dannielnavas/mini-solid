import { createEffect, createSignal } from "solid-js";

const [count, setCount] = createSignal(0);

createEffect(() => {
  // document.querySelector("#count").textContent = count();
  document.querySelector("#is-divisible").textContent =
    count() % 3 === 0 ? "Yes" : "No";
});

createEffect(() => {
  console.log("Count changed", count());
  document.querySelector("#count").textContent = count();
});

createEffect(() => {
  console.log("Count changed again", count());
  document.querySelector("#double-count").textContent = count() * 2;
});

document.querySelector("#increment").addEventListener("click", () => {
  setCount(count() + 1);
  // document.querySelector("#count").textContent = count();
  // document.querySelector("#is-divisible").textContent =
  //   count() % 3 === 0 ? "Yes" : "No";
});
