console.log("First");

setTimeout(() => {
  console.log("Second");
}, 2000);

console.log("Third");

// const myPromise = new Promise((resolve, reject) => {
//   resolve("Data received!");
// });

// myPromise.then((result) => {
//   console.log(result);
// });

// fetch("https://jsonplaceholder.typicode.com/users")
//   .then((response) => response.json())
//   .then((users) => {
//     console.log(users);
//   })
//   .catch((error) => {
//     console.log("Error:", error);
//   });