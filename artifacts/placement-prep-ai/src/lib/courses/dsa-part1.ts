import type { Topic } from "./types";

export const dsaPart1Topics: Topic[] = [
  {
    id: "arrays-strings",
    title: "Arrays & Strings",
    estimatedMinutes: 45,
    explanation: "Arrays and Strings are the most fundamental data structures in computer science. An array is a collection of elements stored in contiguous memory locations, allowing for constant-time (O(1)) access by index. In most modern languages, arrays can be dynamic, resizing themselves as needed. Strings are essentially arrays of characters, though they are often immutable (as in Java, Python, and JavaScript), meaning any 'modification' actually creates a new string. Understanding how to manipulate these structures is crucial for solving a wide variety of algorithmic problems.\n\nKey operations include traversal, insertion, deletion, and searching. For arrays, accessing an element is O(1), while inserting or deleting at an arbitrary index is O(n) because other elements must be shifted. For strings, common tasks include pattern matching, reversals, and checking for anagrams or palindromes. Mastering techniques like the 'Two Pointers' or 'Sliding Window' is often essential for optimizing array and string problems from O(n²) to O(n). These structures form the backbone of more complex data types like Hash Tables and Heaps.",
    realWorldExample: "Think of a spreadsheet where each row is an index in an array. Accessing row 500 is instantaneous. If you need to insert a new row at position 5, you have to move every row below it down by one. A string is like a sentence where each letter is an element; to check if a word is a palindrome, you compare characters from both ends moving towards the middle.",
    keyPoints: [
      "Arrays store elements in contiguous memory for O(1) random access.",
      "Strings are often immutable sequences of characters.",
      "Insertion and deletion in arrays generally take O(n) time.",
      "Two pointers and sliding window are key optimization techniques.",
      "Prefix sums can help solve range query problems in O(1) after O(n) preprocessing.",
      "Space complexity for an array of size n is O(n).",
      "Strings and arrays are often interchangeable in algorithmic logic."
    ],
    exercises: [
      {
        title: "Array Reverse",
        description: "Write a function to reverse an array in-place without using built-in reverse methods.",
        hint: "Use two pointers, one at the start and one at the end, and swap them as they move towards each other.",
        solution: "function reverse(arr) { let left = 0, right = arr.length - 1; while(left < right) { [arr[left], arr[right]] = [arr[right], arr[left]]; left++; right--; } return arr; }"
      },
      {
        title: "Max Subarray Sum",
        description: "Find the maximum sum of a contiguous subarray of size k.",
        hint: "Use the sliding window technique: keep track of the current window sum and update it by adding the next element and removing the first.",
        solution: "function maxSubSum(arr, k) { let maxSum = 0, windowSum = 0; for(let i=0; i<k; i++) windowSum += arr[i]; maxSum = windowSum; for(let i=k; i<arr.length; i++) { windowSum += arr[i] - arr[i-k]; maxSum = Math.max(maxSum, windowSum); } return maxSum; }"
      }
    ],
    quiz: [
      {
        id: "dsa1-q1",
        question: "What is the time complexity of accessing an element in an array by its index?",
        options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
        correctIndex: 0,
        explanation: "Arrays provide constant time access because memory is contiguous and the address can be calculated directly.",
        difficulty: "easy"
      },
      {
        id: "dsa1-q2",
        question: "What happens to the remaining elements when an element is deleted from the middle of an array?",
        options: ["They stay in place", "They are shifted to fill the gap", "The gap is filled with null", "The array is automatically resized"],
        correctIndex: 1,
        explanation: "To maintain contiguity, elements following the deleted one must be shifted left, taking O(n) time.",
        difficulty: "easy"
      },
      {
        id: "dsa1-q3",
        question: "Which technique is most efficient for finding a pair of elements that sum to a target in a sorted array?",
        options: ["Nested Loops", "Two Pointers", "Binary Search on every element", "Hash Map"],
        correctIndex: 1,
        explanation: "Two pointers can find the pair in O(n) time and O(1) space if the array is already sorted.",
        difficulty: "medium"
      },
      {
        id: "dsa1-q4",
        question: "What is the result of the following pseudocode?\n\nlet str = 'hello'\nstr[0] = 'j'\nprint(str)",
        options: ["jello", "hello", "Error", "undefined"],
        correctIndex: 1,
        explanation: "In many languages like JavaScript, strings are immutable. Direct index assignment fails silently or throws an error, but the string remains 'hello'.",
        difficulty: "medium"
      },
      {
        id: "dsa1-q5",
        question: "If an array has a capacity of 10 and you want to insert an element at the beginning, how many elements must be shifted?",
        options: ["0", "1", "10", "All existing elements"],
        correctIndex: 3,
        explanation: "Every existing element must move one position to the right to make room at index 0.",
        difficulty: "easy"
      },
      {
        id: "dsa1-q6",
        question: "What is the space complexity of creating a new string by reversing an existing string of length n?",
        options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
        correctIndex: 2,
        explanation: "A new string of length n requires O(n) additional space.",
        difficulty: "easy"
      },
      {
        id: "dsa1-q7",
        question: "Which of the following is a disadvantage of arrays?",
        options: ["Fast lookup", "Fixed size (in static arrays)", "Cache friendliness", "Memory efficiency"],
        correctIndex: 1,
        explanation: "Static arrays have a fixed size determined at creation, which can lead to overflow or wasted space.",
        difficulty: "medium"
      },
      {
        id: "dsa1-q8",
        question: "In the sliding window technique, if the window size is constant, what is the complexity of moving the window by one position?",
        options: ["O(1)", "O(k)", "O(n)", "O(log n)"],
        correctIndex: 0,
        explanation: "You only add one new element and subtract one old element, which is constant time.",
        difficulty: "medium"
      },
      {
        id: "dsa1-q9",
        question: "What is an 'Anagram'?",
        options: ["A word that reads the same backwards", "A word formed by rearranging letters of another", "A sequence of unique characters", "A string within another string"],
        correctIndex: 1,
        explanation: "An anagram uses the exact same characters as another word but in a different order.",
        difficulty: "easy"
      },
      {
        id: "dsa1-q10",
        question: "What is the time complexity of the most efficient algorithm to check if a string is a palindrome?",
        options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
        correctIndex: 2,
        explanation: "You need to check each character at most once, resulting in O(n) time.",
        difficulty: "medium"
      },
      {
        id: "dsa1-q11",
        question: "Which approach uses O(n) space to find the first non-repeating character in a string?",
        options: ["Nested Loops", "Frequency Hash Map", "Sorting", "Two Pointers"],
        correctIndex: 1,
        explanation: "Storing character counts in a hash map takes O(n) space but allows finding the result in O(n) time.",
        difficulty: "hard"
      },
      {
        id: "dsa1-q12",
        question: "What is 'String Interning'?",
        options: ["Converting a string to an array", "Storing only one copy of each distinct string value", "Encrypted string storage", "The process of joining strings"],
        correctIndex: 1,
        explanation: "It is a method of storing only one copy of each distinct string value to save memory and improve comparison speed.",
        difficulty: "hard"
      }
    ]
  },
  {
    id: "linked-lists",
    title: "Linked Lists",
    estimatedMinutes: 40,
    explanation: "A Linked List is a linear data structure where elements, called nodes, are not stored in contiguous memory. Instead, each node contains a data field and a reference (or link) to the next node in the sequence. This structure allows for efficient insertion and deletion of elements at any position, as you only need to update pointers rather than shifting elements. However, linked lists do not support random access; to reach the n-th node, you must traverse the list from the head, resulting in O(n) access time.\n\nThere are several types of linked lists: Singly Linked Lists (one-way pointers), Doubly Linked Lists (pointers to both next and previous nodes), and Circular Linked Lists (the last node points back to the head). Linked lists are particularly useful when you don't know the number of elements in advance or when you need frequent insertions/deletions at the beginning or end. They are the foundation for more complex structures like Stacks, Queues, and even some types of Graphs.",
    realWorldExample: "A train is a perfect analogy for a linked list. Each carriage (node) is connected to the next. To add a new carriage in the middle, you just unhook one connection and hook it to the new carriage. To find the 10th carriage, you have to walk through the first nine carriages starting from the engine (head).",
    keyPoints: [
      "Nodes consist of data and a 'next' pointer.",
      "O(1) insertion and deletion at the head.",
      "O(n) time for random access or searching.",
      "Dynamic size — grows and shrinks as needed.",
      "No memory wastage for unused capacity, but extra memory for pointers.",
      "Doubly linked lists allow bi-directional traversal.",
      "Circular lists are useful for round-robin scheduling."
    ],
    exercises: [
      {
        title: "Detect Cycle",
        description: "Implement Floyd's Cycle-Finding Algorithm (Hare and Tortoise) to detect if a linked list has a cycle.",
        hint: "Use two pointers moving at different speeds. If they ever meet, there is a cycle.",
        solution: "function hasCycle(head) { let slow = head, fast = head; while(fast && fast.next) { slow = slow.next; fast = fast.next.next; if(slow === fast) return true; } return false; }"
      },
      {
        title: "Remove N-th Node from End",
        description: "Remove the n-th node from the end of a singly linked list in one pass.",
        hint: "Use two pointers separated by n nodes. When the fast pointer reaches the end, the slow pointer will be at the node before the target.",
        solution: "function removeNth(head, n) { let dummy = {next: head}, slow = dummy, fast = dummy; for(let i=0; i<=n; i++) fast = fast.next; while(fast) { slow = slow.next; fast = fast.next; } slow.next = slow.next.next; return dummy.next; }"
      }
    ],
    quiz: [
      {
        id: "dsa2-q1",
        question: "What is the time complexity to insert a new node at the beginning of a Singly Linked List?",
        options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
        correctIndex: 0,
        explanation: "You only need to update the new node's next pointer and the head pointer, which is independent of the list size.",
        difficulty: "easy"
      },
      {
        id: "dsa2-q2",
        question: "What is a major disadvantage of Linked Lists compared to Arrays?",
        options: ["Slower insertion at the head", "Fixed size", "No random access", "High memory wastage for data"],
        correctIndex: 2,
        explanation: "To access a node at index i, you must traverse all preceding nodes (O(i)), whereas arrays offer O(1) access.",
        difficulty: "easy"
      },
      {
        id: "dsa2-q3",
        question: "In a Doubly Linked List, how many pointers does each node (except head/tail) maintain?",
        options: ["1", "2", "3", "None"],
        correctIndex: 1,
        explanation: "Each node has a 'next' pointer and a 'previous' pointer.",
        difficulty: "easy"
      },
      {
        id: "dsa2-q4",
        question: "What does the following pseudocode do?\n\ncurr = head\nwhile curr.next != null:\n    curr = curr.next\ncurr.next = newNode",
        options: ["Inserts at the head", "Inserts at the tail", "Deletes the head", "Reverses the list"],
        correctIndex: 1,
        explanation: "It traverses the entire list to find the last node and attaches the new node to it.",
        difficulty: "medium"
      },
      {
        id: "dsa2-q5",
        question: "What is the time complexity of searching for an element in an unsorted Linked List of size n?",
        options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
        correctIndex: 2,
        explanation: "In the worst case, you have to check every node in the list.",
        difficulty: "easy"
      },
      {
        id: "dsa2-q6",
        question: "Which of the following uses the most memory per element, assuming data size is the same?",
        options: ["Singly Linked List", "Doubly Linked List", "Array", "Circular Singly Linked List"],
        correctIndex: 1,
        explanation: "A doubly linked list node stores two pointers (next and prev), whereas singly linked list nodes store one, and arrays store none.",
        difficulty: "medium"
      },
      {
        id: "dsa2-q7",
        question: "How do you detect a cycle in a linked list with O(1) space?",
        options: ["Using a Hash Set", "Floyd's Cycle-Finding Algorithm", "Adding a 'visited' flag to nodes", "Recursion"],
        correctIndex: 1,
        explanation: "Floyd's algorithm uses only two pointers, achieving O(1) space complexity.",
        difficulty: "medium"
      },
      {
        id: "dsa2-q8",
        question: "In a Circular Linked List, what does the 'next' pointer of the last node point to?",
        options: ["null", "The head node", "The second node", "itself"],
        correctIndex: 1,
        explanation: "The tail points back to the head to form a circle.",
        difficulty: "easy"
      },
      {
        id: "dsa2-q9",
        question: "To delete a node 'curr' in a Singly Linked List when you only have a reference to 'curr' (not the previous node), what is a common trick?",
        options: ["Traverse from head to find previous", "Copy data from curr.next to curr and delete curr.next", "It is impossible", "Set curr to null"],
        correctIndex: 1,
        explanation: "This trick allows O(1) 'deletion' by effectively shifting the content of the next node up and removing the next node instead.",
        difficulty: "hard"
      },
      {
        id: "dsa2-q10",
        question: "What is the primary benefit of using a 'Dummy Head' node?",
        options: ["Saves memory", "Speeds up search", "Simplifies edge cases like inserting/deleting at the head", "Makes the list circular"],
        correctIndex: 2,
        explanation: "It eliminates the need for special checks when the list is empty or when operations affect the first node.",
        difficulty: "medium"
      },
      {
        id: "dsa2-q11",
        question: "What is the time complexity to reverse a singly linked list of size n?",
        options: ["O(log n)", "O(n)", "O(n²)", "O(1)"],
        correctIndex: 1,
        explanation: "You visit each node exactly once to flip its pointer.",
        difficulty: "medium"
      },
      {
        id: "dsa2-q12",
        question: "What is the space complexity of a recursive linked list traversal?",
        options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
        correctIndex: 2,
        explanation: "Each node in the list adds a frame to the call stack, resulting in O(n) space.",
        difficulty: "hard"
      }
    ]
  },
  {
    id: "stacks",
    title: "Stacks",
    estimatedMinutes: 30,
    explanation: "A Stack is a linear data structure that follows the Last-In, First-Out (LIFO) principle. Imagine a stack of plates: the last plate you put on top is the first one you take off. Stacks support two main operations: 'push' (adding an element to the top) and 'pop' (removing the top element). A third common operation, 'peek' or 'top', allows you to see the top element without removing it. All these operations occur in constant time, O(1).\n\nStacks are used extensively in computing for managing function calls (the 'call stack'), undo mechanisms in software, and expression evaluation (like converting infix to postfix). They can be implemented using either arrays or linked lists. In an array-based implementation, the stack might have a fixed capacity, whereas a linked list implementation can grow dynamically. Understanding stacks is vital for implementing depth-first searches and many recursive algorithms.",
    realWorldExample: "The 'Back' button in your web browser uses a stack. Each page you visit is pushed onto the stack. When you click 'Back', the current page is popped off, and you are shown the page that was underneath it.",
    keyPoints: [
      "Follows Last-In, First-Out (LIFO) principle.",
      "O(1) time for push, pop, and peek.",
      "Used for recursion and function call management.",
      "Essential for parenthesis matching and expression parsing.",
      "Can be implemented using Arrays or Linked Lists.",
      "Overflow occurs when pushing to a full stack (in fixed-size implementations).",
      "Underflow occurs when popping from an empty stack."
    ],
    exercises: [
      {
        title: "Valid Parentheses",
        description: "Given a string containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid.",
        hint: "Use a stack. Push opening brackets and when you see a closing bracket, check if it matches the top of the stack.",
        solution: "function isValid(s) { const stack = []; const map = {')':'(', '}':'{', ']':'['}; for(let char of s) { if(map[char]) { if(stack.pop() !== map[char]) return false; } else stack.push(char); } return stack.length === 0; }"
      },
      {
        title: "Min Stack",
        description: "Design a stack that supports push, pop, top, and retrieving the minimum element in constant time.",
        hint: "Use a second 'auxiliary' stack to keep track of the minimum values at each state of the main stack.",
        solution: "class MinStack { constructor() { this.stack = []; this.minStack = []; } push(val) { this.stack.push(val); if(!this.minStack.length || val <= this.minStack[this.minStack.length-1]) this.minStack.push(val); } pop() { const val = this.stack.pop(); if(val === this.minStack[this.minStack.length-1]) this.minStack.pop(); } }"
      }
    ],
    quiz: [
      {
        id: "dsa3-q1",
        question: "Which principle does a Stack follow?",
        options: ["FIFO", "LIFO", "LILO", "None of these"],
        correctIndex: 1,
        explanation: "Stacks are Last-In, First-Out.",
        difficulty: "easy"
      },
      {
        id: "dsa3-q2",
        question: "What is the time complexity of the 'peek' operation?",
        options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
        correctIndex: 0,
        explanation: "Peeking simply accesses the top element, which is constant time.",
        difficulty: "easy"
      },
      {
        id: "dsa3-q3",
        question: "Which of these is NOT a typical application of a stack?",
        options: ["Function calls", "Undo mechanism", "Job scheduling (First-come-first-serve)", "Expression evaluation"],
        correctIndex: 2,
        explanation: "Job scheduling usually follows FIFO and uses a Queue, not a Stack.",
        difficulty: "easy"
      },
      {
        id: "dsa3-q4",
        question: "What is 'Stack Overflow'?",
        options: ["When the stack is empty and you pop", "When the stack is full and you push", "A website for developers", "A memory leak in the stack"],
        correctIndex: 1,
        explanation: "Attempting to add an element to a stack that has reached its maximum capacity leads to overflow.",
        difficulty: "easy"
      },
      {
        id: "dsa3-q5",
        question: "If you push elements A, B, C into a stack in that order, what is the order of elements when popped?",
        options: ["A, B, C", "C, B, A", "B, A, C", "C, A, B"],
        correctIndex: 1,
        explanation: "The last element pushed (C) is the first one popped, followed by B then A.",
        difficulty: "easy"
      },
      {
        id: "dsa3-q6",
        question: "In an array-based implementation of a stack, what does the 'top' variable typically represent?",
        options: ["The size of the array", "The index of the last added element", "The capacity of the stack", "The first element of the array"],
        correctIndex: 1,
        explanation: "The 'top' index tracks where the last element was inserted to allow O(1) access.",
        difficulty: "medium"
      },
      {
        id: "dsa3-q7",
        question: "Which data structure is best suited for reversing a string?",
        options: ["Queue", "Stack", "Linked List", "Tree"],
        correctIndex: 1,
        explanation: "Pushing all characters onto a stack and then popping them results in the string being reversed.",
        difficulty: "medium"
      },
      {
        id: "dsa3-q8",
        question: "What is the postfix (Reverse Polish) expression for: (A + B) * C?",
        options: ["AB+C*", "ABC+*", "+AB*C", "A+BC*"],
        correctIndex: 0,
        explanation: "Parentheses are resolved first (AB+), then the result is multiplied by C (AB+C*).",
        difficulty: "hard"
      },
      {
        id: "dsa3-q9",
        question: "Which stack operation is used to check if the stack has any elements?",
        options: ["push", "pop", "isEmpty", "isFull"],
        correctIndex: 2,
        explanation: "'isEmpty' returns a boolean indicating if the stack is empty.",
        difficulty: "easy"
      },
      {
        id: "dsa3-q10",
        question: "Can a stack be implemented using two queues?",
        options: ["Yes", "No", "Only if queues are circular", "Only if queues are priority queues"],
        correctIndex: 0,
        explanation: "Yes, you can simulate stack behavior with two queues, though it makes some operations O(n).",
        difficulty: "hard"
      }
    ]
  },
  {
    id: "queues",
    title: "Queues",
    estimatedMinutes: 30,
    explanation: "A Queue is a linear data structure that follows the First-In, First-Out (FIFO) principle. This is exactly like a real-life queue (line) at a grocery store: the first person to join the line is the first one to be served. Queues support two primary operations: 'enqueue' (adding an element to the back) and 'dequeue' (removing the element from the front). Other operations include 'front' (looking at the first element) and 'rear' (looking at the last element).\n\nStandard queues have O(1) time complexity for both enqueue and dequeue operations. They are essential in scenarios like task scheduling, handling asynchronous data (like IO buffers), and Breadth-First Search (BFS) in trees and graphs. Variations include Circular Queues (where the last position connects back to the first), Deques (Double-Ended Queues, allowing insertion/deletion at both ends), and Priority Queues (where each element has a priority).",
    realWorldExample: "A printer queue handles documents in the order they were sent. If three people send documents to the printer, the one who sent it first gets their paper printed first. Another example is a call center system that places callers 'on hold' until an operator is free.",
    keyPoints: [
      "Follows First-In, First-Out (FIFO) principle.",
      "O(1) time for enqueue and dequeue.",
      "Essential for Breadth-First Search (BFS).",
      "Used in asynchronous data handling and task buffers.",
      "Circular queues prevent space wastage in array-based implementations.",
      "Deques (Double-Ended Queues) allow O(1) operations at both ends.",
      "Priority Queues process elements based on importance, not just order."
    ],
    exercises: [
      {
        title: "Queue using Stacks",
        description: "Implement a FIFO queue using two stacks.",
        hint: "Use one stack for enqueuing. For dequeuing, if the second stack is empty, move all elements from the first stack to the second (this reverses their order).",
        solution: "class Queue { constructor() { this.s1 = []; this.s2 = []; } enqueue(x) { this.s1.push(x); } dequeue() { if(!this.s2.length) while(this.s1.length) this.s2.push(this.s1.pop()); return this.s2.pop(); } }"
      },
      {
        title: "Circular Queue",
        description: "Implement a circular queue with a fixed size k.",
        hint: "Use an array and two pointers (head and tail). Use the modulo operator to wrap indices around.",
        solution: "class MyCircularQueue { constructor(k) { this.queue = new Array(k); this.head = -1; this.tail = -1; this.size = k; } enQueue(val) { if(this.isFull()) return false; if(this.isEmpty()) this.head = 0; this.tail = (this.tail + 1) % this.size; this.queue[this.tail] = val; return true; } }"
      }
    ],
    quiz: [
      {
        id: "dsa4-q1",
        question: "Which principle does a Queue follow?",
        options: ["FIFO", "LIFO", "LILO", "None of these"],
        correctIndex: 0,
        explanation: "Queues are First-In, First-Out.",
        difficulty: "easy"
      },
      {
        id: "dsa4-q2",
        question: "What is the time complexity of the 'dequeue' operation in a properly implemented queue?",
        options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
        correctIndex: 0,
        explanation: "Removing from the front of the queue takes constant time.",
        difficulty: "easy"
      },
      {
        id: "dsa4-q3",
        question: "Which algorithm heavily relies on a Queue?",
        options: ["Depth First Search (DFS)", "Breadth First Search (BFS)", "Binary Search", "Quick Sort"],
        correctIndex: 1,
        explanation: "BFS uses a queue to keep track of nodes to visit level by level.",
        difficulty: "medium"
      },
      {
        id: "dsa4-q4",
        question: "What is the primary advantage of a Circular Queue over a simple Array-based Queue?",
        options: ["It is faster", "It avoids 'wasted' empty spaces at the front of the array", "It can store more elements than the array size", "It is easier to implement"],
        correctIndex: 1,
        explanation: "In a simple array queue, dequeueing leaves empty spots that can't be reused. Circular queues reuse those spots.",
        difficulty: "medium"
      },
      {
        id: "dsa4-q5",
        question: "Which data structure allows adding and removing elements from both ends?",
        options: ["Stack", "Queue", "Deque", "Priority Queue"],
        correctIndex: 2,
        explanation: "A Deque (Double-Ended Queue) supports operations at both the front and the rear.",
        difficulty: "easy"
      },
      {
        id: "dsa4-q6",
        question: "In a Priority Queue, which element is removed first?",
        options: ["The one that was added first", "The one that was added last", "The one with the highest priority", "A random element"],
        correctIndex: 2,
        explanation: "Priority Queues order elements based on a priority value rather than arrival time.",
        difficulty: "easy"
      },
      {
        id: "dsa4-q7",
        question: "What happens if you try to dequeue from an empty queue?",
        options: ["Overflow", "Underflow", "It returns the last element", "It waits for an element"],
        correctIndex: 1,
        explanation: "Operating on an empty structure results in an Underflow error.",
        difficulty: "easy"
      },
      {
        id: "dsa4-q8",
        question: "How many stacks are needed to implement a queue efficiently?",
        options: ["1", "2", "3", "Not possible"],
        correctIndex: 1,
        explanation: "Two stacks can implement a queue by reversing elements during the dequeue process.",
        difficulty: "medium"
      },
      {
        id: "dsa4-q9",
        question: "What is a 'Buffer'?",
        options: ["A type of stack", "A temporary storage area often implemented as a queue", "A slow algorithm", "A memory leak"],
        correctIndex: 1,
        explanation: "Buffers often use queues to manage data flow between processes moving at different speeds.",
        difficulty: "medium"
      },
      {
        id: "dsa4-q10",
        question: "Which of these is used to implement a Priority Queue most efficiently?",
        options: ["Sorted Array", "Unsorted Array", "Heap", "Linked List"],
        correctIndex: 2,
        explanation: "Binary Heaps allow both insertion and deletion of the highest priority element in O(log n) time.",
        difficulty: "hard"
      }
    ]
  },
  {
    id: "hash-tables",
    title: "Hash Tables",
    estimatedMinutes: 45,
    explanation: "A Hash Table (or Hash Map) is a data structure that maps keys to values using a 'hash function'. It is designed to provide ultra-fast (ideally constant time O(1)) searching, insertion, and deletion. The hash function takes a key and computes an index into an array of buckets or slots, from which the desired value can be found. \n\nBecause different keys might hash to the same index, a 'collision' occurs. Handling collisions is a key part of hash table design. Common strategies include 'Chaining' (using a linked list at each bucket) and 'Open Addressing' (searching for the next available slot). The performance of a hash table depends heavily on the hash function's quality and the 'Load Factor' (the ratio of elements to the table size). While the average case is O(1), the worst case can be O(n) if many keys collide. Hash tables are the secret sauce behind many high-performance systems, including databases and caches.",
    realWorldExample: "A library's index system is like a hash table. You take a book's category (the key), and the system gives you a specific shelf number (the index). Instead of checking every book in the library, you go straight to the shelf. If two categories share a shelf (a collision), you might have to look through a few books on that shelf (chaining).",
    keyPoints: [
      "Maps keys to values using a hash function.",
      "Average time complexity of O(1) for search, insert, and delete.",
      "Collisions occur when different keys hash to the same index.",
      "Chaining handles collisions using linked lists at buckets.",
      "Open Addressing finds alternative empty slots within the array.",
      "Load factor affects performance; resizing is necessary when it gets too high.",
      "Hashing must be deterministic: same key always gives same hash."
    ],
    exercises: [
      {
        title: "Two Sum",
        description: "Given an array of integers and a target, return indices of the two numbers such that they add up to the target.",
        hint: "Use a hash map to store each number and its index. For each number, check if 'target - number' exists in the map.",
        solution: "function twoSum(nums, target) { const map = new Map(); for(let i=0; i<nums.length; i++) { let diff = target - nums[i]; if(map.has(diff)) return [map.get(diff), i]; map.set(nums[i], i); } }"
      },
      {
        title: "First Unique Character",
        description: "Find the index of the first non-repeating character in a string.",
        hint: "First, build a frequency map of all characters. Then, iterate through the string again and return the index of the first character with a count of 1.",
        solution: "function firstUniqChar(s) { const map = {}; for(let char of s) map[char] = (map[char] || 0) + 1; for(let i=0; i<s.length; i++) { if(map[s[i]] === 1) return i; } return -1; }"
      }
    ],
    quiz: [
      {
        id: "dsa5-q1",
        question: "What is the average time complexity of searching for a value in a Hash Table?",
        options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
        correctIndex: 0,
        explanation: "Hash tables are designed for constant time access on average.",
        difficulty: "easy"
      },
      {
        id: "dsa5-q2",
        question: "What is a 'Collision' in a Hash Table?",
        options: ["When a key is too long", "When the table is full", "When two different keys produce the same hash index", "When the hash function fails"],
        correctIndex: 2,
        explanation: "Collisions happen when the hash function maps different keys to the same bucket.",
        difficulty: "easy"
      },
      {
        id: "dsa5-q3",
        question: "Which of the following is a collision resolution technique that uses linked lists?",
        options: ["Linear Probing", "Quadratic Probing", "Separate Chaining", "Double Hashing"],
        correctIndex: 2,
        explanation: "Separate Chaining stores all colliding elements in a linked list at the hashed index.",
        difficulty: "medium"
      },
      {
        id: "dsa5-q4",
        question: "What is 'Load Factor'?",
        options: ["The speed of the hash function", "The ratio of (number of items) / (table size)", "The memory used by the table", "The maximum capacity of the table"],
        correctIndex: 1,
        explanation: "Load factor measures how full the hash table is.",
        difficulty: "medium"
      },
      {
        id: "dsa5-q5",
        question: "What is the worst-case time complexity of a Hash Table operation?",
        options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
        correctIndex: 2,
        explanation: "In the worst case (e.g., all keys collide), it degrades to a linear search through a list.",
        difficulty: "medium"
      },
      {
        id: "dsa5-q6",
        question: "What property must a Hash Function always have?",
        options: ["It must be random", "It must be deterministic", "It must be reversible", "It must always return a prime number"],
        correctIndex: 1,
        explanation: "A hash function must return the same result every time for the same input.",
        difficulty: "easy"
      },
      {
        id: "dsa5-q7",
        question: "Which collision resolution technique searches for the next available slot in the array?",
        options: ["Chaining", "Open Addressing", "Clustering", "Hashing"],
        correctIndex: 1,
        explanation: "Open addressing tries to find another empty slot within the table itself.",
        difficulty: "medium"
      },
      {
        id: "dsa5-q8",
        question: "What is 'Linear Probing'?",
        options: ["A search algorithm", "A collision strategy that checks indices i+1, i+2, i+3...", "A way to double the table size", "A sorting method"],
        correctIndex: 1,
        explanation: "Linear probing is the simplest form of open addressing, checking consecutive slots.",
        difficulty: "medium"
      },
      {
        id: "dsa5-q9",
        question: "Why do we typically use prime numbers for hash table sizes?",
        options: ["Primes are faster to calculate", "To reduce clustering and distribute keys more evenly", "Primes use less memory", "There is no reason"],
        correctIndex: 1,
        explanation: "Using prime numbers for the table size helps minimize collisions with certain types of hash functions.",
        difficulty: "hard"
      },
      {
        id: "dsa5-q10",
        question: "What is 'Rehashing'?",
        options: ["Changing the hash function", "The process of doubling table size and moving existing elements", "Deleting all items and starting over", "Encrypting the keys"],
        correctIndex: 1,
        explanation: "When the load factor exceeds a threshold, the table is resized and elements are re-mapped.",
        difficulty: "hard"
      },
      {
        id: "dsa5-q11",
        question: "Which of the following is NOT a good key for a hash map?",
        options: ["String", "Integer", "A mutable object whose values change", "A unique ID"],
        correctIndex: 2,
        explanation: "Keys should be immutable because if a key's data changes, its hash value changes, and you can't find it again.",
        difficulty: "medium"
      },
      {
        id: "dsa5-q12",
        question: "In JavaScript, what is the difference between an Object and a Map?",
        options: ["No difference", "Objects only allow strings/symbols as keys; Maps allow any type", "Maps are slower", "Objects are more modern"],
        correctIndex: 1,
        explanation: "Maps are more flexible and have better performance for frequent additions/removals.",
        difficulty: "hard"
      }
    ]
  },
  {
    id: "trees-binary-trees",
    title: "Trees & Binary Trees",
    estimatedMinutes: 45,
    explanation: "A Tree is a non-linear, hierarchical data structure consisting of nodes connected by edges. It starts with a 'root' node and every node except the root has exactly one parent. Nodes with no children are called 'leaves'. Trees are used to represent naturally hierarchical data like file systems, HTML DOM, or organizational charts.\n\nA 'Binary Tree' is a specific type of tree where each node can have at most two children, commonly referred to as the 'left' and 'right' child. There are several subtypes: Full Binary Tree (every node has 0 or 2 children), Complete Binary Tree (all levels filled except possibly the last), and Balanced Binary Tree (the height of left and right subtrees differ by at most one). Tree traversals—In-order, Pre-order, and Post-order—are fundamental algorithms for processing tree data.",
    realWorldExample: "Your computer's folder structure is a tree. The C: drive (or / root in Linux) is the root node. Folders are internal nodes, and files are leaf nodes. Each folder can contain multiple files or subfolders, creating a hierarchy.",
    keyPoints: [
      "Hierarchical structure with a root and child nodes.",
      "Binary trees have a maximum of two children per node.",
      "Leaf nodes have no children.",
      "Depth is the distance from the root; Height is the distance to the deepest leaf.",
      "Pre-order: Root -> Left -> Right.",
      "In-order: Left -> Root -> Right.",
      "Post-order: Left -> Right -> Root.",
      "Level-order traversal uses a queue (BFS)."
    ],
    exercises: [
      {
        title: "Max Depth of Tree",
        description: "Find the maximum depth (height) of a binary tree.",
        hint: "The depth of a node is 1 + max(depth of left child, depth of right child). Use recursion.",
        solution: "function maxDepth(root) { if(!root) return 0; return 1 + Math.max(maxDepth(root.left), maxDepth(root.right)); }"
      },
      {
        title: "In-order Traversal",
        description: "Return the in-order traversal of a binary tree's values as an array.",
        hint: "Visit Left subtree, then Root, then Right subtree. This can be done recursively.",
        solution: "function inOrder(root, res = []) { if(!root) return res; inOrder(root.left, res); res.push(root.val); inOrder(root.right, res); return res; }"
      }
    ],
    quiz: [
      {
        id: "dsa6-q1",
        question: "What is the maximum number of nodes at level 'L' of a binary tree (root is level 0)?",
        options: ["L", "L²", "2^L", "2^(L+1)"],
        correctIndex: 2,
        explanation: "Each level doubles the possible number of nodes: 1, 2, 4, 8... (2^L).",
        difficulty: "medium"
      },
      {
        id: "dsa6-q2",
        question: "Which traversal visits the root node last?",
        options: ["Pre-order", "In-order", "Post-order", "Level-order"],
        correctIndex: 2,
        explanation: "Post-order visits children first, then the root.",
        difficulty: "easy"
      },
      {
        id: "dsa6-q3",
        question: "What is a 'Leaf' node?",
        options: ["The root node", "A node with exactly one child", "A node with no children", "A node with two children"],
        correctIndex: 2,
        explanation: "Leaves are terminal nodes at the bottom of the tree.",
        difficulty: "easy"
      },
      {
        id: "dsa6-q4",
        question: "Which traversal is used for a Breadth-First Search (BFS) on a tree?",
        options: ["Pre-order", "Post-order", "Level-order", "In-order"],
        correctIndex: 2,
        explanation: "Level-order visits nodes level by level from top to bottom.",
        difficulty: "easy"
      },
      {
        id: "dsa6-q5",
        question: "What is the height of an empty tree?",
        options: ["0", "1", "-1", "undefined"],
        correctIndex: 2,
        explanation: "By convention, an empty tree has height -1, and a tree with only a root has height 0.",
        difficulty: "medium"
      },
      {
        id: "dsa6-q6",
        question: "In which traversal of a Binary Search Tree (BST) are nodes visited in non-decreasing order?",
        options: ["Pre-order", "In-order", "Post-order", "Level-order"],
        correctIndex: 1,
        explanation: "In-order traversal of a BST always yields sorted values.",
        difficulty: "medium"
      },
      {
        id: "dsa6-q7",
        question: "A binary tree where every node has either 0 or 2 children is called:",
        options: ["Complete", "Perfect", "Full", "Balanced"],
        correctIndex: 2,
        explanation: "This is the definition of a Full Binary Tree.",
        difficulty: "medium"
      },
      {
        id: "dsa6-q8",
        question: "What is the time complexity of most tree traversals (Pre/Post/In-order)?",
        options: ["O(log n)", "O(n)", "O(n²)", "O(1)"],
        correctIndex: 1,
        explanation: "You must visit every node exactly once, which takes linear time.",
        difficulty: "easy"
      },
      {
        id: "dsa6-q9",
        question: "If a binary tree has 10 nodes, what is the minimum possible height?",
        options: ["3", "4", "9", "10"],
        correctIndex: 0,
        explanation: "A balanced tree with height h can have up to 2^(h+1)-1 nodes. For 10 nodes, 2^3-1=7 (too small), 2^4-1=15 (fits). Height is 3 (levels 0, 1, 2, 3).",
        difficulty: "hard"
      },
      {
        id: "dsa6-q10",
        question: "Which data structure is typically used to implement Level-order traversal?",
        options: ["Stack", "Queue", "Array", "Linked List"],
        correctIndex: 1,
        explanation: "A Queue is used to store children of nodes as we visit them level by level.",
        difficulty: "medium"
      },
      {
        id: "dsa6-q11",
        question: "What is a 'Skewed' tree?",
        options: ["A tree where nodes have only one child", "A perfectly balanced tree", "A tree with no leaves", "An empty tree"],
        correctIndex: 0,
        explanation: "A skewed tree essentially behaves like a linked list, leading to O(n) performance.",
        difficulty: "medium"
      },
      {
        id: "dsa6-q12",
        question: "How many edges are in a tree with 'n' nodes?",
        options: ["n", "n + 1", "n - 1", "log n"],
        correctIndex: 2,
        explanation: "Every node except the root has exactly one incoming edge from its parent.",
        difficulty: "hard"
      }
    ]
  },
  {
    id: "binary-search-trees",
    title: "Binary Search Trees",
    estimatedMinutes: 40,
    explanation: "A Binary Search Tree (BST) is a binary tree with a special property: for every node, the values in its left subtree are smaller than the node's value, and the values in its right subtree are larger. This property makes BSTs incredibly efficient for searching, as it allows for a 'divide and conquer' approach similar to binary search in an array.\n\nIn a balanced BST, search, insertion, and deletion all take O(log n) time. However, if the tree becomes 'skewed' (looking more like a linked list), performance degrades to O(n). To prevent this, more advanced 'Self-Balancing' trees like AVL trees or Red-Black trees were developed to automatically keep the height logarithmic. BSTs are widely used in databases and file systems to maintain sorted data and allow for fast lookups.",
    realWorldExample: "A physical dictionary is like a BST. You don't start at page 1; you look at the middle. If your word starts with 'M' and you're at 'P', you go to the left half. You keep splitting the search space until you find your word.",
    keyPoints: [
      "Left child < Parent < Right child.",
      "O(log n) average time for search, insert, and delete.",
      "In-order traversal gives nodes in sorted order.",
      "Worst-case O(n) if the tree is not balanced.",
      "Search is performed by comparing target with root and moving left or right.",
      "Successor is the smallest node in the right subtree.",
      "Predecessor is the largest node in the left subtree."
    ],
    exercises: [
      {
        title: "Validate BST",
        description: "Given a binary tree, determine if it is a valid binary search tree.",
        hint: "A node is valid if it's within a specific range [min, max]. When moving left, update max; when moving right, update min.",
        solution: "function isValidBST(root, min = -Infinity, max = Infinity) { if(!root) return true; if(root.val <= min || root.val >= max) return false; return isValidBST(root.left, min, root.val) && isValidBST(root.right, root.val, max); }"
      },
      {
        title: "Search in BST",
        description: "Find a node with a specific value in a BST.",
        hint: "Compare value with root. If equal, return root. If smaller, search left. If larger, search right.",
        solution: "function searchBST(root, val) { if(!root || root.val === val) return root; return val < root.val ? searchBST(root.left, val) : searchBST(root.right, val); }"
      }
    ],
    quiz: [
      {
        id: "dsa7-q1",
        question: "What is the average time complexity of searching in a BST with n nodes?",
        options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
        correctIndex: 1,
        explanation: "Search space is halved at each step in a balanced tree.",
        difficulty: "easy"
      },
      {
        id: "dsa7-q2",
        question: "What is the worst-case time complexity of insertion in a BST?",
        options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
        correctIndex: 2,
        explanation: "If nodes are inserted in sorted order, the tree becomes a linked list.",
        difficulty: "easy"
      },
      {
        id: "dsa7-q3",
        question: "Which node is the 'In-order Successor' of a node X?",
        options: ["The parent of X", "The leftmost node in X's right subtree", "The rightmost node in X's left subtree", "X's right child"],
        correctIndex: 1,
        explanation: "The successor is the next largest value in the tree.",
        difficulty: "medium"
      },
      {
        id: "dsa7-q4",
        question: "What is the result of an In-order traversal of a BST?",
        options: ["Nodes in random order", "Nodes in sorted order", "Nodes in level order", "Nodes in reverse sorted order"],
        correctIndex: 1,
        explanation: "The BST property (Left < Root < Right) ensures sorted output during in-order traversal.",
        difficulty: "easy"
      },
      {
        id: "dsa7-q5",
        question: "When deleting a node with two children, which node usually replaces it?",
        options: ["Its parent", "Its left child", "Its in-order successor (or predecessor)", "A leaf node"],
        correctIndex: 2,
        explanation: "This preserves the BST property with minimal rearrangement.",
        difficulty: "medium"
      },
      {
        id: "dsa7-q6",
        question: "What property defines an AVL tree?",
        options: ["It's a full binary tree", "The height difference between subtrees is at most 1", "It has no leaf nodes", "It is sorted"],
        correctIndex: 1,
        explanation: "AVL trees are self-balancing BSTs that maintain height balance.",
        difficulty: "medium"
      },
      {
        id: "dsa7-q7",
        question: "Can a BST have duplicate values?",
        options: ["Yes, always", "No, never", "It depends on the implementation (usually one side or a count)", "Only at leaf nodes"],
        correctIndex: 2,
        explanation: "Standard definitions often forbid them, but implementations can allow them on one specific side or by storing a count.",
        difficulty: "medium"
      },
      {
        id: "dsa7-q8",
        question: "What is the time complexity of finding the maximum element in a BST?",
        options: ["O(1)", "O(log n) average", "O(n) average", "O(log n) worst case"],
        correctIndex: 1,
        explanation: "You just follow the 'right' pointers from the root. Average is height (log n).",
        difficulty: "easy"
      },
      {
        id: "dsa7-q9",
        question: "Which of the following is NOT a balanced BST?",
        options: ["AVL Tree", "Red-Black Tree", "Splay Tree", "Trie"],
        correctIndex: 3,
        explanation: "A Trie is a prefix tree, not a type of BST.",
        difficulty: "hard"
      },
      {
        id: "dsa7-q10",
        question: "What is the space complexity of a BST with n nodes?",
        options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
        correctIndex: 2,
        explanation: "You must store all n nodes.",
        difficulty: "easy"
      },
      {
        id: "dsa7-q11",
        question: "What is 'Rotation' in the context of trees?",
        options: ["Swapping the root and a leaf", "A transformation that changes structure but preserves In-order traversal", "Deleting and re-inserting nodes", "Reversing the tree"],
        correctIndex: 1,
        explanation: "Rotations (Left/Right) are used in self-balancing trees to restore balance.",
        difficulty: "hard"
      },
      {
        id: "dsa7-q12",
        question: "If you insert 1, 2, 3, 4, 5 into an empty BST in that order, what is its height?",
        options: ["2", "3", "4", "5"],
        correctIndex: 2,
        explanation: "The tree will be a right-skewed line (height 4). Levels 0, 1, 2, 3, 4.",
        difficulty: "hard"
      }
    ]
  },
  {
    id: "heaps-priority-queues",
    title: "Heaps & Priority Queues",
    estimatedMinutes: 35,
    explanation: "A Heap is a specialized tree-based data structure that satisfies the 'heap property'. In a 'Max Heap', for any given node, its value is greater than or equal to the values of its children. In a 'Min Heap', it's the opposite—the root is always the smallest element. Heaps are almost always 'Complete Binary Trees', which allows them to be efficiently implemented using an array instead of pointers.\n\nHeaps are the underlying structure for Priority Queues, where elements are removed based on priority rather than order of arrival. They provide O(log n) time for both insertion and extraction of the min/max element, and O(1) to just 'peek' at it. They are also used in 'Heapsort', an efficient sorting algorithm, and for finding the 'k-th largest' element in a stream of data.",
    realWorldExample: "An emergency room at a hospital is a priority queue. Patients aren't seen in the order they arrive (FIFO); they are seen based on the severity of their condition (priority). A heap efficiently manages this list so the most urgent case is always at the 'top'.",
    keyPoints: [
      "Binary Heap is a Complete Binary Tree.",
      "Max Heap: Parent ≥ Children; Min Heap: Parent ≤ Children.",
      "Root is always the maximum (Max Heap) or minimum (Min Heap).",
      "O(log n) insertion and deletion.",
      "O(1) access to min/max element.",
      "Can be stored efficiently in an array (child indices: 2i+1, 2i+2).",
      "Used in Heapsort and for Priority Queue implementation."
    ],
    exercises: [
      {
        title: "K-th Largest Element",
        description: "Find the k-th largest element in an unsorted array.",
        hint: "Use a Min Heap of size k. As you iterate through the array, keep only the k largest elements seen so far in the heap. The root will be the k-th largest.",
        solution: "function findKthLargest(nums, k) { const heap = new MinHeap(); for(let n of nums) { heap.push(n); if(heap.size() > k) heap.pop(); } return heap.peek(); }"
      },
      {
        title: "Heapsort",
        description: "Explain the two steps of Heapsort.",
        hint: "1. Build a Max Heap from the array. 2. Repeatedly extract the max element and move it to the end of the array.",
        solution: "1. Build Max Heap: O(n). 2. Extract max n times, each extraction takes O(log n). Total: O(n log n)."
      }
    ],
    quiz: [
      {
        id: "dsa8-q1",
        question: "What is the time complexity to extract the minimum element from a Min Heap?",
        options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
        correctIndex: 1,
        explanation: "Extracting requires swapping the root with the last leaf and 'bubbling down' to restore the heap property.",
        difficulty: "easy"
      },
      {
        id: "dsa8-q2",
        question: "In an array representation of a heap, if a node is at index 'i', what are its children's indices?",
        options: ["i+1, i+2", "2i, 2i+1", "2i+1, 2i+2", "i/2"],
        correctIndex: 2,
        explanation: "This formula allows moving through the tree structure within a flat array.",
        difficulty: "medium"
      },
      {
        id: "dsa8-q3",
        question: "What is the time complexity to build a heap from an array of n elements?",
        options: ["O(log n)", "O(n)", "O(n log n)", "O(n²)"],
        correctIndex: 1,
        explanation: "While it looks like O(n log n), the Floyd's build-heap algorithm is mathematically proven to be O(n).",
        difficulty: "hard"
      },
      {
        id: "dsa8-q4",
        question: "Which data structure is most efficient for implementing a Priority Queue?",
        options: ["Stack", "Linked List", "Binary Search Tree", "Heap"],
        correctIndex: 3,
        explanation: "Heaps provide the best balance for frequent insertion and min/max extraction.",
        difficulty: "easy"
      },
      {
        id: "dsa8-q5",
        question: "A heap must be which type of tree?",
        options: ["Full Binary Tree", "Complete Binary Tree", "Perfect Binary Tree", "Skewed Tree"],
        correctIndex: 1,
        explanation: "Completeness ensures the tree is balanced and can be mapped to an array without gaps.",
        difficulty: "medium"
      },
      {
        id: "dsa8-q6",
        question: "What is the result of 'Heapify'?",
        options: ["Sorting the array", "Restoring the heap property after a change", "Deleting the root", "Creating a new heap"],
        correctIndex: 1,
        explanation: "Heapify is the process of moving a node up or down to its correct position.",
        difficulty: "medium"
      },
      {
        id: "dsa8-q7",
        question: "What is the time complexity of Heapsort?",
        options: ["O(n)", "O(n log n)", "O(n²)", "O(log n)"],
        correctIndex: 1,
        explanation: "Heapsort takes O(n log n) in all cases (best, average, worst).",
        difficulty: "easy"
      },
      {
        id: "dsa8-q8",
        question: "In a Min Heap, where is the second smallest element located?",
        options: ["Left child of the root", "Right child of the root", "Either the left or right child of the root", "At a leaf"],
        correctIndex: 2,
        explanation: "The root is the smallest; its children are the next candidates.",
        difficulty: "hard"
      },
      {
        id: "dsa8-q9",
        question: "How much extra space does Heapsort use?",
        options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
        correctIndex: 0,
        explanation: "Heapsort is an in-place sorting algorithm.",
        difficulty: "medium"
      },
      {
        id: "dsa8-q10",
        question: "Which of these is a 'stable' sort?",
        options: ["Quicksort", "Heapsort", "Mergesort", "Selection Sort"],
        correctIndex: 2,
        explanation: "Heapsort is not stable; Mergesort is the only one among these that is stable by default.",
        difficulty: "hard"
      }
    ]
  },
  {
    id: "graphs",
    title: "Graphs",
    estimatedMinutes: 50,
    explanation: "A Graph is a versatile data structure consisting of a finite set of 'Vertices' (or nodes) and a set of 'Edges' that connect them. Graphs can represent almost any kind of relationship: social networks (people are vertices, friendships are edges), the internet (webpages and links), or road maps (cities and roads).\n\nGraphs come in many forms: Directed (edges have a direction) vs. Undirected, and Weighted (edges have a cost/value) vs. Unweighted. There are two common ways to represent a graph in memory: an 'Adjacency Matrix' (a 2D array where matrix[i][j] is 1 if there's an edge) and an 'Adjacency List' (an array where each index contains a list of its neighbors). Adjacency lists are generally more memory-efficient for 'sparse' graphs, while matrices allow for faster edge lookups. Graph algorithms are some of the most powerful tools in computer science, solving problems from pathfinding to network flow.",
    realWorldExample: "Google Maps uses graphs to find the fastest route. Cities are vertices, and the roads connecting them are weighted edges (where weights represent distance or travel time). Your Facebook friend list is a graph where you are a vertex and your friends are connected vertices.",
    keyPoints: [
      "Consists of Vertices (nodes) and Edges (connections).",
      "Directed graphs have one-way edges; Undirected have two-way.",
      "Weighted graphs assign values to edges (e.g., distance).",
      "Adjacency Matrix: O(1) edge lookup, O(V²) space.",
      "Adjacency List: Memory efficient for sparse graphs, O(V+E) space.",
      "Path: A sequence of vertices connected by edges.",
      "Cycle: A path that starts and ends at the same vertex.",
      "Degree: The number of edges connected to a vertex."
    ],
    exercises: [
      {
        title: "Graph Representation",
        description: "Represent an undirected graph with 3 nodes (0, 1, 2) and edges (0,1) and (1,2) using an adjacency list.",
        hint: "Use an object or array where each key is a node and its value is an array of neighbors.",
        solution: "{ 0: [1], 1: [0, 2], 2: [1] }"
      },
      {
        title: "Check Edge",
        description: "In an adjacency matrix 'mat', how do you check if there is an edge between node 'i' and node 'j'?",
        hint: "Access the row 'i' and column 'j'.",
        solution: "if (mat[i][j] === 1) return true;"
      }
    ],
    quiz: [
      {
        id: "dsa9-q1",
        question: "Which representation is better for a 'sparse' graph (few edges)?",
        options: ["Adjacency Matrix", "Adjacency List", "Linked List", "Binary Tree"],
        correctIndex: 1,
        explanation: "Adjacency lists only store existing edges, saving significant space.",
        difficulty: "easy"
      },
      {
        id: "dsa9-q2",
        question: "What is a 'Directed' graph?",
        options: ["A graph with no cycles", "A graph where edges have a specific direction", "A graph with weights on edges", "A graph where every node is connected to every other node"],
        correctIndex: 1,
        explanation: "In a directed graph (Digraph), edges are one-way (A -> B is not the same as B -> A).",
        difficulty: "easy"
      },
      {
        id: "dsa9-q3",
        question: "What is the space complexity of an Adjacency Matrix for a graph with V vertices?",
        options: ["O(V)", "O(V + E)", "O(V²)", "O(E)"],
        correctIndex: 2,
        explanation: "A 2D array of size V x V is required.",
        difficulty: "medium"
      },
      {
        id: "dsa9-q4",
        question: "In an undirected graph, what is the 'degree' of a vertex?",
        options: ["The number of edges connected to it", "Its position in the graph", "The total number of vertices", "The length of the shortest path to it"],
        correctIndex: 0,
        explanation: "Degree is simply the count of edges incident to the vertex.",
        difficulty: "easy"
      },
      {
        id: "dsa9-q5",
        question: "What is a 'Self-loop' in a graph?",
        options: ["A cycle in the graph", "An edge that connects a vertex to itself", "A path that visits every vertex", "A graph with only one vertex"],
        correctIndex: 1,
        explanation: "A self-loop is an edge (u, u) for some vertex u.",
        difficulty: "easy"
      },
      {
        id: "dsa9-q6",
        question: "What is a 'Complete Graph'?",
        options: ["A graph with no cycles", "A graph where every pair of vertices is connected by an edge", "A graph with a path between every pair of vertices", "A graph with a root node"],
        correctIndex: 1,
        explanation: "In a complete graph, every possible edge exists.",
        difficulty: "medium"
      },
      {
        id: "dsa9-q7",
        question: "Which of the following is true for a 'Simple Graph'?",
        options: ["It has no self-loops or multiple edges between the same vertices", "It must be directed", "It must be connected", "It must have at least one cycle"],
        correctIndex: 0,
        explanation: "A simple graph excludes loops and parallel edges.",
        difficulty: "medium"
      },
      {
        id: "dsa9-q8",
        question: "What is a 'Weighted' graph?",
        options: ["A graph with many edges", "A graph where edges have associated numerical values", "A graph that is stored in a large file", "A graph with multiple components"],
        correctIndex: 1,
        explanation: "Weights often represent distance, cost, or time in real-world scenarios.",
        difficulty: "easy"
      },
      {
        id: "dsa9-q9",
        question: "If an undirected graph has V vertices, what is the maximum number of edges it can have?",
        options: ["V", "V * (V-1)", "V * (V-1) / 2", "V²"],
        correctIndex: 2,
        explanation: "This is the number of ways to choose 2 vertices out of V.",
        difficulty: "hard"
      },
      {
        id: "dsa9-q10",
        question: "What is a 'Connected Graph'?",
        options: ["A graph where every node has at least one edge", "A graph where there is a path between every pair of vertices", "A graph with no directed edges", "A graph that fits in memory"],
        correctIndex: 1,
        explanation: "In a connected graph, you can reach any vertex from any other vertex.",
        difficulty: "medium"
      },
      {
        id: "dsa9-q11",
        question: "What is a DAG?",
        options: ["Directed All Graph", "Directed Acyclic Graph", "Disconnected Acyclic Graph", "Data Analysis Graph"],
        correctIndex: 1,
        explanation: "A DAG is a directed graph with no cycles, often used for representing dependencies.",
        difficulty: "medium"
      },
      {
        id: "dsa9-q12",
        question: "Which representation is faster for checking if an edge exists between two specific nodes?",
        options: ["Adjacency Matrix", "Adjacency List", "Both are equal", "Depends on the number of nodes"],
        correctIndex: 0,
        explanation: "Matrix lookup is O(1), while list lookup is O(degree of vertex).",
        difficulty: "medium"
      }
    ]
  },
  {
    id: "bfs-dfs",
    title: "BFS & DFS",
    estimatedMinutes: 50,
    explanation: "Breadth-First Search (BFS) and Depth-First Search (DFS) are the two primary algorithms for traversing or searching graphs and trees. \n\nBFS explores the graph 'layer by layer'. Starting from the root (or any source node), it visits all immediate neighbors, then all neighbors of those neighbors, and so on. It uses a **Queue** (FIFO) to keep track of the next nodes to visit. BFS is guaranteed to find the shortest path in an unweighted graph.\n\nDFS, on the other hand, explores as far as possible along each branch before backtracking. It uses a **Stack** (LIFO), either explicitly or via recursion. DFS is often more memory-efficient than BFS for deep trees and is the basis for more advanced algorithms like topological sorting and finding strongly connected components. Both algorithms have a time complexity of O(V + E) when using an adjacency list.",
    realWorldExample: "BFS is like a ripple in a pond: it spreads outward uniformly from the center. It's used by GPS systems to find the shortest path. DFS is like exploring a maze: you go down one path until you hit a wall, then you turn back and try another way. It's used for solving puzzles like Sudoku.",
    keyPoints: [
      "BFS uses a Queue; DFS uses a Stack (or Recursion).",
      "BFS visits nodes level by level; DFS visits nodes path by path.",
      "BFS finds the shortest path in unweighted graphs.",
      "DFS is used for topological sorting and cycle detection.",
      "Both have O(V + E) time complexity.",
      "A 'visited' set is crucial for both to avoid infinite loops in cyclic graphs.",
      "BFS space complexity is O(V) (width); DFS is O(V) (depth)."
    ],
    exercises: [
      {
        title: "Simple BFS",
        description: "Write the pseudocode for BFS starting from node 's'.",
        hint: "Initialize a queue with 's' and a visited set. While queue is not empty: pop node, visit its unvisited neighbors, mark them visited, and enqueue them.",
        solution: "1. Q.enqueue(s), visited.add(s) 2. while Q: u = Q.dequeue(), for v in neighbors(u): if v not in visited: visited.add(v), Q.enqueue(v)"
      },
      {
        title: "Simple DFS",
        description: "Write a recursive DFS function for a graph represented by an adjacency list.",
        hint: "The base case is if the node is already visited. Otherwise, mark it visited and call DFS on all its neighbors.",
        solution: "function dfs(u, visited, adj) { if(visited.has(u)) return; visited.add(u); for(let v of adj[u]) dfs(v, visited, adj); }"
      }
    ],
    quiz: [
      {
        id: "dsa10-q1",
        question: "Which data structure is used for Breadth-First Search?",
        options: ["Stack", "Queue", "Priority Queue", "Heap"],
        correctIndex: 1,
        explanation: "BFS uses a Queue to explore neighbors in the order they were discovered.",
        difficulty: "easy"
      },
      {
        id: "dsa10-q2",
        question: "Which algorithm is better for finding the shortest path in an unweighted graph?",
        options: ["DFS", "BFS", "Dijkstra", "Binary Search"],
        correctIndex: 1,
        explanation: "BFS explores nodes in order of their distance from the source.",
        difficulty: "easy"
      },
      {
        id: "dsa10-q3",
        question: "What is the time complexity of BFS/DFS on a graph with V vertices and E edges?",
        options: ["O(V)", "O(E)", "O(V + E)", "O(V * E)"],
        correctIndex: 2,
        explanation: "Every vertex and every edge is visited at most once.",
        difficulty: "medium"
      },
      {
        id: "dsa10-q4",
        question: "What happens if you don't use a 'visited' set in BFS on a graph with cycles?",
        options: ["It runs faster", "It uses less memory", "It will run infinitely", "It will skip nodes"],
        correctIndex: 2,
        explanation: "Without tracking visited nodes, the algorithm will keep re-enqueuing nodes in the cycle.",
        difficulty: "easy"
      },
      {
        id: "dsa10-q5",
        question: "Which algorithm uses more memory on a very wide, shallow tree?",
        options: ["BFS", "DFS", "They are the same", "Neither uses memory"],
        correctIndex: 0,
        explanation: "BFS stores an entire level in its queue, which can be very large in wide trees.",
        difficulty: "medium"
      },
      {
        id: "dsa10-q6",
        question: "Which algorithm is naturally implemented using recursion?",
        options: ["BFS", "DFS", "Binary Search", "All of them"],
        correctIndex: 1,
        explanation: "Recursion uses the call stack, which matches the Stack-based logic of DFS.",
        difficulty: "easy"
      },
      {
        id: "dsa10-q7",
        question: "What is 'Backtracking' in the context of DFS?",
        options: ["Going back to the start node", "Returning from a recursive call to explore other branches", "Reversing the graph edges", "Deleting visited nodes"],
        correctIndex: 1,
        explanation: "Backtracking allows DFS to explore all possible paths by returning once a path is fully explored.",
        difficulty: "medium"
      },
      {
        id: "dsa10-q8",
        question: "Which search strategy would find a goal node faster if it is known to be far from the source?",
        options: ["BFS", "DFS", "Both would be the same", "Linear Search"],
        correctIndex: 1,
        explanation: "DFS goes deep quickly, potentially hitting a far-away goal sooner than BFS.",
        difficulty: "medium"
      },
      {
        id: "dsa10-q9",
        question: "Can BFS be used to detect cycles in an undirected graph?",
        options: ["Yes", "No", "Only in weighted graphs", "Only in directed graphs"],
        correctIndex: 0,
        explanation: "Yes, if you encounter an already visited node that isn't the parent of the current node, a cycle exists.",
        difficulty: "hard"
      },
      {
        id: "dsa10-q10",
        question: "What is the primary use of DFS in Directed Acyclic Graphs (DAGs)?",
        options: ["Finding shortest path", "Topological Sorting", "Level-order traversal", "Finding minimum spanning tree"],
        correctIndex: 1,
        explanation: "DFS finish times are used to determine a topological ordering.",
        difficulty: "hard"
      },
      {
        id: "dsa10-q11",
        question: "In a tree, BFS is equivalent to which traversal?",
        options: ["Pre-order", "In-order", "Post-order", "Level-order"],
        correctIndex: 3,
        explanation: "BFS on a tree visits nodes level by level starting from the root.",
        difficulty: "easy"
      },
      {
        id: "dsa10-q12",
        question: "What is the space complexity of DFS in the worst case?",
        options: ["O(1)", "O(log V)", "O(V)", "O(E)"],
        correctIndex: 2,
        explanation: "In a skewed tree, the recursion stack can go as deep as V.",
        difficulty: "medium"
      }
    ]
  }
];
