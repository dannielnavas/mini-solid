import { createEffect, createMemo, createSignal } from "solid-js";

const [count, setCount] = createSignal(0);
const dobleCount = () => count() * 2;
const isDivisibleBy3 = createMemo(() => count() % 3 === 0);

createEffect(() => {
  // document.querySelector("#count").textContent = count();
  document.querySelector("#is-divisible").textContent = isDivisibleBy3()
    ? "Yes"
    : "No";
});

createEffect(() => {
  console.log("Count changed", count());
  document.querySelector("#count").textContent = count();
});

createEffect(() => {
  console.log("Count changed again", count());
  document.querySelector("#double-count").textContent = dobleCount();
});

document.querySelector("#increment").addEventListener("click", () => {
  setCount(count() + 1);
  // document.querySelector("#count").textContent = count();
  // document.querySelector("#is-divisible").textContent =
  //   count() % 3 === 0 ? "Yes" : "No";
});
