import { useState } from "../framework/state.js";
import { getContacts } from "../api/contacts.js";
import { createElement } from "../framework/render.js";
import { ContactCard } from "./ContactCard.js";

export function ContactsList() {
  const [contacts, setContacts] = useState([]);
  const [isInit, setIsInit] = useState(false);
  const loadContacts = async () => {
    try {
      const data = await getContacts();
      console.log(data);
      setContacts(data);
    } catch (error) {
      console.error("Error: ", error);
    }
  };

  
  if (!isInit) {
    loadContacts();
    setIsInit(true);
  }
  return createElement(
    "div",
    {},
    contacts.map((item) => ContactCard({contact:item})),
  );
}
