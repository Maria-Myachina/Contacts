import { render, createElement } from "./framework/render";
function HelloWorld() {
  return createElement(
    "h1",
    { style: { color: "red" }, onClick: () => alert("Это наш фреймворк") },
    "Hello World!!!"
  );
}
render(HelloWorld, "app");
console.log(1);
