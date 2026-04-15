import { createElement } from "../framework/render.js";
import { useState } from "../framework/state.js";
import { createContact } from "../api/contacts.js";
// import {}
const CONTACT_DEFAULT = {
  name: "",
  surname: "",
  number: "",
  email: "",
  contactType: "",
  gender: "",
};
export function ContactForm() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [contact, setContact] = useState(CONTACT_DEFAULT);
  function handleChange(event) {
    const target = event.target;
    const value = target.type === "checkbox" ? target.checked : target.value;
    // event.preventDefault();
    setContact((prev) => {
      // деструктуризируем прошлое значение contact для изменения определенного поля
      return { ...prev, [target.name]: value };
    });
  }

  async function handleSubmit(event) {
    setError(false);
    event.preventDefault();
    console.log(contact);
    try {
      setLoading(true);
      await createContact(contact);
      setContact(CONTACT_DEFAULT);
    } catch (err) {
      setError(true);
      console.error("Error: ", err);
    } finally {
      setLoading(false);
    }
  }

  return createElement(
    "form",
    {
      onSubmit: handleSubmit,
      className:
        "d-flex flex-column w-50 mt-5 mx-auto pb-2 pt-2 pr-1 pl-1 form-control",
    },
    createElement("input", {
      type: "text",
      id: "name",
      name: "name",
      placeholder: "Введите имя (обязательно): ",
      required: true,
      value: contact.name,
      onChange: handleChange,
      className: "mb-3 form-control",
    }),
    createElement("input", {
      type: "text",
      id: "surname",
      name: "surname",
      placeholder: "Введите фамилию (обязательно): ",
      required: true,
      value: contact.surname,
      onChange: handleChange,
      className: "mb-3 form-control",
    }),
    createElement("input", {
      type: "number",
      id: "number",
      name: "number",
      placeholder: "Введите номер телефона (обязательно): ",
      required: true,
      value: contact.number,
      onChange: handleChange,
      className: "mb-3 form-control",
    }),
    createElement("input", {
      type: "email",
      id: "email",
      name: "email",
      placeholder: "Введите адрес электронной почты: ",
      value: contact.email,
      onChange: handleChange,
      className: "mb-3 form-control",
    }),
    createElement(
      "select",
      {
        id: "contactType",
        name: "contactType",
        value: contact.contactType,
        onChange: handleChange,
        className: "mb-3",
      },
      createElement(
        "option",
        {
          value: "",
        },
        "Выберите тип",
      ),
      createElement(
        "option",
        {
          value: "personal",
        },
        "Личный",
      ),
      createElement(
        "option",
        {
          value: "work",
        },
        "Рабочий",
      ),
    ),
    createElement("input", {
      type: "radio",
      id: "genderMan",
      name: "gender",
      value: "man",
      onChange: handleChange,
      className: "d-block",
      checked: contact.gender === "man",
    }),
    createElement("label", { htmlFor: "genderMan", className: "" }, "Мужской"),
    createElement("input", {
      type: "radio",
      id: "genderWoman",
      name: "gender",
      value: "woman",
      onChange: handleChange,
      className: "",
      checked: contact.gender === "woman",
    }),
    createElement("label", { htmlFor: "genderWoman" }, "Женский"),
    createElement(
      "button",
      { type: "submit", className: "pt-2 pb-2 mt-3 btn btn-dark" },
      "Создать контакт",
    ),
    createElement(
      "p",
      {},
      error ? "Произошла какая-то ошибка" : loading ? "Загрузка..." : "",
    ),
  );
}
