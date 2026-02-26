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
    { onSubmit: handleSubmit },
    createElement("input", {
      type: "text",
      id: "name",
      name: "name",
      placeholder: "Введите имя: ",
      value: contact.name,
      onChange: handleChange,
      className: "flex mt-50 ml-50 pb-20 pt-20 pr-10 pl10 pform-control",
    }),
    createElement("input", {
      type: "text",
      id: "surname",
      name: "surname",
      placeholder: "Введите фамилию: ",
      value: contact.name,
      onChange: handleChange,
      className: "form-control",
    }),
    createElement("input", {
      type: "number",
      id: "number",
      name: "number",
      placeholder: "Введите номер телефона: ",
      value: contact.name,
      onChange: handleChange,
      className: "form-control",
    }),
    createElement("input", {
      type: "email",
      id: "email",
      name: "email",
      placeholder: "Введите адрес электронной почты: ",
      value: contact.name,
      onChange: handleChange,
      className: "form-control",
    }),
    createElement(
      "select",
      {
        id: "contactType",
        name: "contactType",
        value: contact.name,
        onChange: handleChange,
        className: "form-control",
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
      className: "form-control",
      checked: contact.gender === "man",
    }),
    createElement("label", { htmlFor: "genderMan" }, "Мужской"),
    createElement("input", {
      type: "radio",
      id: "genderWoman",
      name: "gender",
      value: "woman",
      onChange: handleChange,
      className: "form-control",
      checked: contact.gender === "woman",
    }),
    createElement("label", { htmlFor: "genderWoman" }, "Женский"),
    createElement(
      "button",
      { type: "submit", disabled: !loading },
      "Создать контакт",
    ),
    createElement(
      "p",
      {},
      error ? "Произошла какая-то ошибка" : loading ? "Загрузка..." : "",
    ),
  );
}
