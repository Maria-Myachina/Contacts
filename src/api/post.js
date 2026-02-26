export function getPosts() {
  fetch("http://localhost:3000/posts")
    .then((result) => {
      return result.json();
    })
    .then((result) => {
      console.log(result);
    });
}

export function getPost(id) {
  fetch(`http://localhost:3000/posts/${id}`)
    .then((result) => {
      return result.json();
    })
    .then((result) => {
      console.log(result);
    });
}

export function createPost(data) {
  console.log("data", data);
  fetch("http://localhost:3000/posts/", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  })
    .then((result) => {
      return result.json();
    })
    .then((result) => {
      console.log(result);
    });
}

export function deletePost(id) {
  fetch(`http://localhost:3000/posts/${id}`, { method: "DELETE" })
    .then((result) => {
      return result.json();
    })
    .then((result) => {
      console.log(result);
    });
}

export function updatePost(id, data) {
  fetch(`http://localhost:3000/posts/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  })
    .then((result) => {
      return result.json();
    })
    .then((result) => {
      console.log(result);
    });
}
