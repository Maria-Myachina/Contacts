import { render } from "./render.js";

// Создаем хранилище состояний в виде коллекции Map, где ключи - это id состояний, значения - текущие значения состояний
const states = new Map();
// текущий id компонента, который обрабатывается в данный момент
let currentComponentId = null;
// id текущего состояния компонента
let currentStateIndex = 0;
// создаем массив, в котором хранятся компоненты для перерисовки при обновлении состояния
let renderQueue = [];
//Создаем хранилище для id компонентов. Ключи в WeakMap должны быть объектами, а не примитивными значениями
export const componentIds = new WeakMap();

// После завершения рендеринга сброс текущего компонента и индекса состояния
export function clearCurrentComponentId() {
  currentComponentId = null;
  currentStateIndex = 0;
}

export function setCurrentComponentId(id) {
  // Получаем id компонента перед рендерингом
  currentComponentId = id;
  // обнуляем id состояния
  currentStateIndex = 0;
}

export function useState(initValue) {
  // определяем id компонента, если его нет, то создаем уникальный id
  const componentId =
    currentComponentId || `component_${Date.now()}_${Math.random()}`;
  // создаем уникальный ключ для состояния (id компонента и индекс состояния)
  const stateKey = `${componentId}_${currentStateIndex}`;
  // счетчик индекса состояния для следующего вызова useState
  currentStateIndex++;
  // если у состояния нет уникального ключа
  if (!states.has(stateKey)) {
    // назначаем уникальный ключ состояния
    states.set(stateKey, initValue);
  }
  // получаем уникальный ключ текущего состояния
  const state = states.get(stateKey);
  // создаем функцию для обновления состояния
  const setState = (newValue) => {
    // Обрабатываем новое значение (если передана функция, то вызывать ее с текущим состоянием, иначе использовать значение напрямую)
    let updatedValue =
      typeof newValue === "function" ? newValue(state) : newValue;
    // обновляем значение в хранилище
    states.set(stateKey, updatedValue);
    // перерисовываем все компоненты в очереди
    if (renderQueue.length > 0) {
      renderQueue.forEach(({ component, containerId }) => {
        // вызываем функцию render для каждого компонента при обновлении состояния
        render(component, containerId);
      });
    }
  };
  // возвращаем кортеж [текущее состояние, функция обновления]
  return [state, setState];
}

// функция регистрации компонента, принимающая компонент и ID контейнера
export function registerComponent(component, containerId) {
  // Проверка, зарегистрирован ли компонент ранее
  if (!componentIds.has(component)) {
    // создаем уникальный ID для нового компонента
    const componentId = `component_${Date.now()}_${Math.random()}`;
    componentIds.set(component, componentId);
    // добавляем компонент в очередь на рендеринг
    renderQueue.push({ component, containerId });
  }
  // вызываем функцию render для отрисовки компонента
  render(component, containerId);
}
