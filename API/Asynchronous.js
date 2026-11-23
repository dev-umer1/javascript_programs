console.log("One");

function greet() {
  setTimeout(() => {
    console.log("Two");
  }, 3000);
}

greet();

console.log("Three");