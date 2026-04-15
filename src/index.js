import "bootstrap/dist/css/bootstrap.min.css";
import {App} from "./App.js";
import { registerComponent } from "./framework/state";



function init() {
  registerComponent(App, "app");
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
