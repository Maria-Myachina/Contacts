export async function createContact(data) {
  await fetch("http://localhost:3000/contacts", {
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
    method: "POST",
  });
}

export async function deleteContact(id) {
  const result = await fetch(`http://localhost:3000/contacts/${id}`, {
    method: "DELETE",
  });
  console.log(result);
  return await result.json();
}

export async function getContact(id) {
  await fetch(`http://localhost:3000/contacts/${id}`)
    .then((result) => {
      return result.json();
    })
    .then((result) => {
      console.log(result);
    });
}

export async function getContacts() {
  try {
    const result = await fetch("http://localhost:3000/contacts");
    return await result.json();
  } catch (error) {
    console.error("Error: ", error);
  }
}
