fetch("https://jsonplaceholder.typicode.com/users", {
  method: "POST",

  headers: {
    "Content-Type": "application/json"
  },

  body: JSON.stringify({
    name: "Umer",
    email: "umer@example.com"
  })
})
  .then((response) => response.json())
  .then((data) => {
    console.log("User Created:", data);
  })
  .catch((error) => {
    console.log("Error:", error);
  }); 
