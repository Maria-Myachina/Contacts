export function createElement(tag, attributes = {}, ...children) {
  const element = document.createElement(tag);
  Object.keys(attributes).forEach((key) => {
    if (key === "className") {
      element.className = attributes[key];
    } else if (key === "style" && typeof attributes[key] === "object") {
      Object.assign(element.style, attributes[key]);
    } else if (key.startsWith("on") && typeof attributes[key] === "function") {
      const eventName = key.substring(2).toLowerCase();
      element.addEventListener(eventName, attributes[key]);
    } else {
      element.setAttribute(key, attributes[key]);
    }
  });
  children.forEach((child) => {
    if (child === null || child === undefined) {
      return;
    } else if (typeof child === "string" || typeof child === "number") {
      const textNode = document.createTextNode(String(child));
      element.appendChild(textNode);
    }
  });
  return element;
}

export function render(component, containerId) {
  const container = document.getElementById(containerId);
  container.innerHTML = "";
  let element = null;
  console.log(component);
  if (typeof component === "function") {
    element = component();
  } else if (component instanceof HTMLElement) {
    element = component;
  } else {
    return;
  }
  console.log(container, element);
  container.appendChild(element);
}
