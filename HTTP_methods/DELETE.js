fetch("https://jsonplaceholder.typicode.com/users/1", {
  method: "DELETE"
})
  .then((response) => {
    if (!response.ok) {
      throw new Error("Failed to delete user");
    }

    console.log("User Deleted Successfully!");
  })
  .catch((error) => {
    console.log("Error:", error);
  });
