import {
  setCurrentComponentId,
  clearCurrentComponentId,
  componentIds,
} from "./state";

// функция по созданию DOM элемента
// tag - имя HTML тега (div, p, button, ...)
// attributes = {} - объект атрибутов (классы, стили, обработчики)
// ...children - остаточные параметры для дочерних элементов
export function createElement(tag, attributes = {}, ...children) {
  // создаем HTML элемент
  const element = document.createElement(tag);
  // перебираем все ключи атрибутов
  Object.keys(attributes).forEach((key) => {
    if (key === "className") {
      element.className = attributes[key];
    } else if (key === "style" && typeof attributes[key] === "object") {
      Object.assign(element.style, attributes[key]);
    } else if (key.startsWith("on") && typeof attributes[key] === "function") {
      const eventName = key.substring(2).toLowerCase();
      element.addEventListener(eventName, attributes[key]);
    } else if (
      (key !== "value" || tag.toLowerCase() !== "select") &&
      key in element &&
      typeof attributes[key] !== "function"
    ) {
      element[key] = attributes[key];
    } else if (key !== "value" || tag.toLowerCase() !== "select") {
      element.setAttribute(key, attributes[key]);
    }
  });
  children.forEach((child) => {
    if (child === null || child === undefined) {
      return;
    } else if (typeof child === "string" || typeof child === "number") {
      const textNode = document.createTextNode(String(child));
      element.appendChild(textNode);
    } else if (child instanceof HTMLElement) {
      element.appendChild(child);
      // Проверка, является ли элемент массивом
    } else if (Array.isArray(child)) {
      child.forEach((item) => {
        if (item === null || item === undefined) {
          return;
        } else if (typeof item === "string" || typeof item === "number") {
          const textNode = document.createTextNode(String(item));
          element.appendChild(textNode);
        } else if (item instanceof HTMLElement) {
          element.appendChild(item);
        }
      });
    }
  });
  if (tag.toLowerCase() === "select" && "value" in attributes) {
    element.value = attributes.value;
  }
  return element;
}

export function render(component, containerId) {
  const container = document.getElementById(containerId);
  if (!container) {
    console.error(`Контейнер с ID "${containerId}" не найден!`);
    return;
  }

  container.innerHTML = "";

  let element;
  if (typeof component === "function") {
    let componentId = componentIds.get(component);
    if (!componentId) {
      componentId = `component_${Date.now()}_${Math.random()}`;
      componentIds.set(component, componentId);
    }
    setCurrentComponentId(componentId);
    element = component();
    clearCurrentComponentId();
  } else if (component instanceof HTMLElement) {
    element = component;
  } else {
    console.error("Компонент должен быть функцией или HTML элементом");
    return;
  }
  container.appendChild(element);
}
