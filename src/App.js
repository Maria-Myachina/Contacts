import { ContactForm } from "./components/ContactForm";
import { createElement } from "./framework/render";
import { ContactsList } from "./components/ContactsList";

export function App() {
  return createElement("div", {}, ContactForm(), ContactsList());
}