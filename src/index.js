import 'bootstrap/dist/css/bootstrap.min.css';
import { ContactForm } from "./components/ContactForm";
import { createElement } from "./framework/render";
import { registerComponent } from "./framework/state";

function App() {
  return createElement("div", {}, ContactForm());
}

function init() {
  registerComponent(App, "app");
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
