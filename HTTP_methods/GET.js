fetch("https://jsonplaceholder.typicode.com/users", {
  method: "GET"
})
  .then((response) => response.json())
  .then((data) => {
    console.log("User fetched:", data);
  })
  .catch((error) => {
    console.log("Error:", error);
  });