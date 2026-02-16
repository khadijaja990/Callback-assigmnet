//Hello Callback 
function helloCallback(cb: (message: string) => void) {
  cb("Hello from callback!");
}

helloCallback((msg) => {
  console.log(msg);
});

//Task2 
function sayHelloLater(cb: (message: string) => void) {
  setTimeout(() => {
    cb("Hi, I am late!");
  }, 2000);
}
sayHelloLater((msg) => {
  console.log(msg);
});

//Task 3 
function addWithCallback(a: number, b: number, cb: (result: number) => void) {
  cb(a + b);
}
addWithCallback(10, 5, (result) => {
  console.log(result);
});


// Task 4
function toUpperWithCallback(text: string, cb: (upperText: string) => void) {
  cb(text.toUpperCase());
}

toUpperWithCallback("hello", (upper) => {
  console.log(upper);
});


//task 5
function orderPizza(cb: (message: string) => void) {
  setTimeout(() => {
    cb("Your pizza is ready!");
  }, 3000);
}

// test
orderPizza((msg) => {
  console.log(msg);
});

//Task 6 
//Multiple Messages
function multipleMessages(cb: (msg: string) => void) {
  cb("Message 1");
  cb("Message 2");
  cb("Message 3");
}

multipleMessages((msg) => console.log(msg));


// Task 7
function downloadSimulation(url: string, cb: (msg: string) => void) {
  setTimeout(() => {
    cb(`Downloaded data from ${url}`);
  }, 2000);
}

downloadSimulation("https://example.com/file", (msg) => console.log(msg));


// Task 8
function successOrError(
  onSuccess: (msg: string) => void,
  onError: (msg: string) => void
) {
  if (Math.random() > 0.5) {
    onSuccess("Success!");
  } else {
    onError("Error happened!");
  }
}

successOrError(
  (msg) => console.log(msg),
  (msg) => console.log(msg)
);


//Task 10
function calc(
  a: number,
  b: number,
  operation: "add" | "sub" | "mul" | "div",
  cb: (result: number) => void
) {
  let result = 0;

  if (operation === "add") result = a + b;
  if (operation === "sub") result = a - b;
  if (operation === "mul") result = a * b;
  if (operation === "div") result = a / b;

  cb(result);
}

// test
calc(10, 2, "add", (r) => console.log("add:", r));
calc(10, 2, "sub", (r) => console.log("sub:", r));
calc(10, 2, "mul", (r) => console.log("mul:", r));
calc(10, 2, "div", (r) => console.log("div:", r));


// 10) Chained Callbacks
function step1(next: () => void) {
  setTimeout(() => {
    console.log("Step 1 done");
    next();
  }, 1000);
}

function step2(next: () => void) {
  setTimeout(() => {
    console.log("Step 2 done");
    next();
  }, 1000);
}

function step3() {
  setTimeout(() => {
    console.log("Step 3 done");
  }, 1000);
}

// test
step1(() => {
  step2(() => {
    step3();
  });
});