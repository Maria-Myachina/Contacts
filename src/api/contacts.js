export async function createContact(data) {
  await fetch("http://localhost:3000/contacts", {
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
    method: "POST",
  });
}
