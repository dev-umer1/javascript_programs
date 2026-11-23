// function myPromise() {
//   return new Promise((resolve, reject) => {
//     resolve("Hello World!");
//   });
// }

// myPromise().then((result) => {
//   console.log(result);
// });

// function myPromise() {
//   return new Promise((resolve, reject) => {
//     resolve("Hello world!");
//   });
// }

// myPromise()
//   .then((result) => {
//     console.log(result);
//   })
//   .catch((error) => {
//     console.log(error);
//   });

// function getData() {
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       resolve("Hello!");
//     }, 2000);
//   });
// }

// async function showData() {
//   const result = await getData();
//   console.log(result);
// }

// showData();

function getData() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Hello World!");
    }, 2000);
  });
}

async function showData() {
  console.log("Start");

  const result = await getData();

  console.log(result);

  console.log("End");
}

showData();