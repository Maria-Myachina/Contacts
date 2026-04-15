import { createElement } from "../framework/render.js";

export function ContactCard(props) {
  const { contact } = props;
  return createElement(
    "div",
    {},
    createElement("h3", {}, contact.name),
    createElement(
      "ul",
      {},
      createElement("li", {}, `Номер телефона: ${contact.number}`),
      createElement(
        "li",
        {},
        `Адреса электронной почты: ${contact.email || "Нет адреса электронной почты"}`,
      ),
      createElement("li", {}, `Тип: ${contact.contactType || "Не указан"}`),
      createElement("li", {}, `Пол: ${contact.gender || "Не указан"}`),
    ),
  );
}





































// function caic () {
//   return 2 + 2;
// }

// console.log(typeof calc); //function

// console.log()

// console.log("Start");

// setTimeout(() => console.log("Timeout"), 0);

// Promise.resolve().then(() => console.log("Promise"));

// console.log("End");

// // Start, End, Promise, Timeout
