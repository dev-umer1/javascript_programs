fetch("https://jsonplaceholder.typicode.com/users/1", {
  method: "PUT",

  headers: {
    "Content-Type": "application/json"
  },

  body: JSON.stringify({
    name: "Umer",
    email: "new@example.com"
  })
})
  .then((response) => response.json())
  .then((data) => {
    console.log("User Updated:", data);
  })
  .catch((error) => {
    console.log("Error:", error);
  });
