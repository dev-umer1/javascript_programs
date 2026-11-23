function first() {
  console.log("First");
}

function second() {
  console.log("Second");
}

function third() {
  console.log("Third");
}

first();
second();
third();

console.log("One");

function wait() {
  let start = Date.now();

  while (Date.now() - start < 3000) {
    // 3 seconds tak wait
  }

  console.log("Two");
}

wait();

console.log("Three");