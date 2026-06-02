import type { Topic } from "./types";

export const jsPart2Topics: Topic[] = [
  {
    id: "classes",
    title: "ES6 Classes",
    estimatedMinutes: 25,
    explanation: `JavaScript classes, introduced in ES6, provide a much cleaner and more intuitive syntax for creating objects and dealing with inheritance than the traditional prototype-based approach. While classes in JavaScript are primarily "syntactic sugar" over prototypes, they introduce a structured way to define blueprints for objects.

A class is defined using the \`class\` keyword followed by the class name. Inside, the \`constructor\` method is a special function that runs when a new instance is created using the \`new\` keyword. It is typically used to initialize instance properties. 

Classes also support methods, which are functions defined directly within the class body. Unlike constructor functions, class methods are automatically added to the class's prototype, making them memory-efficient. ES2022 introduced private fields, denoted by the \`#\` prefix. These fields cannot be accessed from outside the class, providing true encapsulation.

Static methods and properties, defined with the \`static\` keyword, belong to the class itself rather than instances. Inheritance is achieved using the \`extends\` keyword, allowing a child class to inherit from a parent. Within the child class constructor, \`super()\` must be called before accessing \`this\` to initialize the parent class.

Overall, classes bring JavaScript closer to other object-oriented languages while maintaining its unique prototype-based nature. They are essential for modern framework development and large-scale application architecture.`,
    realWorldExample: `Imagine a building management system. You might have a base class called 'Building' that handles basic properties like 'address' and 'totalFloors'. Then, you can create specific subclasses like 'OfficeBuilding' or 'ResidentialBuilding'. The 'OfficeBuilding' might have extra properties like 'numberOfCompanies', while 'ResidentialBuilding' has 'numberOfApartments'. Using classes allows you to share common logic (like a method to calculate property tax) while specializing behavior for different building types.`,
    keyPoints: [
      "Classes are blueprints for creating objects with shared behavior.",
      "The 'constructor' method initializes new instances.",
      "Methods defined in a class are added to the prototype.",
      "Private fields use the '#' prefix for encapsulation.",
      "Static methods are called on the class, not instances.",
      "The 'extends' keyword enables inheritance between classes.",
      "The 'super' function calls the parent class constructor.",
      "Classes use 'strict mode' by default."
    ],
    exercises: [
      {
        title: "Create a Person Class",
        description: "Define a class 'Person' with a constructor that takes 'name' and 'age'. Add a method 'greet' that returns 'Hello, my name is [name]'.",
        hint: "Use 'this.name' and 'this.age' in the constructor.",
        solution: "class Person {\n  constructor(name, age) {\n    this.name = name;\n    this.age = age;\n  }\n  greet() {\n    return `Hello, my name is ${this.name}`;\n  }\n}"
      },
      {
        title: "Private Counter",
        description: "Create a class 'Counter' with a private field '#count' initialized to 0. Add methods 'increment' and 'getCount'.",
        hint: "Prefix the field with # inside the class body.",
        solution: "class Counter {\n  #count = 0;\n  increment() { this.#count++; }\n  getCount() { return this.#count; }\n}"
      }
    ],
    quiz: [
      {
        id: "cl-1",
        question: "Which keyword is used to create a class in JavaScript?",
        options: ["object", "define", "class", "prototype"],
        correctIndex: 2,
        explanation: "The 'class' keyword was introduced in ES6 to define classes.",
        difficulty: "easy"
      },
      {
        id: "cl-2",
        question: "What is the purpose of the 'constructor' method?",
        options: ["To delete an object", "To initialize object properties", "To create a static method", "To inherit from another class"],
        correctIndex: 1,
        explanation: "The constructor is a special method for creating and initializing an object instance of a class.",
        difficulty: "easy"
      },
      {
        id: "cl-3",
        question: "How do you define a private field in a modern JavaScript class?",
        options: ["_field", "private field", "#field", "const field"],
        correctIndex: 2,
        explanation: "Private fields are prefixed with the '#' symbol in ES2022+.",
        difficulty: "easy"
      },
      {
        id: "cl-4",
        question: "What does the 'extends' keyword do?",
        options: ["Adds a method to a class", "Creates a subclass (inheritance)", "Copies an object", "Makes a class static"],
        correctIndex: 1,
        explanation: "The 'extends' keyword is used in class declarations or class expressions to create a class that is a child of another class.",
        difficulty: "medium"
      },
      {
        id: "cl-5",
        question: "What must you call in a child class constructor before using 'this'?",
        options: ["this.init()", "parent()", "super()", "base()"],
        correctIndex: 2,
        explanation: "You must call super() before accessing 'this' in a derived class constructor.",
        difficulty: "medium"
      },
      {
        id: "cl-6",
        question: "What is a static method?",
        options: ["A method that cannot be changed", "A method called on the class itself, not instances", "A method that is private", "A method that runs automatically"],
        correctIndex: 1,
        explanation: "Static methods are called on the class directly and cannot be called through class instances.",
        difficulty: "medium"
      },
      {
        id: "cl-7",
        question: "What will happen if you call a private field from outside the class?",
        options: ["It returns undefined", "It returns null", "A SyntaxError is thrown", "It works normally"],
        correctIndex: 2,
        explanation: "Accessing private fields outside the class body results in a SyntaxError.",
        difficulty: "medium"
      },
      {
        id: "cl-8",
        question: "Are class declarations hoisted?",
        options: ["Yes, just like function declarations", "No, they are not hoisted like functions", "Yes, but they are initialized to null", "Only if they are static"],
        correctIndex: 1,
        explanation: "Class declarations are hoisted but not initialized (similar to let/const), resulting in a ReferenceError if accessed before declaration.",
        difficulty: "hard"
      },
      {
        id: "cl-9",
        question: "What is the value of 'this' inside a static method?",
        options: ["The instance of the class", "The class itself", "undefined", "the global object"],
        correctIndex: 1,
        explanation: "In a static method, 'this' refers to the class (constructor) itself.",
        difficulty: "hard"
      },
      {
        id: "cl-10",
        question: "Can a class have multiple constructors?",
        options: ["Yes", "No, only one", "Only if they have different parameters", "Only in subclasses"],
        correctIndex: 1,
        explanation: "A class can only have one special method with the name 'constructor'.",
        difficulty: "medium"
      },
      {
        id: "cl-11",
        question: "Which of the following is true about getters and setters in classes?",
        options: ["They must be static", "They allow properties to be accessed like methods", "They allow methods to be accessed like properties", "They are not supported in ES6 classes"],
        correctIndex: 2,
        explanation: "Getters and setters allow you to define methods that act like properties.",
        difficulty: "hard"
      },
      {
        id: "cl-12",
        question: "What happens if a subclass does not define a constructor?",
        options: ["It throws an error", "It uses a default constructor that calls super()", "It cannot be instantiated", "It creates an empty object"],
        correctIndex: 1,
        explanation: "If no constructor is provided, a default one is used. For derived classes, it calls super(...args).",
        difficulty: "hard"
      }
    ]
  },
  {
    id: "this-keyword",
    title: "The 'this' Keyword",
    estimatedMinutes: 30,
    explanation: `In JavaScript, the \`this\` keyword is a reference to an object, but which object it refers to depends entirely on how the function is called. This is one of the most powerful yet confusing features of the language. There are four primary rules for determining the value of \`this\`: Implicit Binding, Explicit Binding, New Binding, and the Global/Default Binding.

Implicit binding occurs when a function is called as a method of an object (e.g., \`obj.method()\`). In this case, \`this\` refers to the object before the dot. Explicit binding happens when we use \`call()\`, \`apply()\`, or \`bind()\` to manually specify what \`this\` should be. \`call\` and \`apply\` execute the function immediately, while \`bind\` returns a new function with the context locked.

The \`new\` keyword (New Binding) creates a new object and sets \`this\` to that object inside the constructor function. Finally, if none of these apply, \`this\` defaults to the global object (window in browsers) or \`undefined\` in strict mode.

Arrow functions are a special case: they do not have their own \`this\`. Instead, they inherit \`this\` from the surrounding lexical scope (the place where they were defined). This makes them incredibly useful for callbacks where you want to maintain the context of a class instance or parent function. Understanding these rules is crucial for debugging complex object-oriented patterns and ensuring your callbacks behave as expected.`,
    realWorldExample: `Imagine you're building a 'Smart Remote' object. It has a method 'pressButton'. If you call 'remote.pressButton()', 'this' correctly refers to your remote. But if you pass 'pressButton' as a callback to a timer (\`setTimeout(remote.pressButton, 1000)\`), the 'remote' context is lost, and 'this' might become the global window object. To fix this, you'd use \`bind\` to 'tether' the remote to the function: \`setTimeout(remote.pressButton.bind(remote), 1000)\`.`,
    keyPoints: [
      "'this' is determined at runtime based on the call site.",
      "Implicit binding: the object before the dot (obj.fn()).",
      "Explicit binding: using .call(), .apply(), or .bind().",
      "New binding: using the 'new' keyword with a constructor.",
      "Arrow functions use lexical 'this' (inherit from outer scope).",
      "In strict mode, default 'this' is undefined.",
      "Default binding: 'this' refers to the global object.",
      "Arrow functions cannot be used as constructors with 'new'."
    ],
    exercises: [
      {
        title: "Fix the Context",
        description: "Given an object 'user' with a method 'sayHi', ensure that when 'sayHi' is passed as a callback, it still knows the user's name.",
        hint: "Use .bind(user) when passing the function.",
        solution: "const user = { name: 'Alice', sayHi() { console.log(this.name); } };\nconst greet = user.sayHi.bind(user);\ngreet();"
      },
      {
        title: "Arrow Function Scope",
        description: "Create an object 'timer' with a property 'seconds' and a method 'start' that increments 'seconds' every second using setInterval.",
        hint: "Use an arrow function inside setInterval to preserve 'this'.",
        solution: "const timer = {\n  seconds: 0,\n  start() {\n    setInterval(() => {\n      this.seconds++;\n    }, 1000);\n  }\n};"
      }
    ],
    quiz: [
      {
        id: "th-1",
        question: "What does 'this' refer to in a standard function called like: 'obj.myFunc()'?",
        code: "const obj = {\n  name: 'App',\n  myFunc() {\n    return this.name;\n  }\n};\nconsole.log(obj.myFunc());",
        options: ["window", "undefined", "obj", "myFunc"],
        correctIndex: 2,
        explanation: "Implicit binding: 'this' refers to the object 'obj' because it precedes the dot.",
        difficulty: "easy"
      },
      {
        id: "th-2",
        question: "What is the value of 'this' in an arrow function?",
        options: ["The global object", "The object that called it", "It is inherited from the parent lexical scope", "undefined"],
        correctIndex: 2,
        explanation: "Arrow functions do not have their own 'this'; they inherit it from the scope where they were defined.",
        difficulty: "easy"
      },
      {
        id: "th-3",
        question: "Which method creates a new function with a pre-set 'this' context?",
        options: ["call()", "apply()", "bind()", "new"],
        correctIndex: 2,
        explanation: "bind() returns a new function with the specified 'this' context.",
        difficulty: "easy"
      },
      {
        id: "th-4",
        question: "What will the following code output?",
        code: "function show() {\n  console.log(this);\n}\nconst person = { name: 'Bob' };\nshow.call(person);",
        options: ["window", "person object", "undefined", "show function"],
        correctIndex: 1,
        explanation: "call() explicitly sets 'this' to the first argument provided.",
        difficulty: "medium"
      },
      {
        id: "th-5",
        question: "What is the result of the following code in strict mode?",
        code: "'use strict';\nfunction test() {\n  return this;\n}\nconsole.log(test());",
        options: ["window", "global", "undefined", "Error"],
        correctIndex: 2,
        explanation: "In strict mode, the default binding for 'this' is undefined.",
        difficulty: "medium"
      },
      {
        id: "th-6",
        question: "What happens when you use 'new' with a function?",
        code: "function User(name) {\n  this.name = name;\n}\nconst u = new User('Dev');",
        options: ["this refers to User", "this refers to window", "this refers to a new empty object", "this is undefined"],
        correctIndex: 2,
        explanation: "The 'new' keyword creates a new object and sets 'this' to that object within the function.",
        difficulty: "medium"
      },
      {
        id: "th-7",
        question: "Which of these allows passing arguments as an array to a function while setting 'this'?",
        options: ["call()", "apply()", "bind()", "spread"],
        correctIndex: 1,
        explanation: "apply() sets 'this' and takes an array of arguments.",
        difficulty: "medium"
      },
      {
        id: "th-8",
        question: "What will this code log?",
        code: "const group = {\n  title: 'JS',\n  show() {\n    setTimeout(function() {\n      console.log(this.title);\n    }, 100);\n  }\n};\ngroup.show();",
        options: ["JS", "undefined", "Error", "window"],
        correctIndex: 1,
        explanation: "The regular function inside setTimeout loses context and 'this' defaults to window (or undefined), so this.title is undefined.",
        difficulty: "hard"
      },
      {
        id: "th-9",
        question: "How can you fix the previous code using an arrow function?",
        code: "const group = {\n  title: 'JS',\n  show() {\n    setTimeout(() => {\n      console.log(this.title);\n    }, 100);\n  }\n};\ngroup.show();",
        options: ["It still logs undefined", "It logs 'JS'", "It logs 'show'", "It throws an error"],
        correctIndex: 1,
        explanation: "Arrow functions inherit 'this' from the 'show' method, where 'this' is 'group'.",
        difficulty: "hard"
      },
      {
        id: "th-10",
        question: "Can you change the 'this' context of a function that was already created using '.bind()'?",
        options: ["Yes, with .call()", "Yes, with another .bind()", "No, it's permanent", "Only if it's an arrow function"],
        correctIndex: 2,
        explanation: "Once a function is bound using .bind(), its 'this' context cannot be changed by call, apply, or another bind.",
        difficulty: "hard"
      },
      {
        id: "th-11",
        question: "What happens if you use .call(null)?",
        options: ["this becomes null", "this becomes the global object", "It throws an error", "this becomes undefined"],
        correctIndex: 1,
        explanation: "In non-strict mode, if the first argument to call/apply is null or undefined, 'this' defaults to the global object.",
        difficulty: "hard"
      },
      {
        id: "th-12",
        question: "What is the precedence of 'this' binding rules (from highest to lowest)?",
        options: ["Default, Implicit, Explicit, New", "New, Explicit, Implicit, Default", "Explicit, New, Implicit, Default", "Implicit, Explicit, New, Default"],
        correctIndex: 1,
        explanation: "The order of precedence is: New binding > Explicit binding > Implicit binding > Default binding.",
        difficulty: "hard"
      }
    ]
  },
  {
    id: "async-callbacks",
    title: "Asynchronous JS — Callbacks",
    estimatedMinutes: 20,
    explanation: `JavaScript is a single-threaded language, meaning it can only execute one command at a time. To handle time-consuming operations like fetching data or waiting for a timer without freezing the UI, JavaScript uses an asynchronous model. At the heart of this model is the Event Loop.

A callback is simply a function passed as an argument to another function, to be executed after the first function completes. While callbacks are the foundation of async JS, they can lead to complex nested code known as "Callback Hell" or the "Pyramid of Doom." 

In the Node.js ecosystem, a common pattern is the "Error-First Callback," where the first argument of the callback is reserved for an error object (or null if no error occurred), and the second argument contains the data. This ensures that errors are handled at every step of the process.

Understanding callbacks requires understanding the Call Stack and the Task Queue. When an async operation like \`setTimeout\` is called, it's offloaded to the browser/system APIs. Once finished, the callback is placed in the Task Queue and waits for the Call Stack to be empty before it can run. This non-blocking nature is what makes JavaScript highly efficient for I/O-bound tasks.`,
    realWorldExample: `Think of ordering coffee at a shop. You place your order (the call), and instead of standing at the counter blocking everyone else while the barista makes it (synchronous), you give them your name (the callback) and sit down. When the coffee is ready, the barista calls your name, and you come to pick it up. The shop kept running while your 'task' was being processed.`,
    keyPoints: [
      "JavaScript is single-threaded but handles async via the Event Loop.",
      "A callback is a function passed into another function for later execution.",
      "Async operations are non-blocking.",
      "Callback Hell refers to deeply nested, hard-to-read callbacks.",
      "Error-first callbacks (err, data) are a standard pattern in Node.js.",
      "The Event Loop moves tasks from the queue to the stack when it's empty.",
      "Synchronous code always runs before asynchronous callbacks.",
      "Callbacks are the building blocks for Promises and Async/Await."
    ],
    exercises: [
      {
        title: "Simple Timeout",
        description: "Write a function 'delayedLog' that takes a message and logs it after 2 seconds using a callback.",
        hint: "Use setTimeout(callback, 2000).",
        solution: "function delayedLog(msg) {\n  setTimeout(() => console.log(msg), 2000);\n}"
      },
      {
        title: "Error-First Pattern",
        description: "Create a function 'fetchData' that takes a callback. Simulate a success by calling the callback with null and a data string.",
        hint: "callback(null, 'Success Data');",
        solution: "function fetchData(callback) {\n  setTimeout(() => {\n    callback(null, 'Data received');\n  }, 1000);\n}"
      }
    ],
    quiz: [
      {
        id: "ac-1",
        question: "What will be logged first?",
        code: "console.log('A');\nsetTimeout(() => console.log('B'), 0);\nconsole.log('C');",
        options: ["A, B, C", "A, C, B", "B, A, C", "C, A, B"],
        correctIndex: 1,
        explanation: "Synchronous code (A and C) runs fully before any callbacks (B) in the task queue, even with 0ms delay.",
        difficulty: "easy"
      },
      {
        id: "ac-2",
        question: "What is 'Callback Hell'?",
        options: ["A bug in the compiler", "When a function calls itself too many times", "Deeply nested callbacks making code hard to read", "A loop that never ends"],
        correctIndex: 2,
        explanation: "Callback Hell occurs when multiple asynchronous operations are nested within each other.",
        difficulty: "easy"
      },
      {
        id: "ac-3",
        question: "In an 'error-first' callback, what is the first argument?",
        options: ["The data", "The error object", "The status code", "The success boolean"],
        correctIndex: 1,
        explanation: "The standard pattern is function(error, result).",
        difficulty: "easy"
      },
      {
        id: "ac-4",
        question: "Where do callbacks wait before being moved to the Call Stack?",
        options: ["Memory Heap", "Browser Cache", "Task Queue", "Web APIs"],
        correctIndex: 2,
        explanation: "Async callbacks go to the Task Queue (or Callback Queue) after the async work is done.",
        difficulty: "medium"
      },
      {
        id: "ac-5",
        question: "Is JavaScript multi-threaded because it can handle async code?",
        options: ["Yes", "No, it's single-threaded", "Only in browsers", "Only in Node.js"],
        correctIndex: 1,
        explanation: "JavaScript itself is single-threaded; the environment (browser/Node) provides the multi-threading for async operations.",
        difficulty: "medium"
      },
      {
        id: "ac-6",
        question: "What happens to the main thread while an async operation is running?",
        options: ["It pauses", "It keeps executing the next lines of code", "It stops until the operation finishes", "It crashes"],
        correctIndex: 1,
        explanation: "The main thread is non-blocking; it continues execution while async tasks run in the background.",
        difficulty: "medium"
      },
      {
        id: "ac-7",
        question: "What will this output?",
        code: "function greet(name, callback) {\n  console.log('Hi ' + name);\n  callback();\n}\ngreet('Alice', () => console.log('Done'));",
        options: ["Hi Alice, then Done", "Done, then Hi Alice", "Hi Alice", "Error"],
        correctIndex: 0,
        explanation: "This is a synchronous callback. It executes in order.",
        difficulty: "medium"
      },
      {
        id: "ac-8",
        question: "Why are callbacks often replaced by Promises?",
        options: ["They are faster", "They provide better error handling and avoid nesting", "They use less memory", "They are easier for the engine to optimize"],
        correctIndex: 1,
        explanation: "Promises provide a more structured way to handle async operations and flatten nested code.",
        difficulty: "hard"
      },
      {
        id: "ac-9",
        question: "What is the result of calling a callback multiple times?",
        options: ["The program crashes", "It depends on the callback logic", "Only the first call counts", "JavaScript ignores subsequent calls"],
        correctIndex: 1,
        explanation: "Unlike Promises (which resolve once), a callback can be called multiple times unless the caller logic prevents it.",
        difficulty: "hard"
      },
      {
        id: "ac-10",
        question: "Which component is responsible for moving tasks from the queue to the stack?",
        options: ["Garbage Collector", "JIT Compiler", "Event Loop", "V8 Engine"],
        correctIndex: 2,
        explanation: "The Event Loop constantly checks if the stack is empty to move the next task from the queue.",
        difficulty: "hard"
      }
    ]
  },
  {
    id: "promises",
    title: "Promises",
    estimatedMinutes: 30,
    explanation: `A Promise in JavaScript represents a value that might be available now, in the future, or never. It is an object that acts as a proxy for an unknown result. Promises solve the "callback hell" problem by allowing you to chain asynchronous operations linearly using \`.then()\`.

A Promise can be in one of three states:
1. **Pending**: Initial state, neither fulfilled nor rejected.
2. **Fulfilled**: Meaning the operation completed successfully (resolves).
3. **Rejected**: Meaning the operation failed (rejects).

Once a Promise is settled (fulfilled or rejected), it cannot change its state. This makes them predictable. You consume a Promise using \`.then()\` for success and \`.catch()\` for errors. The \`.finally()\` method runs regardless of the outcome, useful for cleanup tasks like hiding a loading spinner.

Modern JavaScript also provides static methods for handling multiple promises:
- \`Promise.all()\`: Waits for all to succeed or any one to fail.
- \`Promise.allSettled()\`: Waits for all to finish, regardless of success or failure.
- \`Promise.race()\`: Returns the result of the first promise to settle.
- \`Promise.any()\`: Returns the first one that successfully fulfills.

Chaining is one of the most powerful features—returning a value from a \`.then()\` block automatically wraps it in a new Promise, allowing for sequential async steps.`,
    realWorldExample: `A Promise is like a pager you get at a restaurant. You are in a 'pending' state while waiting. If the food is ready, the pager buzzes (fulfilled), and you get your meal. If they run out of ingredients, they come tell you (rejected). Either way, you eventually return the pager (finally).`,
    keyPoints: [
      "A Promise represents the eventual result of an async operation.",
      "States: pending, fulfilled, rejected.",
      "Use .then() for fulfillment and .catch() for rejection.",
      ".finally() runs no matter what happened.",
      "Promise.all() is 'all or nothing'.",
      "Promises can be chained to avoid nested callbacks.",
      "A settled promise stays settled; it won't trigger twice.",
      "Promise.resolve() and Promise.reject() create settled promises immediately."
    ],
    exercises: [
      {
        title: "Create a Basic Promise",
        description: "Create a promise that resolves with the string 'Success!' after 1 second.",
        hint: "Use new Promise((resolve) => setTimeout(() => resolve('Success!'), 1000)).",
        solution: "const p = new Promise((resolve) => {\n  setTimeout(() => resolve('Success!'), 1000);\n});"
      },
      {
        title: "Promise Chaining",
        description: "Chain two promises: the first resolves with 5, the second multiplies the result by 2.",
        hint: "Return result * 2 inside the first .then().",
        solution: "Promise.resolve(5)\n  .then(val => val * 2)\n  .then(result => console.log(result));"
      }
    ],
    quiz: [
      {
        id: "pr-1",
        question: "What are the three states of a Promise?",
        options: ["Waiting, Working, Finished", "Pending, Fulfilled, Rejected", "Start, Process, End", "Open, Resolved, Closed"],
        correctIndex: 1,
        explanation: "Promises are always in one of these three states.",
        difficulty: "easy"
      },
      {
        id: "pr-2",
        question: "Which method is used to catch errors in a Promise chain?",
        options: [".then()", ".error()", ".catch()", ".fail()"],
        correctIndex: 2,
        explanation: ".catch() is the standard method for handling rejections.",
        difficulty: "easy"
      },
      {
        id: "pr-3",
        question: "What does Promise.all() do if one promise fails?",
        options: ["Wait for others", "Ignore the error", "Immediately reject the whole thing", "Return the successful ones"],
        correctIndex: 2,
        explanation: "Promise.all() is fail-fast; if any input promise rejects, the returned promise immediately rejects.",
        difficulty: "medium"
      },
      {
        id: "pr-4",
        question: "What will this code output?",
        code: "const p = Promise.resolve('Hello');\np.then(res => res + ' World').then(res => console.log(res));",
        options: ["Hello", "World", "Hello World", "undefined"],
        correctIndex: 2,
        explanation: "The value returned from a .then() is passed to the next .then() in the chain.",
        difficulty: "medium"
      },
      {
        id: "pr-5",
        question: "What is the difference between Promise.all() and Promise.allSettled()?",
        options: ["allSettled waits for all outcomes, all fails fast", "allSettled is faster", "all is for strings, allSettled for objects", "No difference"],
        correctIndex: 0,
        explanation: "allSettled() waits until every promise is either fulfilled or rejected, whereas all() rejects as soon as one fails.",
        difficulty: "medium"
      },
      {
        id: "pr-6",
        question: "Can a Promise change its state after being fulfilled?",
        options: ["Yes, to rejected", "No, it is immutable once settled", "Only if it was resolved with null", "Yes, if you call resolve again"],
        correctIndex: 1,
        explanation: "Once a promise settles, its state and value/reason are fixed.",
        difficulty: "easy"
      },
      {
        id: "pr-7",
        question: "What will happen here?",
        code: "new Promise((res, rej) => {\n  rej('Error!');\n}).then(data => console.log(data));",
        options: ["Logs 'Error!'", "Logs undefined", "Uncaught error (rejection)", "Logs null"],
        correctIndex: 2,
        explanation: "If a promise rejects and there is no .catch() or second argument to .then(), it results in an uncaught promise rejection.",
        difficulty: "medium"
      },
      {
        id: "pr-8",
        question: "What is the purpose of .finally()?",
        options: ["To replace .catch()", "To run code after settlement regardless of success/fail", "To return a final value", "To stop the promise chain"],
        correctIndex: 1,
        explanation: ".finally() is useful for cleaning up resources, like closing a database connection.",
        difficulty: "medium"
      },
      {
        id: "pr-9",
        question: "What does Promise.race() return?",
        options: ["An array of results", "The first promise to fulfill", "The first promise to settle (either fulfill or reject)", "The last promise to finish"],
        correctIndex: 2,
        explanation: "Promise.race() returns the result of the first promise that settles, whether it succeeded or failed.",
        difficulty: "hard"
      },
      {
        id: "pr-10",
        question: "What is the 'Promise Constructor' argument?",
        options: ["An object", "An executor function with resolve/reject parameters", "A string", "A boolean"],
        correctIndex: 1,
        explanation: "The constructor takes an executor function: (resolve, reject) => { ... }.",
        difficulty: "medium"
      },
      {
        id: "pr-11",
        question: "What happens if you return a Promise inside a .then()?",
        options: ["Nested promises occur", "The chain waits for that promise to resolve", "The chain breaks", "It is ignored"],
        correctIndex: 1,
        explanation: "If you return a promise from .then(), the next .then() in the chain will wait for it to settle.",
        difficulty: "hard"
      },
      {
        id: "pr-12",
        question: "Which microtask priority do Promises have?",
        options: ["High - they run before the next event loop tick", "Low - they run after setImmediate", "Same as setTimeout", "Variable"],
        correctIndex: 0,
        explanation: "Promise callbacks are microtasks and are processed at the end of the current task before the event loop continues.",
        difficulty: "hard"
      }
    ]
  },
  {
    id: "async-await",
    title: "Async/Await",
    estimatedMinutes: 25,
    explanation: `Introduced in ES2017, \`async/await\` is a syntactic sugar built on top of Promises. It allows you to write asynchronous code that looks and behaves like synchronous code, making it significantly easier to read and maintain.

When you mark a function with the \`async\` keyword, it automatically returns a Promise. Even if you return a non-promise value, JavaScript wraps it in a resolved Promise. The \`await\` keyword can only be used inside an \`async\` function. It pauses the execution of the function until the awaited Promise settles.

One of the biggest advantages of \`async/await\` is error handling. Instead of \`.catch()\` blocks, you can use standard \`try/catch\` blocks, which are much more familiar to developers coming from other languages. This also allows for more granular error control.

Performance-wise, it's important to be careful with \`await\`. If you await multiple independent requests one by one, you might accidentally create a sequential "waterfall" that slows down your app. In such cases, using \`Promise.all()\` with \`await\` allows you to run tasks in parallel. \`async/await\` has become the industry standard for handling asynchronous logic in modern JavaScript applications.`,
    realWorldExample: `Imagine you're making a sandwich. Using callbacks is like telling someone: 'When the bread is toasted, call me, then I'll tell you to put the ham on.' Async/await is like reading a recipe: 'Wait for toast. Then add ham. Then add cheese.' It's the same process, but the recipe format is much easier for a human to follow.`,
    keyPoints: [
      "The 'async' keyword makes a function return a Promise.",
      "The 'await' keyword pauses function execution until a Promise settles.",
      "'await' can only be used inside 'async' functions (or top-level in modules).",
      "Use try/catch for cleaner error handling.",
      "Async/await makes code look synchronous and linear.",
      "Be careful not to block independent tasks; use Promise.all where possible.",
      "An async function always returns a promise, even if it returns a literal.",
      "It is built on top of the Promise API."
    ],
    exercises: [
      {
        title: "Convert to Async",
        description: "Rewrite a function that returns 'Promise.resolve(true)' using the 'async' keyword.",
        hint: "async function getData() { return true; }",
        solution: "async function getData() {\n  return true;\n}"
      },
      {
        title: "Fetch with Await",
        description: "Write an async function 'logData' that awaits a promise returning 'Data' and logs it.",
        hint: "const data = await promise; console.log(data);",
        solution: "async function logData(p) {\n  const data = await p;\n  console.log(data);\n}"
      }
    ],
    quiz: [
      {
        id: "aa-1",
        question: "What does an 'async' function always return?",
        options: ["A string", "A boolean", "A Promise", "undefined"],
        correctIndex: 2,
        explanation: "Even if you return a simple value, an async function wraps it in a Promise.",
        difficulty: "easy"
      },
      {
        id: "aa-2",
        question: "Where can you use the 'await' keyword?",
        options: ["Anywhere", "Only in async functions", "Only in loops", "Only in the global scope"],
        correctIndex: 1,
        explanation: "Traditionally, await is restricted to async functions, though modern environments support top-level await in modules.",
        difficulty: "easy"
      },
      {
        id: "aa-3",
        question: "How do you handle errors in async/await?",
        options: [".catch()", "try...catch blocks", "if/else", "Error callbacks"],
        correctIndex: 1,
        explanation: "Try/catch is the standard and preferred way to handle errors in async functions.",
        difficulty: "easy"
      },
      {
        id: "aa-4",
        question: "What will happen here?",
        code: "async function test() {\n  return 1;\n}\nconsole.log(test());",
        options: ["1", "Promise { 1 }", "undefined", "Error"],
        correctIndex: 1,
        explanation: "The function returns a promise that resolves to 1.",
        difficulty: "medium"
      },
      {
        id: "aa-5",
        question: "Does 'await' block the main thread?",
        options: ["Yes", "No, it only pauses the async function's execution", "Only in Node.js", "Only if the promise takes too long"],
        correctIndex: 1,
        explanation: "Await only pauses the current async function; the rest of the application remains responsive.",
        difficulty: "medium"
      },
      {
        id: "aa-6",
        question: "What is the correct way to run two independent promises in parallel using await?",
        options: ["await p1; await p2;", "await Promise.all([p1, p2]);", "parallel(p1, p2);", "Promise.run(p1, p2);"],
        correctIndex: 1,
        explanation: "Promise.all allows both promises to start at the same time and waits for both to finish.",
        difficulty: "medium"
      },
      {
        id: "aa-7",
        question: "What happens if you await a value that is NOT a promise?",
        options: ["It throws an error", "It ignores it", "It wraps it in a resolved promise and continues", "It waits forever"],
        correctIndex: 2,
        explanation: "Await will convert non-promise values to a resolved Promise and return the value immediately.",
        difficulty: "medium"
      },
      {
        id: "aa-8",
        question: "What will this log?",
        code: "async function run() {\n  console.log('Start');\n  await Promise.resolve();\n  console.log('End');\n}\nrun();\nconsole.log('Outside');",
        options: ["Start, End, Outside", "Start, Outside, End", "Outside, Start, End", "End, Start, Outside"],
        correctIndex: 1,
        explanation: "When 'await' is hit, the rest of the 'run' function is scheduled as a microtask, letting 'Outside' log first.",
        difficulty: "hard"
      },
      {
        id: "aa-9",
        question: "Which of these is a benefit of async/await over raw Promises?",
        options: ["Better stack traces for debugging", "Faster execution", "Less memory usage", "It's newer"],
        correctIndex: 0,
        explanation: "Since async/await is more linear, engines can often provide clearer stack traces than deeply chained promises.",
        difficulty: "hard"
      },
      {
        id: "aa-10",
        question: "Can you use 'await' inside a .forEach loop?",
        options: ["Yes, it works as expected", "No, it will not wait for each iteration", "Only if the loop is async", "It throws a syntax error"],
        correctIndex: 1,
        explanation: "forEach is not promise-aware. It will trigger all async calls without waiting for them to finish. Use for...of instead.",
        difficulty: "hard"
      },
      {
        id: "aa-11",
        question: "What is 'top-level await'?",
        options: ["Await used outside any function", "Await used at the top of a file in an ES module", "Await used in a class constructor", "A faster version of await"],
        correctIndex: 1,
        explanation: "Top-level await allows using await at the top level of a module, without wrapping it in an async function.",
        difficulty: "hard"
      },
      {
        id: "aa-12",
        question: "What happens if a promise awaited in a try block fails and there is no catch?",
        options: ["The code continues", "It returns null", "It results in an unhandled promise rejection", "The app crashes immediately"],
        correctIndex: 2,
        explanation: "An awaited rejection behaves like a thrown error; if not caught, it becomes an unhandled rejection.",
        difficulty: "medium"
      }
    ]
  },
  {
    id: "destructuring-spread",
    title: "Destructuring & Spread/Rest",
    estimatedMinutes: 20,
    explanation: `Destructuring and the Spread/Rest operator (...) are two of the most popular features introduced in ES6 for working with arrays and objects. 

Destructuring allows you to "unpack" values from arrays or properties from objects into distinct variables. For objects, it uses curly braces \`{ name, age } = user\`, and for arrays, it uses square brackets \`[first, second] = list\`. You can also set default values, rename variables during destructuring, and even handle nested structures.

The ellipsis operator \`...\` serves two distinct purposes depending on where it's used:
1. **Spread Operator**: Used in expression contexts (like function calls or array literals) to "spread" an iterable into individual elements. For example, \`[...arr1, ...arr2]\` merges two arrays.
2. **Rest Parameter**: Used in function parameters or destructuring to "gather" the remaining elements into a single variable. For example, \`function sum(...nums)\` collects all arguments into an array named \`nums\`.

These features promote cleaner, more declarative code and are fundamental to modern patterns like state management in React, where immutable updates using spread are common.`,
    realWorldExample: `Imagine you're unpacking a delivery box. Destructuring is like reaching in and grabbing specifically the 'phone' and the 'charger' while ignoring the 'packing peanuts'. Spread is like taking all the items from one box and pouring them into another box to combine them.`,
    keyPoints: [
      "Destructuring extracts values into variables from objects/arrays.",
      "Object destructuring uses keys; array destructuring uses position.",
      "Default values can be provided: { x = 10 } = obj.",
      "Spread (...) expands an array or object into its elements.",
      "Rest (...) gathers remaining elements into an array.",
      "Rest must always be the last parameter in a list.",
      "Spread creates a shallow copy of objects and arrays.",
      "Nested destructuring allows reaching deep into data structures."
    ],
    exercises: [
      {
        title: "Object Destructuring",
        description: "Given 'const user = { id: 1, name: 'John' }', extract 'name' into a variable called 'userName'.",
        hint: "const { name: userName } = user;",
        solution: "const { name: userName } = user;"
      },
      {
        title: "Array Spread",
        description: "Merge two arrays 'a' and 'b' into a new array 'c' using the spread operator.",
        hint: "const c = [...a, ...b];",
        solution: "const c = [...a, ...b];"
      }
    ],
    quiz: [
      {
        id: "ds-1",
        question: "What is the result of 'const [a, b] = [1, 2, 3]'?",
        options: ["a=1, b=2", "a=1, b=3", "Error", "a=[1,2], b=3"],
        correctIndex: 0,
        explanation: "Array destructuring assigns values based on their index.",
        difficulty: "easy"
      },
      {
        id: "ds-2",
        question: "How do you rename a variable during object destructuring?",
        options: ["{ old: new }", "{ old as new }", "{ new = old }", "{ old -> new }"],
        correctIndex: 0,
        explanation: "The syntax is { originalKey: newVariableName }.",
        difficulty: "easy"
      },
      {
        id: "ds-3",
        question: "Which operator is used for both spread and rest?",
        options: ["...", "..", ".*", "&&"],
        correctIndex: 0,
        explanation: "The triple dot '...' is used for both.",
        difficulty: "easy"
      },
      {
        id: "ds-4",
        question: "What does the 'rest' parameter do in a function?",
        options: ["Stops the function", "Gathers remaining arguments into an array", "Spreads an array into arguments", "Clears the memory"],
        correctIndex: 1,
        explanation: "Rest parameters collect all 'the rest' of the arguments into an array.",
        difficulty: "medium"
      },
      {
        id: "ds-5",
        question: "What is the value of 'y' in: 'const { x, ...y } = { x: 1, a: 2, b: 3 }'?",
        options: ["1", "[2, 3]", "{ a: 2, b: 3 }", "undefined"],
        correctIndex: 2,
        explanation: "In object destructuring, rest gathers remaining properties into a new object.",
        difficulty: "medium"
      },
      {
        id: "ds-6",
        question: "Is spread (...) a deep or shallow copy?",
        options: ["Deep copy", "Shallow copy", "It depends on the data", "Neither"],
        correctIndex: 1,
        explanation: "Spread only copies one level deep. Nested objects are still referenced.",
        difficulty: "medium"
      },
      {
        id: "ds-7",
        question: "Can you have a rest parameter followed by another parameter?",
        options: ["Yes", "No, it must be the last", "Only in async functions", "Only in classes"],
        correctIndex: 1,
        explanation: "A rest parameter must be the last parameter in a function definition.",
        difficulty: "medium"
      },
      {
        id: "ds-8",
        question: "What happens if you destructure a property that doesn't exist?",
        options: ["It throws an error", "It becomes null", "It becomes undefined", "The code crashes"],
        correctIndex: 2,
        explanation: "Destructuring a missing property results in 'undefined' unless a default value is provided.",
        difficulty: "medium"
      },
      {
        id: "ds-9",
        question: "What is the output of '[...\"JS\"]'?",
        options: ["[\"JS\"]", "[\"J\", \"S\"]", "\"JS\"", "Error"],
        correctIndex: 1,
        explanation: "The spread operator works on any iterable, including strings, spreading them into characters.",
        difficulty: "hard"
      },
      {
        id: "ds-10",
        question: "Which is true about: 'const { a = 10 } = { a: null }'?",
        options: ["a is 10", "a is null", "a is undefined", "Error"],
        correctIndex: 1,
        explanation: "Default values only trigger if the property is strictly 'undefined'. null is a valid value.",
        difficulty: "hard"
      }
    ]
  },
  {
    id: "modules",
    title: "ES Modules",
    estimatedMinutes: 20,
    explanation: `JavaScript modules (ESM) allow you to split your code into multiple files, making it more organized and reusable. Before ES modules became standard, JavaScript relied on third-party systems like CommonJS (used in Node.js) or AMD.

There are two main types of exports:
1. **Named Exports**: You can have multiple named exports per file. They must be imported using their exact names inside curly braces: \`import { name1, name2 } from './file'\`.
2. **Default Exports**: Each file can have only one default export. It can be imported with any name without curly braces: \`import myThing from './file'\`.

Modules are always executed in "strict mode" by default, and they have their own top-level scope, preventing global variable pollution. Another powerful feature is "Dynamic Import" (\`import()\`), which returns a promise and allows for code-splitting—loading modules only when needed, which significantly improves web performance.

While CommonJS uses \`require()\` and \`module.exports\`, ES Modules are the modern standard supported natively by all modern browsers and recent versions of Node.js. Understanding how to structure modules is key to building scalable frontend and backend applications.`,
    realWorldExample: `Imagine a tool shed. Instead of having every tool lying in one giant pile (a single script file), you have specific drawers for 'Carpentry', 'Plumbing', and 'Electrical'. If you're fixing a leak, you only 'import' the Plumbing tools. This makes it easier to find what you need and keeps the shed tidy.`,
    keyPoints: [
      "Modules use 'import' and 'export' to share code between files.",
      "Named exports require curly braces for importing.",
      "A file can have only one 'default' export.",
      "Modules are always in 'strict mode'.",
      "Modules have their own scope (not global).",
      "Dynamic import() allows for lazy loading of code.",
      "ES Modules are static; imports are hoisted to the top.",
      "CommonJS (require) is synchronous, while ESM is designed for async."
    ],
    exercises: [
      {
        title: "Named Export",
        description: "Export a constant named 'PI' with value 3.14.",
        hint: "export const PI = 3.14;",
        solution: "export const PI = 3.14;"
      },
      {
        title: "Default Import",
        description: "Import a default export from './math.js' and name it 'calc'.",
        hint: "import calc from './math.js';",
        solution: "import calc from './math.js';"
      }
    ],
    quiz: [
      {
        id: "mo-1",
        question: "Which keyword is used to share a variable from a module?",
        options: ["send", "share", "export", "public"],
        correctIndex: 2,
        explanation: "The 'export' keyword makes variables/functions available to other modules.",
        difficulty: "easy"
      },
      {
        id: "mo-2",
        question: "How many default exports can a single module have?",
        options: ["Unlimited", "One", "Two", "None"],
        correctIndex: 1,
        explanation: "A module can have exactly one default export.",
        difficulty: "easy"
      },
      {
        id: "mo-3",
        question: "What is the correct way to import a named export 'user'?",
        options: ["import user from 'file'", "import { user } from 'file'", "import * as user from 'file'", "require('user')"],
        correctIndex: 1,
        explanation: "Named exports must be enclosed in curly braces.",
        difficulty: "easy"
      },
      {
        id: "mo-4",
        question: "Are modules executed in strict mode?",
        options: ["Yes, always", "No, never", "Only if 'use strict' is added", "Only in browsers"],
        correctIndex: 0,
        explanation: "ES Modules are implicitly in strict mode.",
        difficulty: "medium"
      },
      {
        id: "mo-5",
        question: "What does 'import * as Utils' do?",
        options: ["Imports only the default export", "Imports all exports as a single object named Utils", "Throws an error", "Imports only functions"],
        correctIndex: 1,
        explanation: "This is called a namespace import, gathering all exports into one object.",
        difficulty: "medium"
      },
      {
        id: "mo-6",
        question: "What is a 'dynamic import'?",
        options: ["An import that happens at the top of the file", "A function call that returns a promise for a module", "An import that only works for CSS", "An import that changes its name"],
        correctIndex: 1,
        explanation: "import() can be called anywhere and returns a promise, allowing for conditional loading.",
        difficulty: "medium"
      },
      {
        id: "mo-7",
        question: "What is the main difference between ESM and CommonJS?",
        options: ["ESM is newer", "ESM is static and supports async, CommonJS is dynamic and sync", "CommonJS is for browsers only", "There is no difference"],
        correctIndex: 1,
        explanation: "ESM imports are resolved statically (at compile time), whereas CommonJS requires are executed at runtime.",
        difficulty: "hard"
      },
      {
        id: "mo-8",
        question: "Can you use 'import' inside a regular function?",
        options: ["Yes, always", "Only 'dynamic import()'", "Only 'static import'", "No"],
        correctIndex: 1,
        explanation: "Static 'import' must be at the top level, but dynamic 'import()' can be used anywhere.",
        difficulty: "medium"
      },
      {
        id: "mo-9",
        question: "What happens to the value of an exported variable if it changes inside the module?",
        options: ["The importer gets the updated value (live binding)", "The importer keeps the old value", "It throws an error", "The import is re-executed"],
        correctIndex: 0,
        explanation: "ES Modules use 'live bindings'—if the value of an exported variable changes, the importer sees the change.",
        difficulty: "hard"
      },
      {
        id: "mo-10",
        question: "How do you rename an import?",
        options: ["import { x to y }", "import { x as y }", "import { x : y }", "import x -> y"],
        correctIndex: 1,
        explanation: "The 'as' keyword is used for aliasing/renaming imports.",
        difficulty: "easy"
      }
    ]
  },
  {
    id: "error-handling",
    title: "Error Handling",
    estimatedMinutes: 20,
    explanation: `Errors are inevitable in programming, but how you handle them determines the stability of your application. JavaScript provides a robust \`try...catch...finally\` mechanism for managing runtime errors. 

When code inside the \`try\` block throws an exception, execution immediately jumps to the \`catch\` block, which receives the error object. This object typically contains a \`message\` (description) and a \`stack\` (where the error occurred). The \`finally\` block is optional and always runs, regardless of whether an error was thrown or caught.

You can also manually generate errors using the \`throw\` keyword. While you can throw anything (strings, numbers), it's best practice to throw an instance of the built-in \`Error\` class or its specialized subclasses like \`TypeError\`, \`ReferenceError\`, or \`SyntaxError\`.

Advanced applications often use "Custom Errors" by extending the base \`Error\` class. This allows you to add extra properties (like HTTP status codes) to your errors, making them easier to handle in complex systems. Remember: caught errors don't crash your app, but unhandled ones might!`,
    realWorldExample: `Error handling is like a safety net for a trapeze artist. The 'try' is the performance. The 'throw' is the artist slipping. The 'catch' is the net catching them so they don't hit the ground (app crash). The 'finally' is the artist bowing to the audience—it happens whether they fell or not.`,
    keyPoints: [
      "try...catch prevents errors from crashing the entire program.",
      "The 'catch' block receives an error object with details.",
      "The 'finally' block always executes for cleanup.",
      "Use 'throw' to manually create an exception.",
      "Standard error types: ReferenceError, TypeError, SyntaxError, etc.",
      "Custom errors can be created by extending the Error class.",
      "Errors can be re-thrown after being caught if they can't be handled.",
      "Asynchronous errors (promises) must be caught with .catch() or try/catch in async functions."
    ],
    exercises: [
      {
        title: "Basic Try-Catch",
        description: "Wrap a piece of code that throws an error in a try-catch block and log 'Caught' when it fails.",
        hint: "try { throw new Error(); } catch(e) { console.log('Caught'); }",
        solution: "try {\n  throw new Error('Oops');\n} catch (error) {\n  console.log('Caught');\n}"
      },
      {
        title: "Custom Error",
        description: "Define a class 'ValidationError' that extends 'Error'.",
        hint: "class ValidationError extends Error { ... }",
        solution: "class ValidationError extends Error {\n  constructor(message) {\n    super(message);\n    this.name = 'ValidationError';\n  }\n}"
      }
    ],
    quiz: [
      {
        id: "er-1",
        question: "Which block contains code that might throw an error?",
        options: ["catch", "try", "finally", "throw"],
        correctIndex: 1,
        explanation: "The 'try' block is where you place code that you want to monitor for errors.",
        difficulty: "easy"
      },
      {
        id: "er-2",
        question: "What is the purpose of the 'finally' block?",
        options: ["To catch errors", "To throw errors", "To execute code regardless of the result", "To stop the program"],
        correctIndex: 2,
        explanation: "The finally block runs after try and catch, no matter what.",
        difficulty: "easy"
      },
      {
        id: "er-3",
        question: "Which keyword is used to generate a manual error?",
        options: ["raise", "error", "throw", "emit"],
        correctIndex: 2,
        explanation: "In JavaScript, we use 'throw' to trigger an exception.",
        difficulty: "easy"
      },
      {
        id: "er-4",
        question: "What will happen if an error is thrown but there is no catch block?",
        options: ["The program ignores it", "The program crashes/stops execution", "The error is automatically fixed", "It returns null"],
        correctIndex: 1,
        explanation: "Unhandled errors stop the execution of the current script.",
        difficulty: "medium"
      },
      {
        id: "er-5",
        question: "Which error type occurs when you try to access a variable that isn't defined?",
        options: ["TypeError", "SyntaxError", "ReferenceError", "RangeError"],
        correctIndex: 2,
        explanation: "ReferenceError occurs when a non-existent variable is referenced.",
        difficulty: "medium"
      },
      {
        id: "er-6",
        question: "What is 'error propagation'?",
        options: ["Fixing an error", "The process of an error moving up the call stack until caught", "Creating multiple errors", "Ignoring errors"],
        correctIndex: 1,
        explanation: "If an error isn't caught in a function, it 'bubbles up' to the function that called it.",
        difficulty: "medium"
      },
      {
        id: "er-7",
        question: "Can you throw a simple string instead of an Error object?",
        options: ["Yes, but it's not recommended", "No", "Only in strict mode", "Only in Node.js"],
        correctIndex: 0,
        explanation: "You can throw anything, but throwing an Error object is best as it provides a stack trace.",
        difficulty: "medium"
      },
      {
        id: "er-8",
        question: "What is the output of this code?",
        code: "try {\n  console.log('A');\n  throw new Error();\n  console.log('B');\n} catch (e) {\n  console.log('C');\n} finally {\n  console.log('D');\n}",
        options: ["A, B, C, D", "A, C, D", "A, B, D", "A, C"],
        correctIndex: 1,
        explanation: "After the throw, 'B' is skipped, 'C' handles the error, and 'D' always runs.",
        difficulty: "hard"
      },
      {
        id: "er-9",
        question: "How do you catch errors in an asynchronous function?",
        options: ["Use try/catch around the 'await' call", "Use .catch() on the function call", "Both are valid", "Neither"],
        correctIndex: 2,
        explanation: "You can use try/catch inside the async function or append .catch() to the promise it returns.",
        difficulty: "medium"
      },
      {
        id: "er-10",
        question: "Which property of the error object contains the list of function calls that led to the error?",
        options: ["name", "message", "stack", "trace"],
        correctIndex: 2,
        explanation: "The 'stack' property provides a trace of the call stack at the time the error was created.",
        difficulty: "hard"
      }
    ]
  },
  {
    id: "hof-functional",
    title: "Higher-Order Functions & Functional Patterns",
    estimatedMinutes: 30,
    explanation: `JavaScript treats functions as "first-class citizens," meaning they can be assigned to variables, passed as arguments, and returned from other functions. A "Higher-Order Function" (HOF) is a function that either takes one or more functions as arguments or returns a function as its result.

HOFs are the backbone of functional programming in JavaScript. Common examples include array methods like \`.map()\`, \`.filter()\`, and \`.reduce()\`. Beyond these, HOFs enable powerful patterns:
- **Currying**: Transforming a function that takes multiple arguments into a series of functions that take one argument each.
- **Composition**: Combining two or more functions to produce a new function.
- **Memoization**: An optimization technique where you cache the results of expensive function calls based on their inputs.
- **Pure Functions**: Functions that always produce the same output for the same input and have no side effects (don't change anything outside themselves).

Functional patterns lead to code that is more predictable, easier to test, and less prone to bugs caused by shared state or side effects. Modern libraries like React and Redux rely heavily on these concepts.`,
    realWorldExample: `Imagine a factory assembly line. A HOF is like a machine that can be 're-programmed' by plugging in different modules. If you plug in the 'sanding' module, it sands the wood. If you plug in the 'painting' module, it paints it. The machine itself (the HOF) handles the movement of the wood, but the specific task (the callback) is passed in.`,
    keyPoints: [
      "Higher-order functions take functions as input or return them as output.",
      "Pure functions have no side effects and are deterministic.",
      "Currying splits a multi-arg function into single-arg ones.",
      "Composition builds complex logic by combining simple functions.",
      "Memoization improves performance by caching results.",
      "Immutability is a key principle: don't change original data.",
      "HOFs like .reduce() can implement almost any array transformation.",
      "Declarative code (what to do) vs Imperative code (how to do it)."
    ],
    exercises: [
      {
        title: "Create a Multiplier HOF",
        description: "Write a function 'createMultiplier' that takes a number 'm' and returns a function that multiplies any input by 'm'.",
        hint: "return (n) => n * m;",
        solution: "function createMultiplier(m) {\n  return function(n) {\n    return n * m;\n  };\n}"
      },
      {
        title: "Simple Composition",
        description: "Given functions 'double' and 'square', create a function that first doubles then squares a number.",
        hint: "const doubleSquare = (x) => square(double(x));",
        solution: "const double = x => x * 2;\nconst square = x => x * x;\nconst doubleSquare = x => square(double(x));"
      }
    ],
    quiz: [
      {
        id: "hf-1",
        question: "What defines a Higher-Order Function?",
        options: ["It runs faster", "It takes or returns a function", "It uses the 'this' keyword", "It is defined inside a class"],
        correctIndex: 1,
        explanation: "HOFs are defined by their ability to operate on other functions.",
        difficulty: "easy"
      },
      {
        id: "hf-2",
        question: "What is a 'pure function'?",
        options: ["A function with no arguments", "A function that has no side effects and returns same output for same input", "A function that only uses local variables", "A function written in TypeScript"],
        correctIndex: 1,
        explanation: "Pure functions are deterministic and do not affect the outside world.",
        difficulty: "easy"
      },
      {
        id: "hf-3",
        question: "What is currying?",
        options: ["Adding spice to code", "Converting one function with N arguments into N functions with 1 argument", "Executing a function immediately", "Copying a function"],
        correctIndex: 1,
        explanation: "Currying is a transformation of functions from f(a, b, c) to f(a)(b)(c).",
        difficulty: "medium"
      },
      {
        id: "hf-4",
        question: "Which array method is a Higher-Order Function?",
        options: [".push()", ".map()", ".pop()", ".length"],
        correctIndex: 1,
        explanation: ".map() takes a callback function as an argument, making it a HOF.",
        difficulty: "easy"
      },
      {
        id: "hf-5",
        question: "What is memoization?",
        options: ["Deleting old data", "Caching function results based on inputs", "Repeating a function", "A way to write comments"],
        correctIndex: 1,
        explanation: "Memoization is used to speed up programs by storing the results of expensive function calls.",
        difficulty: "medium"
      },
      {
        id: "hf-6",
        question: "What is an example of a side effect?",
        options: ["Calculating a sum", "Modifying a global variable", "Returning a new object", "Using an arrow function"],
        correctIndex: 1,
        explanation: "Side effects are changes that a function makes outside of its own scope, like changing a global variable or logging to the console.",
        difficulty: "medium"
      },
      {
        id: "hf-7",
        question: "In functional programming, what is preferred over changing data?",
        options: ["Deleting data", "Mutating data", "Immutability (creating new copies)", "Global variables"],
        correctIndex: 2,
        explanation: "Immutability makes state changes easier to track and debug.",
        difficulty: "medium"
      },
      {
        id: "hf-8",
        question: "What will this return?",
        code: "const add = a => b => a + b;\nconst addFive = add(5);\nconsole.log(addFive(10));",
        options: ["5", "10", "15", "undefined"],
        correctIndex: 2,
        explanation: "This is a curried addition function. add(5) returns a function that adds 5 to its input.",
        difficulty: "hard"
      },
      {
        id: "hf-9",
        question: "What is 'Partial Application'?",
        options: ["Running half of a function", "Fixing some arguments of a function and returning a new function", "A function that returns null", "A function with many parameters"],
        correctIndex: 1,
        explanation: "Partial application refers to the process of fixing a number of arguments to a function, producing another function of smaller arity.",
        difficulty: "hard"
      },
      {
        id: "hf-10",
        question: "Why are pure functions easier to test?",
        options: ["They are shorter", "They don't depend on external state", "They always return strings", "They run faster"],
        correctIndex: 1,
        explanation: "Because pure functions only depend on their inputs, you don't need to mock a complex environment to test them.",
        difficulty: "medium"
      },
      {
        id: "hf-11",
        question: "What does 'composition' mean in JS?",
        options: ["Inheritance", "Combining functions so the output of one is the input of the next", "Writing code in multiple files", "Using many objects"],
        correctIndex: 1,
        explanation: "Composition is the 'piping' of data through a series of functions.",
        difficulty: "hard"
      },
      {
        id: "hf-12",
        question: "Is 'Math.random()' a pure function?",
        options: ["Yes", "No, it returns different values for the same input", "Only if called once", "Only in strict mode"],
        correctIndex: 1,
        explanation: "Pure functions must be deterministic. Math.random() is non-deterministic, so it is impure.",
        difficulty: "hard"
      }
    ]
  },
  {
    id: "js-engine",
    title: "JavaScript Engine & Performance",
    estimatedMinutes: 30,
    explanation: `The JavaScript engine (like Google's V8) is the program that executes JavaScript code. Modern engines don't just interpret code line-by-line; they use Just-In-Time (JIT) compilation to turn hot paths into highly optimized machine code.

Key concepts of execution:
1. **Memory Heap**: Where objects are stored and Garbage Collection (GC) happens.
2. **Call Stack**: Where the engine tracks function execution.
3. **Event Loop**: Manages the execution of tasks and microtasks.

Performance is heavily tied to how the engine handles memory. JavaScript uses an automatic Garbage Collector based on the "Mark-and-Sweep" algorithm. To prevent memory leaks, we use \`WeakMap\` or \`WeakRef\`, which don't prevent their keys/targets from being garbage collected.

Understanding the Event Loop phases is critical for performance. Microtasks (Promises, queueMicrotask) have higher priority and run immediately after the current task, before the browser renders. Macrotasks (setTimeout, fetch) run in later iterations. Excessive microtasks can "starve" the event loop, causing the UI to freeze. Advanced performance optimization involves minimizing GC pressure and keeping the main thread free by using Web Workers for heavy computations.`,
    realWorldExample: `The JS Engine is like a chef in a busy kitchen. The Call Stack is the chef's current task (chopping onions). The Memory Heap is the fridge where ingredients are stored. The Garbage Collector is the cleaning crew that comes to take away empty boxes. The Event Loop is the manager deciding whether the chef should start the next order (macrotask) or finish cleaning the station (microtask).`,
    keyPoints: [
      "V8 is the engine for Chrome and Node.js.",
      "JIT (Just-In-Time) compilation optimizes frequently run code.",
      "The Event Loop prioritizes Microtasks over Macrotasks.",
      "Garbage collection uses the 'Mark-and-Sweep' algorithm.",
      "WeakMap and WeakSet help prevent memory leaks.",
      "The Call Stack is a LIFO (Last-In-First-Out) structure.",
      "Memory leaks occur when objects are referenced but no longer needed.",
      "Web Workers allow running code on a separate thread."
    ],
    exercises: [
      {
        title: "Identify a Leak",
        description: "What's wrong with adding an event listener to 'window' inside a component without removing it?",
        hint: "The reference stays active even if the component is gone.",
        solution: "It creates a memory leak because the listener keeps a reference to the component's scope."
      },
      {
        title: "Microtask Queue",
        description: "Predict the order of: log(1), setTimeout(log(2)), Promise.resolve().then(log(3)).",
        hint: "Sync > Microtask > Macrotask.",
        solution: "1, 3, 2"
      }
    ],
    quiz: [
      {
        id: "je-1",
        question: "Which engine powers Google Chrome and Node.js?",
        options: ["SpiderMonkey", "Chakra", "V8", "JavaScriptCore"],
        correctIndex: 2,
        explanation: "V8 is the open-source high-performance engine developed by Google.",
        difficulty: "easy"
      },
      {
        id: "je-2",
        question: "What does JIT stand for?",
        options: ["Just In Time", "Jump In Tech", "JavaScript Internal Tool", "Join Intersect Track"],
        correctIndex: 0,
        explanation: "Just-In-Time compilation happens during execution.",
        difficulty: "easy"
      },
      {
        id: "je-3",
        question: "What is the primary algorithm used for Garbage Collection in JS?",
        options: ["Reference Counting", "Mark-and-Sweep", "Linear Scan", "Manual Deletion"],
        correctIndex: 1,
        explanation: "Modern engines use Mark-and-Sweep to find unreachable objects.",
        difficulty: "medium"
      },
      {
        id: "je-4",
        question: "Which has higher priority in the Event Loop?",
        options: ["Macrotasks (setTimeout)", "Microtasks (Promises)", "They have the same priority", "It's random"],
        correctIndex: 1,
        explanation: "The microtask queue is fully emptied after every task and before the next macrotask.",
        difficulty: "medium"
      },
      {
        id: "je-5",
        question: "What is a 'stack overflow'?",
        options: ["Running out of heap memory", "Too many recursive function calls filling the Call Stack", "A network error", "A syntax error"],
        correctIndex: 1,
        explanation: "A stack overflow happens when the call stack exceeds its size limit, usually due to infinite recursion.",
        difficulty: "easy"
      },
      {
        id: "je-6",
        question: "How does 'WeakMap' differ from 'Map'?",
        options: ["It is faster", "Keys must be objects and can be garbage collected", "It uses less memory", "It only allows 10 items"],
        correctIndex: 1,
        explanation: "WeakMap holds 'weak' references to keys, allowing them to be garbage collected if not referenced elsewhere.",
        difficulty: "medium"
      },
      {
        id: "je-7",
        question: "What is the 'Main Thread' responsible for in a browser?",
        options: ["Only JS execution", "JS execution, rendering, and handling user input", "Only network requests", "Database management"],
        correctIndex: 1,
        explanation: "The main thread handles almost everything, which is why blocking it makes the page unresponsive.",
        difficulty: "medium"
      },
      {
        id: "je-8",
        question: "What will this output?",
        code: "setTimeout(() => console.log('Timeout'), 0);\nPromise.resolve().then(() => console.log('Promise'));\nconsole.log('Sync');",
        options: ["Timeout, Promise, Sync", "Sync, Timeout, Promise", "Sync, Promise, Timeout", "Promise, Sync, Timeout"],
        correctIndex: 2,
        explanation: "Synchronous first, then Microtasks (Promise), then Macrotasks (Timeout).",
        difficulty: "hard"
      },
      {
        id: "je-9",
        question: "What is 'Hidden Classes' in V8?",
        options: ["Classes you can't see", "An optimization technique for object property access", "Private class fields", "A way to hide code"],
        correctIndex: 1,
        explanation: "V8 creates hidden classes to optimize access to objects with the same shape.",
        difficulty: "hard"
      },
      {
        id: "je-10",
        question: "What can you use to run heavy JS tasks without blocking the UI?",
        options: ["Web Workers", "Promises", "Async/Await", "if/else"],
        correctIndex: 0,
        explanation: "Web Workers run on a separate thread from the UI.",
        difficulty: "medium"
      },
      {
        id: "je-11",
        question: "Which of these can cause a memory leak?",
        options: ["Unused local variables", "Accidental global variables", "Small arrays", "Pure functions"],
        correctIndex: 1,
        explanation: "Global variables are never garbage collected until the page is closed.",
        difficulty: "medium"
      },
      {
        id: "je-12",
        question: "What is the purpose of the 'Memory Heap'?",
        options: ["To store functions being executed", "To store objects and variables dynamically", "To manage network requests", "To store the HTML DOM"],
        correctIndex: 1,
        explanation: "The heap is a large region of memory used for storing objects and data dynamically.",
        difficulty: "medium"
      }
    ]
  }
];
