import type { Topic } from "./types";

export const jsPart1Topics: Topic[] = [
  {
    id: "vars-datatypes",
    title: "Variables & Data Types",
    estimatedMinutes: 30,
    explanation: "JavaScript is a dynamic language with dynamic types. This means that you don't have to specify the type of variable when you declare it, and types are automatically converted as needed during execution. Variables are containers for storing data values. In modern JavaScript (ES6+), we have three primary ways to declare variables: 'var', 'let', and 'const'. 'var' is the oldest way, featuring function scope and hoisting, but it's generally avoided in modern code because it can lead to bugs. 'let' and 'const' were introduced to provide block scope. 'let' allows you to reassign values, while 'const' creates a read-only reference to a value—meaning you can't reassign the variable itself, though if it's an object or array, you can still modify its contents.\n\nJavaScript data types are divided into two categories: Primitives and Objects. Primitives are immutable and passed by value. They include String, Number, BigInt, Boolean, Undefined, Null, and Symbol. Everything else is an object, including arrays and functions. Understanding types is crucial because of type coercion—JavaScript's tendency to implicitly convert values between types (like '5' - 1 becoming 4, but '5' + 1 becoming '51'). The 'typeof' operator is a handy tool to check the type of a value at runtime, though it has some quirks (like 'typeof null' returning 'object'). Proper variable naming and choosing the right declaration keyword (defaulting to 'const' and using 'let' only when necessary) are foundational best practices for writing clean, predictable JavaScript code.",
    realWorldExample: "Imagine you are building a user profile page. The user's 'uniqueID' would be a 'const' because it should never change. Their 'currentStatus' (like 'Online' or 'Away') would be a 'let' because it updates frequently. The 'age' would be a Number, the 'username' a String, and 'isPremiumMember' a Boolean. If a user hasn't uploaded a profile picture yet, their 'profilePictureURL' might be 'null' or 'undefined', representing the absence of a value.",
    keyPoints: [
      "Use 'const' by default and 'let' only when reassignment is needed.",
      "Avoid 'var' to prevent issues with hoisting and function-scoping.",
      "Primitives (String, Number, Boolean, etc.) are immutable and stored by value.",
      "Objects and Arrays are reference types and stored by reference.",
      "Type coercion can lead to unexpected results; use strict equality (===).",
      "The 'typeof' operator helps identify the data type of a variable.",
      "Template literals (backticks) are preferred for string interpolation.",
      "BigInt is used for integers larger than the Number type's safe limit."
    ],
    exercises: [
      {
        title: "Variable Swap",
        description: "Declare two variables 'a' and 'b' with numeric values. Use a third variable to swap their values.",
        hint: "Store the value of 'a' in a temporary variable before overwriting 'a' with 'b'.",
        solution: "let a = 5; let b = 10; let temp = a; a = b; b = temp;"
      },
      {
        title: "Type Detector",
        description: "Create a function that takes one argument and returns a string saying 'The type is [type]'.",
        hint: "Use the 'typeof' operator inside a template literal.",
        solution: "const detectType = (val) => `The type is ${typeof val}`;"
      }
    ],
    quiz: [
      {
        id: "q1-1",
        question: "Which keyword is used to declare a variable that can be reassigned but is block-scoped?",
        options: ["var", "let", "const", "static"],
        correctIndex: 1,
        explanation: "'let' allows reassignment and is restricted to the block where it is defined.",
        difficulty: "easy"
      },
      {
        id: "q1-2",
        question: "What is the result of 'typeof null'?",
        options: ["'null'", "'undefined'", "'object'", "'boolean'"],
        correctIndex: 2,
        explanation: "This is a long-standing bug/quirk in JavaScript where null is incorrectly identified as an object.",
        difficulty: "medium"
      },
      {
        id: "q1-3",
        question: "Which of the following is NOT a primitive data type in JavaScript?",
        options: ["String", "Number", "Array", "Boolean"],
        correctIndex: 2,
        explanation: "Arrays are a specialized type of Object, not a primitive.",
        difficulty: "easy"
      },
      {
        id: "q1-4",
        question: "What happens if you try to reassign a value to a 'const' variable?",
        options: ["It works silently", "It throws a TypeError", "It becomes undefined", "It creates a global variable"],
        correctIndex: 1,
        explanation: "Constants cannot be reassigned; doing so results in a TypeError.",
        difficulty: "easy"
      },
      {
        id: "q1-5",
        question: "What is the value of 'result'? \nconst result = '5' + 2;",
        options: ["7", "52", "undefined", "NaN"],
        correctIndex: 1,
        explanation: "When adding a string and a number, JavaScript performs string concatenation.",
        difficulty: "medium"
      },
      {
        id: "q1-6",
        question: "What is the value of 'result'? \nconst result = '5' - 2;",
        options: ["3", "52", "NaN", "undefined"],
        correctIndex: 0,
        explanation: "For subtraction, JavaScript converts the string to a number.",
        difficulty: "medium"
      },
      {
        id: "q1-7",
        question: "Which symbol represents the BigInt type suffix?",
        options: ["b", "L", "n", "i"],
        correctIndex: 2,
        explanation: "BigInt literals are created by appending 'n' to the end of an integer.",
        difficulty: "hard"
      },
      {
        id: "q1-8",
        question: "Is JavaScript a statically typed or dynamically typed language?",
        options: ["Statically", "Dynamically", "Both", "Neither"],
        correctIndex: 1,
        explanation: "JavaScript is dynamically typed; types are associated with values, not variables.",
        difficulty: "easy"
      },
      {
        id: "q1-9",
        question: "Which type is used for values that are not yet defined?",
        options: ["null", "undefined", "NaN", "void"],
        correctIndex: 1,
        explanation: "A variable that has been declared but not assigned a value has the type 'undefined'.",
        difficulty: "easy"
      },
      {
        id: "q1-10",
        question: "What is the purpose of 'Symbol' in JavaScript?",
        options: ["To represent large numbers", "To create unique identifiers for object properties", "To store multiple values", "To handle asynchronous operations"],
        correctIndex: 1,
        explanation: "Symbols are unique and immutable primitives often used as unique keys for objects.",
        difficulty: "hard"
      },
      {
        id: "q1-11",
        question: "What will 'Boolean(0)' return?",
        options: ["true", "false", "undefined", "null"],
        correctIndex: 1,
        explanation: "0 is a falsy value in JavaScript.",
        difficulty: "medium"
      },
      {
        id: "q1-12",
        question: "Which of these is a way to declare a variable that was common before ES6?",
        options: ["let", "const", "var", "def"],
        correctIndex: 2,
        explanation: "'var' was the standard declaration keyword before 'let' and 'const' were introduced in ES6.",
        difficulty: "easy"
      },
      {
        id: "q1-13",
        question: "What does 'typeof NaN' return?",
        options: ["'number'", "'NaN'", "'undefined'", "'object'"],
        correctIndex: 0,
        explanation: "Surprisingly, 'Not-a-Number' is technically of the 'number' type.",
        difficulty: "hard"
      },
      {
        id: "q1-14",
        question: "Which of these represents 'the intentional absence of any object value'?",
        options: ["undefined", "NaN", "null", "false"],
        correctIndex: 2,
        explanation: "'null' is explicitly used to signify 'nothing'.",
        difficulty: "medium"
      },
      {
        id: "q1-15",
        question: "What is the benefit of Template Literals?",
        options: ["They are faster", "They allow multiline strings and interpolation", "They use less memory", "They are compatible with IE6"],
        correctIndex: 1,
        explanation: "Template literals (backticks) make it easy to embed variables and create multiline strings.",
        difficulty: "medium"
      }
    ]
  },
  {
    id: "operators",
    title: "Operators & Expressions",
    estimatedMinutes: 25,
    explanation: "Operators are symbols that perform operations on operands (values and variables). JavaScript includes a wide variety of operators. Arithmetic operators (+, -, *, /, %, **) handle basic math. Comparison operators (==, ===, !=, !==, >, <, >=, <=) compare values and return a boolean. The distinction between '==' (loose equality) and '===' (strict equality) is vital: '==' performs type coercion before comparing, while '===' checks both the value and the type. Logical operators (&&, ||, !) are used to combine or invert boolean values. \n\nModern JavaScript also includes powerful operators like the Ternary operator (condition ? true : false) for concise conditional logic, the Nullish Coalescing operator (??) which returns the right-hand operand when the left-hand is null or undefined, and Optional Chaining (?.) which allows you to safely access deeply nested object properties without worrying about 'null' or 'undefined' intermediate values. Assignment operators (+=, -=, etc.) provide shortcuts for updating variables. Understanding operator precedence is also key, as it determines the order in which operations are performed in complex expressions (e.g., multiplication is done before addition). Master these tools to write expressive and efficient logic.",
    realWorldExample: "Think of an e-commerce checkout. You calculate the total price using arithmetic operators. You check if a discount code is valid using comparison operators. If the user is a VIP 'OR' their order is over $100, they get free shipping (logical operator). You might use the ternary operator to display 'Free' if the shipping cost is 0, or the formatted price otherwise. Finally, you use optional chaining to safely get the user's shipping address: 'user?.profile?.address?.zipCode'.",
    keyPoints: [
      "Strict equality (===) is preferred over loose equality (==).",
      "Arithmetic operators include addition, subtraction, multiplication, division, remainder, and exponentiation.",
      "Logical operators (&&, ||, !) are essential for control flow.",
      "The Ternary operator provides a compact alternative to if-else.",
      "Nullish Coalescing (??) only handles 'null' and 'undefined', unlike OR (||).",
      "Optional Chaining (?.) prevents errors when accessing properties of null/undefined.",
      "Increment (++) and decrement (--) operators change variable values in place.",
      "Operator precedence determines the evaluation order in expressions."
    ],
    exercises: [
      {
        title: "Ternary Check",
        description: "Write a one-line expression that sets a variable 'canVote' to 'Yes' if 'age' is 18 or older, and 'No' otherwise.",
        hint: "Use the syntax: condition ? valueIfTrue : valueIfFalse.",
        solution: "const canVote = age >= 18 ? 'Yes' : 'No';"
      },
      {
        title: "Default Value",
        description: "Use the nullish coalescing operator to assign 'Guest' to 'displayName' if 'user.name' is null or undefined.",
        hint: "The operator is '??'.",
        solution: "const displayName = user.name ?? 'Guest';"
      }
    ],
    quiz: [
      {
        id: "q2-1",
        question: "What is the difference between '==' and '==='?",
        options: ["No difference", "== checks value only, === checks value and type", "=== is for numbers only", "== is faster"],
        correctIndex: 1,
        explanation: "Strict equality (===) does not perform type coercion.",
        difficulty: "easy"
      },
      {
        id: "q2-2",
        question: "What is the value of: true && false || true?",
        options: ["true", "false", "undefined", "null"],
        correctIndex: 0,
        explanation: "&& has higher precedence than ||. (true && false) is false. (false || true) is true.",
        difficulty: "medium"
      },
      {
        id: "q2-3",
        question: "Which operator returns the remainder of a division?",
        options: ["/", "%", "&", "#"],
        correctIndex: 1,
        explanation: "The modulo operator (%) returns the remainder.",
        difficulty: "easy"
      },
      {
        id: "q2-4",
        question: "What does '??' do?",
        options: ["Compares two values", "Checks for any falsy value", "Returns the right side if the left is null or undefined", "Ternary shortcut"],
        correctIndex: 2,
        explanation: "Nullish coalescing specifically targets null and undefined.",
        difficulty: "medium"
      },
      {
        id: "q2-5",
        question: "What is the result of '5' == 5?",
        options: ["true", "false", "NaN", "TypeError"],
        correctIndex: 0,
        explanation: "Loose equality coerces the string '5' to the number 5.",
        difficulty: "medium"
      },
      {
        id: "q2-6",
        question: "What is the result of '5' === 5?",
        options: ["true", "false", "NaN", "TypeError"],
        correctIndex: 1,
        explanation: "Strict equality fails because types (string vs number) are different.",
        difficulty: "easy"
      },
      {
        id: "q2-7",
        question: "How do you safely access 'city' in 'user.address.city' if 'address' might be null?",
        options: ["user.address?.city", "user.address!city", "user.address->city", "user.address..city"],
        correctIndex: 0,
        explanation: "Optional chaining (?.) stops evaluation if the part before it is nullish.",
        difficulty: "medium"
      },
      {
        id: "q2-8",
        question: "What is the value of x? \nlet x = 10; x += 5;",
        options: ["10", "5", "15", "50"],
        correctIndex: 2,
        explanation: "+= adds the right operand to the variable.",
        difficulty: "easy"
      },
      {
        id: "q2-9",
        question: "What is the exponentiation operator in JS?",
        options: ["^", "exp", "**", "^^"],
        correctIndex: 2,
        explanation: "** is used for power calculations (e.g., 2 ** 3 = 8).",
        difficulty: "medium"
      },
      {
        id: "q2-10",
        question: "Which of these has the highest precedence?",
        options: ["+", "*", "&&", "( )"],
        correctIndex: 3,
        explanation: "Parentheses always have the highest precedence in expressions.",
        difficulty: "hard"
      }
    ]
  },
  {
    id: "control-flow",
    title: "Control Flow",
    estimatedMinutes: 20,
    explanation: "Control flow is the order in which the computer executes statements in a script. JavaScript execution usually proceeds from the first line to the last, but conditional structures can change this. The 'if...else' statement is the most common way to perform different actions based on different conditions. For multiple related conditions, 'switch' statements can be more readable, especially when comparing a single variable against many potential values. \n\nUnderstanding truthy and falsy values is critical for control flow. In JavaScript, values like 'false', '0', '\"\"' (empty string), 'null', 'undefined', and 'NaN' are considered falsy. Everything else is truthy. This means you can use non-boolean values directly in 'if' conditions. Short-circuiting is another important concept: '&&' returns the first falsy value or the last truthy value, while '||' returns the first truthy value or the last falsy value. This is often used for providing defaults or executing code conditionally. Effective control flow makes your programs interactive and capable of handling various inputs and scenarios.",
    realWorldExample: "Imagine a game where a character moves. 'If' the player presses 'W', move up. 'Else if' they press 'S', move down. If they try to enter a locked door, check 'if' they have the key 'AND' their level is high enough. You might use a 'switch' statement to handle different types of terrain (grass, water, sand) that the player walks on, applying different speed penalties for each.",
    keyPoints: [
      "Use 'if/else' for branching logic based on boolean conditions.",
      "'switch' is ideal for multiple discrete values of a single expression.",
      "Falsy values include false, 0, \"\", null, undefined, and NaN.",
      "Logical AND (&&) and OR (||) are used for short-circuit evaluation.",
      "The 'default' case in a switch handles unmatched values.",
      "Avoid deeply nested 'if' statements by using guard clauses.",
      "Truthy values evaluate to true in a boolean context.",
      "Always use 'break' in switch cases to prevent falling through (unless intended)."
    ],
    exercises: [
      {
        title: "Even or Odd",
        description: "Write an 'if...else' statement that logs 'Even' if a number is divisible by 2, and 'Odd' otherwise.",
        hint: "Use the modulo operator '%'.",
        solution: "if (num % 2 === 0) { console.log('Even'); } else { console.log('Odd'); }"
      },
      {
        title: "Day of the Week",
        description: "Use a 'switch' statement to log the name of the day based on a number 1-7.",
        hint: "Handle cases 1 through 7 and include a default case.",
        solution: "switch(dayNum) { case 1: console.log('Monday'); break; ... default: console.log('Invalid'); }"
      }
    ],
    quiz: [
      {
        id: "q3-1",
        question: "Which of these is a 'falsy' value?",
        options: ["'false'", "[]", "0", "{}"],
        correctIndex: 2,
        explanation: "The number 0 is falsy, but an empty array, empty object, and non-empty string are truthy.",
        difficulty: "medium"
      },
      {
        id: "q3-2",
        question: "What happens in a switch statement if a 'break' is omitted?",
        options: ["It throws an error", "It stops execution", "It falls through to the next case", "It restarts"],
        correctIndex: 2,
        explanation: "Without a break, execution continues into the subsequent case blocks regardless of the condition.",
        difficulty: "medium"
      },
      {
        id: "q3-3",
        question: "What is the result of: \"hello\" || \"world\"?",
        options: ["\"hello\"", "\"world\"", "true", "false"],
        correctIndex: 0,
        explanation: "The OR operator returns the first truthy value.",
        difficulty: "medium"
      },
      {
        id: "q3-4",
        question: "What is the result of: 0 && 5?",
        options: ["0", "5", "true", "false"],
        correctIndex: 0,
        explanation: "The AND operator returns the first falsy value.",
        difficulty: "medium"
      },
      {
        id: "q3-5",
        question: "Which keyword is used for the catch-all case in a switch?",
        options: ["else", "fallback", "default", "final"],
        correctIndex: 2,
        explanation: "The 'default' keyword executes if no other case matches.",
        difficulty: "easy"
      },
      {
        id: "q3-6",
        question: "Is '[]' (empty array) truthy or falsy?",
        options: ["Truthy", "Falsy", "Undefined", "Depends on contents"],
        correctIndex: 0,
        explanation: "In JavaScript, all objects (including arrays) are truthy.",
        difficulty: "hard"
      },
      {
        id: "q3-7",
        question: "Which structure is better for checking 10 different specific numeric values?",
        options: ["if...else if", "switch", "while", "for"],
        correctIndex: 1,
        explanation: "Switch is generally cleaner for multiple equality checks on one variable.",
        difficulty: "easy"
      },
      {
        id: "q3-8",
        question: "What does '!' (logical NOT) do?",
        options: ["Compares two values", "Inverts the boolean value", "Checks if a value exists", "None of the above"],
        correctIndex: 1,
        explanation: "The '!' operator turns true to false and vice-versa.",
        difficulty: "easy"
      },
      {
        id: "q3-9",
        question: "What is a 'guard clause'?",
        options: ["A special function", "An early return statement to handle edge cases", "A way to protect variables", "A type of loop"],
        correctIndex: 1,
        explanation: "Guard clauses improve readability by handling errors or special cases at the start of a function.",
        difficulty: "hard"
      },
      {
        id: "q3-10",
        question: "What will 'if (\"0\")' evaluate to?",
        options: ["True", "False", "Error", "Undefined"],
        correctIndex: 0,
        explanation: "Any non-empty string is truthy, even if it contains the character '0'.",
        difficulty: "medium"
      }
    ]
  },
  {
    id: "loops",
    title: "Loops & Iteration",
    estimatedMinutes: 25,
    explanation: "Loops are used to execute a block of code repeatedly as long as a specified condition is met. The classic 'for' loop is highly versatile, typically used when you know how many times you want to iterate. 'while' loops are better when the number of iterations depends on a dynamic condition. 'do...while' is similar but guarantees the code runs at least once before checking the condition. \n\nModern JavaScript introduced specialized loops: 'for...of' is the preferred way to iterate over the values of iterable objects like Arrays, Strings, and Maps. In contrast, 'for...in' is designed to iterate over the enumerable property keys of an Object. Using 'for...in' on arrays is generally discouraged because it can be slower and might include inherited properties. Within loops, 'break' immediately exits the loop, while 'continue' skips the rest of the current iteration and moves to the next. Mastering loops allows you to process large amounts of data efficiently and build complex algorithms.",
    realWorldExample: "Consider a social media feed. You would use a 'for...of' loop to iterate through an array of 'post' objects and render each one on the screen. If you're searching for a specific user in a long list, you might use a 'while' loop and 'break' as soon as you find them to save processing time. If you need to print a sequence of numbers for a countdown timer, a standard 'for' loop is your best friend.",
    keyPoints: [
      "Use 'for' loops for a specific number of iterations.",
      "Use 'while' loops for condition-based iteration.",
      "'do...while' ensures the code block runs at least once.",
      "'for...of' iterates over values in an array or iterable.",
      "'for...in' iterates over property keys of an object.",
      "The 'break' keyword terminates the loop entirely.",
      "The 'continue' keyword skips to the next iteration.",
      "Infinite loops occur when the exit condition is never met; avoid them!"
    ],
    exercises: [
      {
        title: "Sum of Array",
        description: "Use a 'for...of' loop to calculate the sum of all numbers in an array.",
        hint: "Initialize a sum variable to 0 and add each element to it.",
        solution: "let sum = 0; for (let n of arr) { sum += n; }"
      },
      {
        title: "Skip Odds",
        description: "Write a 'for' loop from 1 to 10 that logs only even numbers using 'continue'.",
        hint: "Check if 'i % 2 !== 0' and use 'continue'.",
        solution: "for (let i = 1; i <= 10; i++) { if (i % 2 !== 0) continue; console.log(i); }"
      }
    ],
    quiz: [
      {
        id: "q4-1",
        question: "Which loop is guaranteed to run at least once?",
        options: ["for", "while", "do...while", "for...in"],
        correctIndex: 2,
        explanation: "do...while checks the condition after the first execution.",
        difficulty: "easy"
      },
      {
        id: "q4-2",
        question: "Which loop is best for iterating over array values?",
        options: ["for...in", "for...of", "while", "loop"],
        correctIndex: 1,
        explanation: "for...of is specifically designed for iterating over iterable values.",
        difficulty: "easy"
      },
      {
        id: "q4-3",
        question: "What does 'break' do?",
        options: ["Skips one iteration", "Stops the entire loop", "Restarts the loop", "Throws an error"],
        correctIndex: 1,
        explanation: "Break exits the current loop block immediately.",
        difficulty: "easy"
      },
      {
        id: "q4-4",
        question: "What does 'continue' do?",
        options: ["Stops the loop", "Exits the program", "Skips the rest of current iteration", "Goes back to previous iteration"],
        correctIndex: 2,
        explanation: "Continue jumps to the next iteration of the loop.",
        difficulty: "medium"
      },
      {
        id: "q4-5",
        question: "What is the danger of a loop whose condition is always true?",
        options: ["Syntax error", "Infinite loop (crashes browser/process)", "Nothing", "It runs only once"],
        correctIndex: 1,
        explanation: "Infinite loops consume resources until the process is forced to stop.",
        difficulty: "easy"
      },
      {
        id: "q4-6",
        question: "How do you get keys of an object using a loop?",
        options: ["for...of", "for...in", "while", "for each"],
        correctIndex: 1,
        explanation: "for...in iterates over the enumerable properties of an object.",
        difficulty: "medium"
      },
      {
        id: "q4-7",
        question: "What is the correct syntax for a standard for loop?",
        options: ["for (let i=0; i<10; i++)", "for (i to 10)", "for (let i=0, i<10)", "for (i++)"],
        correctIndex: 0,
        explanation: "It requires initialization, condition, and final expression.",
        difficulty: "easy"
      },
      {
        id: "q4-8",
        question: "What is the value of i after this loop? \nfor (var i=0; i<5; i++) {}",
        options: ["4", "5", "undefined", "ReferenceError"],
        correctIndex: 1,
        explanation: "The loop ends when i becomes 5. Since it's 'var', it's available outside the loop.",
        difficulty: "hard"
      },
      {
        id: "q4-9",
        question: "Can you use 'break' inside a 'forEach' method?",
        options: ["Yes", "No", "Only in strict mode", "Only if it's nested"],
        correctIndex: 1,
        explanation: "forEach cannot be stopped; you must use a standard loop or 'some/every' to exit early.",
        difficulty: "hard"
      },
      {
        id: "q4-10",
        question: "What will 'for (let x of \"hi\")' do?",
        options: ["Error", "Iterate once with \"hi\"", "Iterate twice with \"h\" and \"i\"", "Iterate zero times"],
        correctIndex: 2,
        explanation: "Strings are iterables, so for...of iterates through characters.",
        difficulty: "medium"
      }
    ]
  },
  {
    id: "functions",
    title: "Functions",
    estimatedMinutes: 35,
    explanation: "Functions are the building blocks of JavaScript. They allow you to group code into reusable units that perform specific tasks. A 'function declaration' defines a named function, while a 'function expression' stores a function in a variable. Arrow functions (=>), introduced in ES6, provide a more concise syntax and have different behavior regarding the 'this' keyword (they don't have their own 'this'). \n\nFunctions can take parameters and return values. ES6 added powerful features like 'default parameters' (providing a fallback if an argument is missing) and the 'rest parameter' (...args) which allows a function to accept an indefinite number of arguments as an array. Immediately Invoked Function Expressions (IIFE) are functions that run as soon as they are defined, often used to create private scopes. Higher-order functions are functions that take other functions as arguments or return them. Understanding how to define, invoke, and pass around functions is essential for any JavaScript developer, especially as you move toward functional programming patterns.",
    realWorldExample: "Imagine building a calculator. You would define functions like 'add(a, b)', 'subtract(a, b)', and 'multiply(a, b)'. Instead of writing the math logic every time someone clicks a button, you just call the appropriate function. You might use an arrow function as a callback for a button click event listener: 'button.addEventListener('click', () => console.log('Clicked!'))'.",
    keyPoints: [
      "Function declarations are hoisted; expressions are not.",
      "Arrow functions provide a short syntax and lexical 'this' binding.",
      "Default parameters allow for safer, more flexible functions.",
      "The rest parameter (...) collects multiple arguments into an array.",
      "Functions are 'first-class citizens'—they can be passed as arguments.",
      "Return statements stop execution and send a value back to the caller.",
      "IIFEs are used to create immediate, isolated scopes.",
      "Anonymous functions are functions without a name, often used as callbacks."
    ],
    exercises: [
      {
        title: "Greeting Function",
        description: "Create an arrow function named 'greet' that takes a 'name' and returns 'Hello, [name]!'. Use a default value of 'Guest'.",
        hint: "Use backticks for interpolation and '=' for the default param.",
        solution: "const greet = (name = 'Guest') => `Hello, ${name}!`;"
      },
      {
        title: "Sum All",
        description: "Write a function using the rest parameter to sum any number of arguments passed to it.",
        hint: "Use ...args and the reduce method or a loop.",
        solution: "const sumAll = (...args) => args.reduce((a, b) => a + b, 0);"
      }
    ],
    quiz: [
      {
        id: "q5-1",
        code: "function sayHi() {\n  return 'Hi';\n}\nconsole.log(typeof sayHi);",
        question: "What is logged to the console?",
        options: ["'object'", "'function'", "'string'", "'undefined'"],
        correctIndex: 1,
        explanation: "In JavaScript, the type of a function is 'function'.",
        difficulty: "easy"
      },
      {
        id: "q5-2",
        code: "const add = (a, b = 10) => a + b;\nconsole.log(add(5));",
        question: "What is the output of this code?",
        options: ["5", "15", "NaN", "Error"],
        correctIndex: 1,
        explanation: "The default value of 10 is used for b since only one argument was provided.",
        difficulty: "medium"
      },
      {
        id: "q5-3",
        question: "Which function type does NOT have its own 'this' context?",
        options: ["Function declaration", "Function expression", "Arrow function", "Anonymous function"],
        correctIndex: 2,
        explanation: "Arrow functions inherit 'this' from their surrounding lexical scope.",
        difficulty: "medium"
      },
      {
        id: "q5-4",
        code: "(function() {\n  console.log('IIFE');\n})();",
        question: "What is this pattern called?",
        options: ["Arrow function", "IIFE", "Callback", "Closure"],
        correctIndex: 1,
        explanation: "IIFE stands for Immediately Invoked Function Expression.",
        difficulty: "medium"
      },
      {
        id: "q5-5",
        question: "What does the 'return' keyword do?",
        options: ["Starts a loop", "Outputs to console", "Stops function and returns a value", "Nothing"],
        correctIndex: 2,
        explanation: "Return exits the function and provides the result to the caller.",
        difficulty: "easy"
      },
      {
        id: "q5-6",
        code: "function myFunc(...nums) {\n  return nums.length;\n}\nconsole.log(myFunc(1, 2, 3, 4));",
        question: "What is the output?",
        options: ["1", "4", "undefined", "[1, 2, 3, 4]"],
        correctIndex: 1,
        explanation: "The rest parameter collects all arguments into an array named 'nums'.",
        difficulty: "medium"
      },
      {
        id: "q5-7",
        question: "Can you call a function declaration before it is defined in the code?",
        options: ["Yes", "No", "Only in strict mode", "Only if it's an arrow function"],
        correctIndex: 0,
        explanation: "Yes, because function declarations are hoisted to the top of their scope.",
        difficulty: "hard"
      },
      {
        id: "q5-8",
        code: "const square = x => x * x;",
        question: "Is this a valid arrow function?",
        options: ["Yes", "No, needs parentheses around x", "No, needs curly braces", "No, needs return keyword"],
        correctIndex: 0,
        explanation: "Single parameters don't need parentheses, and single-line expressions have implicit returns.",
        difficulty: "medium"
      },
      {
        id: "q5-9",
        question: "What is a 'callback' function?",
        options: ["A function that calls itself", "A function passed as an argument to another function", "A function that returns a boolean", "A function used for math"],
        correctIndex: 1,
        explanation: "Callbacks are functions intended to be executed after some other task.",
        difficulty: "easy"
      },
      {
        id: "q5-10",
        code: "function test() {}\nconst result = test();",
        question: "What is the value of 'result'?",
        options: ["null", "undefined", "0", "false"],
        correctIndex: 1,
        explanation: "Functions that don't explicitly return a value return 'undefined' by default.",
        difficulty: "medium"
      },
      {
        id: "q5-11",
        question: "What is the 'arguments' object?",
        options: ["An array of all parameters", "An array-like object available inside non-arrow functions", "A list of errors", "A global variable"],
        correctIndex: 1,
        explanation: "The 'arguments' object contains all values passed to a function (not available in arrows).",
        difficulty: "hard"
      },
      {
        id: "q5-12",
        question: "Which is a 'higher-order function'?",
        options: ["A function that uses 'this'", "A function that returns another function", "A function with many parameters", "A function that is very fast"],
        correctIndex: 1,
        explanation: "HOFs operate on other functions (either taking them or returning them).",
        difficulty: "medium"
      }
    ]
  },
  {
    id: "scope-hoisting",
    title: "Scope & Hoisting",
    estimatedMinutes: 30,
    explanation: "Scope determines the accessibility (visibility) of variables. JavaScript has three types of scope: Global scope (accessible everywhere), Function scope (accessible only within the function), and Block scope (accessible only within curly braces { }, applicable to 'let' and 'const'). Understanding scope is vital to prevent naming collisions and manage memory. \n\nHoisting is JavaScript's default behavior of moving declarations to the top of the current scope. Function declarations are fully hoisted, meaning you can call them before they appear in the code. Variables declared with 'var' are hoisted but initialized with 'undefined', leading to potential bugs. Variables declared with 'let' and 'const' are also hoisted, but they are not initialized. They reside in a 'Temporal Dead Zone' (TDZ) from the start of the block until the declaration is reached. Accessing them before the declaration throws a ReferenceError. Mastering these concepts helps you understand why your code might behave unexpectedly when variables are accessed in different parts of your file.",
    realWorldExample: "Think of a large hotel. The lobby is 'Global Scope'—anyone can see what's there. A guest's room is 'Function/Block Scope'—only people inside the room (or in a smaller nested 'block' like a bathroom) can see what's inside. 'Hoisting' is like a hotel rule that says 'all guests must check in'—even if you haven't seen the guest yet, the hotel 'knows' they are coming, but you can't talk to them until they actually arrive at the desk (the declaration line).",
    keyPoints: [
      "Global variables are available throughout the entire script.",
      "Local/Function scope variables are only available within the function.",
      "Block scope (let/const) restricts variables to the nearest { }.",
      "Hoisting moves declarations to the top of their scope during compilation.",
      "'var' hoisting can result in 'undefined' values.",
      "The Temporal Dead Zone (TDZ) protects let/const from premature access.",
      "Nested scopes can access variables from outer scopes (Scope Chain).",
      "Function declarations are hoisted; function expressions are not."
    ],
    exercises: [
      {
        title: "Predict Output",
        description: "What will happen if you log a 'var' before its declaration vs a 'let'?",
        hint: "Var results in undefined, Let results in a ReferenceError.",
        solution: "console.log(v); var v = 1; // undefined | console.log(l); let l = 2; // Error"
      },
      {
        title: "Block Scope Challenge",
        description: "Create a block using {} and declare a 'const' inside. Try to log it outside and observe the error.",
        hint: "This demonstrates that const is block-scoped.",
        solution: "{ const x = 10; } console.log(x); // ReferenceError"
      }
    ],
    quiz: [
      {
        id: "q6-1",
        code: "console.log(x);\nvar x = 5;",
        question: "What is the result?",
        options: ["5", "undefined", "ReferenceError", "null"],
        correctIndex: 1,
        explanation: "'var x' is hoisted but its assignment (= 5) is not.",
        difficulty: "medium"
      },
      {
        id: "q6-2",
        code: "console.log(y);\nlet y = 10;",
        question: "What is the result?",
        options: ["10", "undefined", "ReferenceError", "null"],
        correctIndex: 2,
        explanation: "'let' variables are in the TDZ until the declaration is reached.",
        difficulty: "medium"
      },
      {
        id: "q6-3",
        question: "Which keyword creates block-scoped variables?",
        options: ["var", "let", "function", "None"],
        correctIndex: 1,
        explanation: "'let' and 'const' are block-scoped.",
        difficulty: "easy"
      },
      {
        id: "q6-4",
        code: "sayHello();\nfunction sayHello() {\n  console.log('Hi');\n}",
        question: "Will this code work?",
        options: ["Yes, because of hoisting", "No, function is not defined yet", "Only in non-strict mode", "Only with arrow functions"],
        correctIndex: 0,
        explanation: "Function declarations are fully hoisted.",
        difficulty: "medium"
      },
      {
        id: "q6-5",
        question: "What is the 'Temporal Dead Zone'?",
        options: ["A period when the computer is idle", "The area where a variable is defined but not yet accessible", "A bug in JavaScript", "The time it takes for an API call"],
        correctIndex: 1,
        explanation: "It's the gap between the start of a block and the declaration of a let/const variable.",
        difficulty: "hard"
      },
      {
        id: "q6-6",
        code: "var x = 1;\n{\n  var x = 2;\n}\nconsole.log(x);",
        question: "What is the output?",
        options: ["1", "2", "undefined", "Error"],
        correctIndex: 1,
        explanation: "'var' does not have block scope, so the inner 'x' overwrites the outer 'x'.",
        difficulty: "hard"
      },
      {
        id: "q6-7",
        code: "let x = 1;\n{\n  let x = 2;\n}\nconsole.log(x);",
        question: "What is the output?",
        options: ["1", "2", "undefined", "Error"],
        correctIndex: 0,
        explanation: "'let' has block scope, so the inner 'x' is a separate variable.",
        difficulty: "hard"
      },
      {
        id: "q6-8",
        question: "Where are global variables stored in a browser environment?",
        options: ["The 'global' object", "The 'window' object", "The 'document' object", "The 'system' object"],
        correctIndex: 1,
        explanation: "In browsers, the global scope is represented by the 'window' object.",
        difficulty: "medium"
      },
      {
        id: "q6-9",
        question: "Can nested functions access variables from their parent functions?",
        options: ["No", "Yes, always", "Only if they are passed as arguments", "Only var variables"],
        correctIndex: 1,
        explanation: "This is due to the 'Scope Chain'.",
        difficulty: "easy"
      },
      {
        id: "q6-10",
        code: "greet();\nconst greet = () => console.log('Hi');",
        question: "Will this work?",
        options: ["Yes", "No, ReferenceError", "No, TypeError", "Only with var"],
        correctIndex: 1,
        explanation: "Function expressions (including arrows) are not hoisted like declarations.",
        difficulty: "hard"
      },
      {
        id: "q6-11",
        question: "Which of the following is NOT hoisted?",
        options: ["Function declarations", "var variables", "const variables", "They are all hoisted in some way"],
        correctIndex: 3,
        explanation: "Technically all are hoisted, but let/const remain uninitialized (TDZ), while var is initialized to undefined.",
        difficulty: "hard"
      },
      {
        id: "q6-12",
        question: "What is the scope of a variable declared without any keyword (e.g., x = 10)?",
        options: ["Local", "Block", "Global (implicitly)", "It's an error"],
        correctIndex: 2,
        explanation: "Assigning to an undeclared variable creates a property on the global object (in non-strict mode).",
        difficulty: "medium"
      }
    ]
  },
  {
    id: "closures",
    title: "Closures",
    estimatedMinutes: 40,
    explanation: "A closure is the combination of a function bundled together (enclosed) with references to its surrounding state (the lexical environment). In simpler terms, a closure gives an inner function access to the outer function's scope even after the outer function has finished executing. This happens automatically in JavaScript when you define a function inside another function. \n\nClosures are incredibly powerful for creating private variables (data encapsulation). By returning an inner function that interacts with variables in the outer function, you create a 'protected' state that cannot be accessed directly from the outside. This pattern is commonly used in the 'Module Pattern' and 'Counter Pattern'. Closures are also foundational for functional programming techniques like currying and partial application. Understanding closures is a hallmark of an advanced JavaScript developer, as it explains how many asynchronous patterns and library features work under the hood.",
    realWorldExample: "Think of a person with a secret. The person (outer function) can tell the secret to a child (inner function). Even if the person leaves the room (finishes executing), the child still remembers the secret (accesses the outer scope). This 'memory' is the closure. You could use this to build a 'Bank Account' where the 'balance' is a private variable that can only be changed by calling 'deposit' or 'withdraw' functions provided by the closure.",
    keyPoints: [
      "Closures allow functions to 'remember' their lexical scope.",
      "An inner function always has access to variables of its outer function.",
      "Closures are created every time a function is created, at function creation time.",
      "Used to emulate private methods and variables (Encapsulation).",
      "Crucial for callbacks, event handlers, and asynchronous code.",
      "Can lead to memory leaks if not handled carefully (though rare in modern engines).",
      "The 'Module Pattern' leverages closures for clean API design.",
      "Closures maintain references to variables, not just their values."
    ],
    exercises: [
      {
        title: "Create a Counter",
        description: "Write a function 'createCounter' that returns another function. The returned function should increment and return a private counter variable.",
        hint: "Define 'count' in the outer function and return an inner function that increments it.",
        solution: "function createCounter() { let count = 0; return () => ++count; }"
      },
      {
        title: "Private Secret",
        description: "Create a function that takes a secret string and returns an object with a 'getSecret' method.",
        hint: "The secret string should not be accessible except via the method.",
        solution: "function vault(secret) { return { getSecret: () => secret }; }"
      }
    ],
    quiz: [
      {
        id: "q7-1",
        question: "What is a closure?",
        options: ["A way to close a browser tab", "A function that has access to its outer scope", "A type of loop", "A way to delete variables"],
        correctIndex: 1,
        explanation: "A closure is a function that 'remembers' its environment.",
        difficulty: "easy"
      },
      {
        id: "q7-2",
        code: "function outer() {\n  let x = 10;\n  return function inner() {\n    console.log(x);\n  };\n}\nconst fn = outer();\nfn();",
        question: "What is logged?",
        options: ["10", "undefined", "Error", "null"],
        correctIndex: 0,
        explanation: "The inner function maintains access to 'x' through a closure.",
        difficulty: "medium"
      },
      {
        id: "q7-3",
        question: "Why are closures useful for data privacy?",
        options: ["They encrypt data", "They prevent variables from being accessed directly from outside", "They make code faster", "They use less memory"],
        correctIndex: 1,
        explanation: "Variables in the outer scope are only accessible via the inner functions.",
        difficulty: "medium"
      },
      {
        id: "q7-4",
        code: "function createAdd(x) {\n  return function(y) {\n    return x + y;\n  };\n}\nconst add5 = createAdd(5);\nconsole.log(add5(3));",
        question: "What is the output?",
        options: ["5", "3", "8", "undefined"],
        correctIndex: 2,
        explanation: "add5 'remembers' that x was 5.",
        difficulty: "medium"
      },
      {
        id: "q7-5",
        question: "When is a closure created?",
        options: ["When the script starts", "When a function is defined inside another function", "When a function returns a value", "Only in strict mode"],
        correctIndex: 1,
        explanation: "Closures are a natural consequence of lexical scoping.",
        difficulty: "hard"
      },
      {
        id: "q7-6",
        code: "for (var i = 0; i < 3; i++) {\n  setTimeout(() => console.log(i), 1);\n}",
        question: "What is logged? (Classic Var Closure Trap)",
        options: ["0, 1, 2", "3, 3, 3", "undefined, undefined, undefined", "Error"],
        correctIndex: 1,
        explanation: "'var' is not block-scoped, so all callbacks share the same 'i' which ends up as 3.",
        difficulty: "hard"
      },
      {
        id: "q7-7",
        code: "for (let i = 0; i < 3; i++) {\n  setTimeout(() => console.log(i), 1);\n}",
        question: "What is logged with 'let'?",
        options: ["0, 1, 2", "3, 3, 3", "undefined, undefined, undefined", "Error"],
        correctIndex: 0,
        explanation: "'let' creates a new binding for 'i' for every iteration.",
        difficulty: "hard"
      },
      {
        id: "q7-8",
        question: "Which pattern uses closures to provide public and private members?",
        options: ["Prototype pattern", "Module pattern", "Singleton pattern", "Observer pattern"],
        correctIndex: 1,
        explanation: "The Module pattern uses closures for encapsulation.",
        difficulty: "medium"
      },
      {
        id: "q7-9",
        question: "Do closures take up memory?",
        options: ["No", "Yes, because they keep variables in scope", "Only in old browsers", "Only if they contain arrays"],
        correctIndex: 1,
        explanation: "Because variables are still referenced, they cannot be garbage collected.",
        difficulty: "medium"
      },
      {
        id: "q7-10",
        code: "function makeCounter() {\n  let count = 0;\n  return () => ++count;\n}\nconst c1 = makeCounter();\nconst c2 = makeCounter();\nc1();\nconsole.log(c1(), c2());",
        question: "What is logged?",
        options: ["1 1", "2 1", "2 2", "1 2"],
        correctIndex: 1,
        explanation: "Each call to makeCounter creates a *new* separate closure.",
        difficulty: "hard"
      },
      {
        id: "q7-11",
        question: "Can a closure access the 'arguments' object of the outer function?",
        options: ["Yes", "No", "Only if it's an arrow function", "Only if named 'args'"],
        correctIndex: 1,
        explanation: "Inner functions have their own 'arguments' unless they are arrow functions (which inherit them).",
        difficulty: "hard"
      },
      {
        id: "q7-12",
        question: "Closures are a result of which scoping rule?",
        options: ["Dynamic scoping", "Lexical scoping", "Global scoping", "Functional scoping"],
        correctIndex: 1,
        explanation: "Lexical scope means scope is determined by the physical placement of code.",
        difficulty: "medium"
      }
    ]
  },
  {
    id: "arrays",
    title: "Arrays",
    estimatedMinutes: 45,
    explanation: "Arrays are high-level, list-like objects used to store multiple values in a single variable. In JavaScript, arrays are dynamic (they can grow/shrink) and can hold mixed data types. Modern JavaScript has moved away from traditional 'for' loops for array manipulation, favoring powerful Higher-Order Methods. 'map' creates a new array by transforming every element; 'filter' creates a new array with only elements that pass a test; 'reduce' boils an array down to a single value (like a sum or an object). \n\nOther essential methods include 'find', 'some', 'every', and 'flat'. ES6 also introduced the 'Spread operator' (...) for easily copying or merging arrays, and 'Destructuring' for extracting values into variables. 'Array.from()' and 'Array.of()' provide flexible ways to create arrays from other objects. Understanding these methods is crucial for 'clean code' and efficient data processing, as they allow you to perform complex transformations with very little code.",
    realWorldExample: "Imagine a shopping cart which is an array of product objects. You use 'filter' to remove an item. You use 'map' to apply a 10% discount to all prices. You use 'reduce' to calculate the final total of all items in the cart. If you need to check if any item is 'Out of Stock', you use 'some'. If you need to verify all items are eligible for shipping, you use 'every'.",
    keyPoints: [
      "Arrays are ordered collections and zero-indexed.",
      "Higher-order methods (map, filter, reduce) are preferred for iteration.",
      "The spread operator (...) makes shallow copies and merges simple.",
      "Destructuring allows for concise variable assignment from array elements.",
      "'push/pop' (end) and 'shift/unshift' (beginning) modify arrays in place.",
      "'slice' returns a copy of a portion; 'splice' modifies the original.",
      "Arrays are objects, so 'typeof' returns 'object' (use Array.isArray).",
      "Methods like 'map' and 'filter' return new arrays (immutability)."
    ],
    exercises: [
      {
        title: "Filter and Map",
        description: "Given an array of numbers, create a new array containing the squares of only the even numbers.",
        hint: "Chain .filter() then .map().",
        solution: "nums.filter(n => n % 2 === 0).map(n => n * n);"
      },
      {
        title: "Total Value",
        description: "Use .reduce() to calculate the total price from an array of objects like {price: 10}.",
        hint: "Initialize reduce with 0.",
        solution: "items.reduce((acc, item) => acc + item.price, 0);"
      }
    ],
    quiz: [
      {
        id: "q8-1",
        question: "Which method creates a NEW array by transforming every element?",
        options: ["forEach", "map", "filter", "reduce"],
        correctIndex: 1,
        explanation: "map() returns a new array of the same length with transformed values.",
        difficulty: "easy"
      },
      {
        id: "q8-2",
        code: "const arr = [1, 2, 3];\nconst newArr = [...arr, 4];",
        question: "What is 'newArr'?",
        options: ["[1, 2, 3, 4]", "[[1, 2, 3], 4]", "[4, 1, 2, 3]", "Error"],
        correctIndex: 0,
        explanation: "The spread operator expands the elements of 'arr' into the new array.",
        difficulty: "easy"
      },
      {
        id: "q8-3",
        question: "How do you check if a variable 'x' is an array?",
        options: ["typeof x === 'array'", "x instanceof Array", "Array.isArray(x)", "Both B and C"],
        correctIndex: 3,
        explanation: "Both instanceof and Array.isArray work, though isArray is generally safer across frames.",
        difficulty: "medium"
      },
      {
        id: "q8-4",
        code: "const [a, b] = [1, 2, 3];\nconsole.log(a, b);",
        question: "What is logged?",
        options: ["1 2", "1 3", "[1, 2] 3", "Error"],
        correctIndex: 0,
        explanation: "Destructuring assigns the first and second elements to a and b.",
        difficulty: "medium"
      },
      {
        id: "q8-5",
        question: "Which method returns the first element that satisfies a condition?",
        options: ["filter", "find", "some", "every"],
        correctIndex: 1,
        explanation: "find() returns the value of the first matching element, or undefined.",
        difficulty: "easy"
      },
      {
        id: "q8-6",
        code: "const arr = [1, 2, 3];\narr.push(4);\nconsole.log(arr.length);",
        question: "What is the length?",
        options: ["2", "3", "4", "5"],
        correctIndex: 2,
        explanation: "push adds an element to the end of the array.",
        difficulty: "easy"
      },
      {
        id: "q8-7",
        question: "What does 'reduce' do?",
        options: ["Makes the array smaller", "Executes a reducer function on each element to result in a single value", "Removes duplicates", "Sorts the array"],
        correctIndex: 1,
        explanation: "Reduce is for aggregating array data into one result.",
        difficulty: "medium"
      },
      {
        id: "q8-8",
        code: "const arr = [1, [2, [3]]];\nconst flat = arr.flat(2);",
        question: "What is 'flat'?",
        options: ["[1, 2, [3]]", "[1, 2, 3]", "[1, [2, 3]]", "[[1, 2, 3]]"],
        correctIndex: 1,
        explanation: "flat(2) flattens the array up to 2 levels deep.",
        difficulty: "hard"
      },
      {
        id: "q8-9",
        question: "Which method checks if AT LEAST ONE element passes a test?",
        options: ["every", "some", "filter", "find"],
        correctIndex: 1,
        explanation: "some() returns true if any element matches.",
        difficulty: "medium"
      },
      {
        id: "q8-10",
        code: "const arr = [1, 2, 3];\nconst x = arr.pop();",
        question: "What is the value of 'x'?",
        options: ["1", "3", "[1, 2]", "undefined"],
        correctIndex: 1,
        explanation: "pop() removes and returns the last element.",
        difficulty: "medium"
      },
      {
        id: "q8-11",
        question: "What is the result of [1, 2] + [3, 4]?",
        options: ["[1, 2, 3, 4]", "'1,23,4'", "'1,2,3,4'", "Error"],
        correctIndex: 1,
        explanation: "Arrays are coerced to strings when using '+'. '1,2' + '3,4' = '1,23,4'.",
        difficulty: "hard"
      },
      {
        id: "q8-12",
        question: "Which method is best for removing an item from the middle of an array?",
        options: ["pop", "shift", "splice", "slice"],
        correctIndex: 2,
        explanation: "splice() can remove items from any index.",
        difficulty: "medium"
      },
      {
        id: "q8-13",
        question: "Does 'forEach' return a new array?",
        options: ["Yes", "No, it returns undefined", "Only if you use return", "Only in strict mode"],
        correctIndex: 1,
        explanation: "forEach is for side effects, not for producing new arrays.",
        difficulty: "medium"
      },
      {
        id: "q8-14",
        question: "What is 'Array-like object'?",
        options: ["An array with special properties", "An object with a length property and indexed elements", "A string", "A JSON object"],
        correctIndex: 1,
        explanation: "Examples include the 'arguments' object and NodeLists.",
        difficulty: "hard"
      },
      {
        id: "q8-15",
        question: "Which method is the opposite of 'split'?",
        options: ["merge", "join", "concat", "combine"],
        correctIndex: 1,
        explanation: "join() turns an array into a string.",
        difficulty: "easy"
      }
    ]
  },
  {
    id: "objects",
    title: "Objects",
    estimatedMinutes: 35,
    explanation: "Objects are the core of JavaScript's data structure. An object is a collection of related data and/or functionality, consisting of variables and functions (which are called properties and methods when they are inside objects). ES6 significantly improved object syntax with 'shorthand properties' (if key and variable name match), 'computed property names' (using square brackets for dynamic keys), and 'Method shorthand'. \n\nUseful static methods like 'Object.keys()', 'Object.values()', and 'Object.entries()' allow you to iterate over object data easily. Like arrays, objects support 'Spread' (...) for cloning and merging, and 'Destructuring' for extracting values into variables. 'Property descriptors' allow for fine-grained control over properties (like making them read-only). Understanding how to manipulate objects—adding, deleting, and updating properties—is fundamental to almost every aspect of JavaScript development, from handling API responses to managing application state.",
    realWorldExample: "Think of a 'Car' object. It has properties like 'make', 'model', and 'year'. It also has methods like 'start()' and 'drive()'. When you fetch data about a car from a database, it comes as an object. You might use destructuring to pull out the info you need: 'const { make, model } = car;'. If you want to list all specifications, you could use 'Object.entries(car)' to get an array of all key-value pairs.",
    keyPoints: [
      "Objects store data as Key-Value pairs.",
      "Property shorthand: { name } is the same as { name: name }.",
      "Computed properties: { [key]: value } allow dynamic keys.",
      "Object.assign() and Spread (...) are used for shallow copies.",
      "Destructuring allows for easy extraction of properties.",
      "'Object.freeze()' makes an object immutable.",
      "'this' inside a method usually refers to the object itself.",
      "Keys are always strings or symbols."
    ],
    exercises: [
      {
        title: "Object Creation",
        description: "Create an object 'user' with name and age. Use destructuring to extract them into variables.",
        hint: "const { name, age } = user;",
        solution: "const user = { name: 'Alice', age: 25 }; const { name, age } = user;"
      },
      {
        title: "Dynamic Key",
        description: "Write a function that takes a key and a value and returns an object with that pair.",
        hint: "Use square brackets for the key.",
        solution: "const createObj = (k, v) => ({ [k]: v });"
      }
    ],
    quiz: [
      {
        id: "q9-1",
        question: "How do you access the 'name' property of 'obj'?",
        options: ["obj.name", "obj['name']", "Both A and B", "obj->name"],
        correctIndex: 2,
        explanation: "Both dot notation and bracket notation are valid.",
        difficulty: "easy"
      },
      {
        id: "q9-2",
        question: "What does 'Object.keys(obj)' return?",
        options: ["A string of keys", "An array of property names", "An array of values", "The object itself"],
        correctIndex: 1,
        explanation: "It returns an array of the object's own enumerable string-keyed property names.",
        difficulty: "medium"
      },
      {
        id: "q9-3",
        question: "How do you merge 'obj1' and 'obj2' into a new object?",
        options: ["obj1 + obj2", "{...obj1, ...obj2}", "Object.combine(obj1, obj2)", "obj1.merge(obj2)"],
        correctIndex: 1,
        explanation: "The spread operator is the modern way to merge objects.",
        difficulty: "easy"
      },
      {
        id: "q9-4",
        question: "What is property shorthand?",
        options: ["Writing keys in lowercase", "Omitting the value if it matches the variable name", "Using arrows for methods", "Using fewer than 3 properties"],
        correctIndex: 1,
        explanation: "const user = { name }; is shorthand for { name: name };",
        difficulty: "medium"
      },
      {
        id: "q9-5",
        question: "What does 'Object.freeze()' do?",
        options: ["Saves the object to disk", "Prevents any changes to the object", "Makes the object faster", "Deletes all properties"],
        correctIndex: 1,
        explanation: "A frozen object cannot have properties added, removed, or changed.",
        difficulty: "medium"
      },
      {
        id: "q9-6",
        question: "Can an object key be a number?",
        options: ["Yes", "No", "Only if it is positive", "Only in strict mode"],
        correctIndex: 0,
        explanation: "Yes, but it will be implicitly converted to a string.",
        difficulty: "hard"
      },
      {
        id: "q9-7",
        question: "What is 'destructuring'?",
        options: ["Deleting an object", "Breaking an object into pieces", "Extracting values into variables", "A way to hide properties"],
        correctIndex: 2,
        explanation: "Destructuring is a convenient way to unpack values.",
        difficulty: "easy"
      },
      {
        id: "q9-8",
        question: "How do you check if 'key' exists in 'obj'?",
        options: ["obj.has(key)", "key in obj", "obj.contains(key)", "obj == key"],
        correctIndex: 1,
        explanation: "The 'in' operator checks if a property exists in the object or its prototype chain.",
        difficulty: "medium"
      },
      {
        id: "q9-9",
        question: "What is 'Object.entries()'?",
        options: ["A list of all users", "An array of [key, value] pairs", "A way to enter data", "A type of loop"],
        correctIndex: 1,
        explanation: "It turns an object into an array of arrays, useful for iteration.",
        difficulty: "hard"
      },
      {
        id: "q9-10",
        question: "What happens if you use a non-existent property? (e.g., obj.missing)",
        options: ["Throws an error", "Returns null", "Returns undefined", "Returns 0"],
        correctIndex: 2,
        explanation: "Accessing non-existent properties returns 'undefined'.",
        difficulty: "easy"
      },
      {
        id: "q9-11",
        question: "What is 'Object.assign' used for?",
        options: ["Changing the name of an object", "Copying properties from one or more source objects to a target object", "Comparing two objects", "Deleting an object"],
        correctIndex: 1,
        explanation: "It's an older way to clone or merge objects.",
        difficulty: "medium"
      },
      {
        id: "q9-12",
        question: "Are objects passed by value or by reference?",
        options: ["Value", "Reference", "Both", "Neither"],
        correctIndex: 1,
        explanation: "Assigning an object to a new variable creates a reference to the original object.",
        difficulty: "hard"
      }
    ]
  },
  {
    id: "prototypes",
    title: "Prototypes & Inheritance",
    estimatedMinutes: 40,
    explanation: "JavaScript is a prototype-based language. This means that objects can inherit properties and methods from other objects. Every JavaScript object has a private property which holds a link to another object called its 'prototype'. That prototype object has a prototype of its own, and so on until an object is reached with null as its prototype. This is known as the 'prototype chain'. \n\nWhen you try to access a property on an object, JavaScript first looks at the object itself. If it doesn't find it, it looks at the prototype, then the prototype's prototype, and so on. This is how methods like '.toString()' are available on almost all objects—they are inherited from 'Object.prototype'. You can create objects with a specific prototype using 'Object.create()'. Constructor functions and the newer 'class' syntax (which is syntactic sugar over prototypes) are used to create blueprints for objects. Understanding prototypes is key to understanding how inheritance and memory efficiency (sharing methods via prototypes instead of copying them to every instance) work in JavaScript.",
    realWorldExample: "Imagine a hierarchy of animals. You have a 'Generic Animal' object that has a 'breathe' method. You create a 'Dog' object that has 'Generic Animal' as its prototype. 'Dog' adds a 'bark' method. When you create a specific dog like 'Buddy', it can 'bark' because it's a dog, and 'breathe' because it's an animal. It doesn't need its own copy of the 'breathe' function; it just 'asks' its prototype chain for it.",
    keyPoints: [
      "Prototypes are the mechanism for inheritance in JavaScript.",
      "The prototype chain is searched when a property is accessed.",
      "Object.prototype is at the top of the chain for most objects.",
      "Constructor functions use the 'new' keyword to create instances.",
      "Methods defined on .prototype are shared among all instances.",
      "Object.create(proto) creates a new object with the specified prototype.",
      "__proto__ (deprecated) and Object.getPrototypeOf() access prototypes.",
      "instanceof checks if an object is an instance of a constructor."
    ],
    exercises: [
      {
        title: "Manual Inheritance",
        description: "Create an object 'animal' with a 'move' method. Create another object 'bird' using Object.create(animal) and add a 'fly' method.",
        hint: "Object.create(animal) sets animal as the prototype.",
        solution: "const animal = { move: () => {} }; const bird = Object.create(animal); bird.fly = () => {};"
      },
      {
        title: "Constructor Function",
        description: "Write a constructor function 'Person' that takes a 'name' and adds it to 'this'. Add a 'greet' method to 'Person.prototype'.",
        hint: "Don't add the method inside the constructor function itself.",
        solution: "function Person(name) { this.name = name; } Person.prototype.greet = function() { return 'Hi ' + this.name; };"
      }
    ],
    quiz: [
      {
        id: "q10-1",
        question: "What is the prototype of a plain object created with '{}'?",
        options: ["null", "Object.prototype", "Array.prototype", "Function.prototype"],
        correctIndex: 1,
        explanation: "All standard objects inherit from Object.prototype.",
        difficulty: "medium"
      },
      {
        id: "q10-2",
        question: "How do you create an object that has NO prototype?",
        options: ["Object.create(null)", "{}", "new Object()", "Object.clear()"],
        correctIndex: 0,
        explanation: "Object.create(null) creates a truly empty object without even toString().",
        difficulty: "hard"
      },
      {
        id: "q10-3",
        question: "What happens if a property is not found on an object?",
        options: ["Throws an error", "Returns null", "JavaScript looks up the prototype chain", "It creates the property"],
        correctIndex: 2,
        explanation: "JS will search prototypes until it finds the property or reaches null.",
        difficulty: "easy"
      },
      {
        id: "q10-4",
        question: "What does the 'new' keyword do?",
        options: ["Creates a new variable", "Creates a new object and binds 'this' to it", "Starts a new script", "Deletes the old object"],
        correctIndex: 1,
        explanation: "The 'new' keyword is used with constructor functions to create instances.",
        difficulty: "medium"
      },
      {
        id: "q10-5",
        question: "Where should methods be defined for memory efficiency in a constructor pattern?",
        options: ["Inside the constructor", "On the constructor's prototype", "In a global variable", "Nowhere"],
        correctIndex: 1,
        explanation: "Defining methods on the prototype means only one copy exists in memory.",
        difficulty: "medium"
      },
      {
        id: "q10-6",
        question: "What is 'instanceof' used for?",
        options: ["Checking if a variable is an object", "Checking if an object's prototype chain contains a constructor's prototype", "Comparing two objects", "Checking the length of an object"],
        correctIndex: 1,
        explanation: "It checks the inheritance relationship.",
        difficulty: "medium"
      },
      {
        id: "q10-7",
        question: "Can you change the prototype of an existing object?",
        options: ["No", "Yes, using Object.setPrototypeOf()", "Only in strict mode", "Only during creation"],
        correctIndex: 1,
        explanation: "While possible, it is generally discouraged for performance reasons.",
        difficulty: "hard"
      },
      {
        id: "q10-8",
        question: "What does 'hasOwnProperty' do?",
        options: ["Checks if a property exists anywhere in the chain", "Checks if a property exists on the object itself (not inherited)", "Creates a new property", "Deletes a property"],
        correctIndex: 1,
        explanation: "It ignores inherited properties from the prototype chain.",
        difficulty: "medium"
      },
      {
        id: "q10-9",
        question: "What is the __proto__ property?",
        options: ["A secret variable", "A way to access an object's prototype (deprecated in favor of GetPrototypeOf)", "The main parent of all objects", "A type of loop"],
        correctIndex: 1,
        explanation: "It's a legacy property for accessing prototypes.",
        difficulty: "medium"
      },
      {
        id: "q10-10",
        question: "Which object is at the very end of every prototype chain?",
        options: ["Object", "null", "undefined", "window"],
        correctIndex: 1,
        explanation: "The chain always ends at null.",
        difficulty: "hard"
      },
      {
        id: "q10-11",
        question: "Is JavaScript's 'class' keyword a new inheritance model?",
        options: ["Yes", "No, it is syntactic sugar over prototypes", "It's only for CSS", "It's for static typing"],
        correctIndex: 1,
        explanation: "Classes in JS still use prototypes under the hood.",
        difficulty: "easy"
      },
      {
        id: "q10-12",
        question: "What is 'constructor' property on a prototype?",
        options: ["A function that creates the prototype", "A reference back to the function that created the instance", "A keyword for building", "Nothing"],
        correctIndex: 1,
        explanation: "Every prototype has a constructor property pointing back to the constructor function.",
        difficulty: "hard"
      }
    ]
  }
];
