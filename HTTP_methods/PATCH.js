fetch("https://jsonplaceholder.typicode.com/users/1", {
  method: "PATCH",

  headers: {
    "Content-Type": "application/json"
  },

  body: JSON.stringify({
    name: "Mohammad Umer"
  })
})
  .then((response) => response.json())
  .then((data) => {
    console.log("User Updated:", data);
  })
  .catch((error) => {
    console.log("Error:", error);
  });
