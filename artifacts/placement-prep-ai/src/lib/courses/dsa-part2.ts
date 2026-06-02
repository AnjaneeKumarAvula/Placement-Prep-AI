import type { Topic } from "./types";

export const dsaPart2Topics: Topic[] = [
  {
    id: "recursion-backtracking",
    title: "Recursion & Backtracking",
    estimatedMinutes: 35,
    explanation: `Recursion is a programming technique where a function calls itself to solve a smaller instance of the same problem. Every recursive function must have two main components: a base case (the condition under which the recursion stops) and a recursive step (the call to itself with a modified input). Without a base case, recursion leads to a stack overflow error.

Backtracking is an algorithmic technique that builds a solution incrementally and abandons a path ("backtracks") as soon as it determines that the path cannot lead to a valid solution. It is essentially a depth-first search (DFS) over a state-space tree. Backtracking is commonly used for optimization problems and constraint satisfaction problems, such as the N-Queens problem, Sudoku, and generating permutations or combinations.

In backtracking, we usually explore all possible candidates for a position and recursively try to solve for the remaining positions. If a candidate leads to a dead end, we undo the last change and try the next candidate. This "undo" step is what defines backtracking.`,
    realWorldExample: `Imagine solving a maze. You start at the entrance and pick a path. If you hit a wall, you go back to the last fork in the road and try a different path. This is backtracking. Recursion is like looking at a set of Russian Nesting Dolls; to get to the smallest doll, you have to open the larger ones one by one, performing the same action each time.`,
    keyPoints: [
      "Recursion requires a base case and a recursive step.",
      "Backtracking is a systematic way to iterate through all possible configurations of a search space.",
      "Backtracking uses recursion to explore paths and 'undos' choices that lead to dead ends.",
      "Recursion uses the call stack to keep track of function calls.",
      "Common backtracking problems: N-Queens, Sudoku, Subsets, Permutations.",
      "Efficiency can often be improved using pruning (cutting off paths early)."
    ],
    exercises: [
      {
        title: "Factorial with Recursion",
        description: "Write a recursive function to calculate the factorial of a number n.",
        hint: "Base case: if n is 0 or 1, return 1. Recursive step: n * factorial(n - 1).",
        solution: "function factorial(n) {\n  if (n <= 1) return 1;\n  return n * factorial(n - 1);\n}"
      },
      {
        title: "Sum of Array",
        description: "Write a recursive function to find the sum of elements in an array.",
        hint: "Base case: if the array is empty, return 0. Recursive step: first element + sum of rest.",
        solution: "function sum(arr) {\n  if (arr.length === 0) return 0;\n  return arr[0] + sum(arr.slice(1));\n}"
      }
    ],
    quiz: [
      {
        id: "rb-1",
        question: "What is the primary requirement for a recursive function to terminate?",
        options: ["A loop", "A base case", "A return statement", "A global variable"],
        correctIndex: 1,
        explanation: "A base case is necessary to stop the recursion and prevent infinite calls.",
        difficulty: "easy"
      },
      {
        id: "rb-2",
        question: "Which data structure is internally used to manage recursive function calls?",
        options: ["Queue", "Heap", "Stack", "Linked List"],
        correctIndex: 2,
        explanation: "The call stack keeps track of the active subroutines in a computer program.",
        difficulty: "easy"
      },
      {
        id: "rb-3",
        question: "What happens if a recursive function lacks a base case?",
        options: ["It returns null", "It runs forever (infinite loop)", "It results in a Stack Overflow", "It terminates immediately"],
        correctIndex: 2,
        explanation: "Without a base case, the function calls itself indefinitely until the stack memory is exhausted.",
        difficulty: "easy"
      },
      {
        id: "rb-4",
        question: "What is the defining characteristic of Backtracking?",
        options: ["Iterative loops", "Greedy choices", "Undoing choices that lead to dead ends", "Always picking the smallest value"],
        correctIndex: 2,
        explanation: "Backtracking involves exploring paths and retreating (backtracking) when a path doesn't lead to a solution.",
        difficulty: "medium"
      },
      {
        id: "rb-5",
        question: "Which of the following problems is typically solved using backtracking?",
        options: ["Finding the largest element in an array", "N-Queens problem", "Binary Search", "Bubble Sort"],
        correctIndex: 1,
        explanation: "The N-Queens problem is a classic example where we try to place queens and backtrack when conflicts occur.",
        difficulty: "medium"
      },
      {
        id: "rb-6",
        question: "What is 'pruning' in the context of backtracking?",
        options: ["Removing dead code", "Short-circuiting the search if a path cannot be valid", "Optimizing the base case", "Formatting the code"],
        correctIndex: 1,
        explanation: "Pruning involves cutting off branches of the search tree that are guaranteed not to lead to a solution.",
        difficulty: "medium"
      },
      {
        id: "rb-7",
        question: "In the recursive call 'return n * factorial(n-1)', which type of recursion is this?",
        options: ["Tail Recursion", "Non-tail Recursion", "Direct Recursion", "Indirect Recursion"],
        correctIndex: 1,
        explanation: "It is non-tail recursion because the multiplication happens after the recursive call returns.",
        difficulty: "medium"
      },
      {
        id: "rb-8",
        question: "What is the time complexity of a simple recursive Fibonacci function?",
        options: ["O(n)", "O(log n)", "O(2^n)", "O(n^2)"],
        correctIndex: 2,
        explanation: "The standard recursive Fibonacci without memoization has exponential time complexity O(2^n).",
        difficulty: "hard"
      },
      {
        id: "rb-9",
        question: "Backtracking is essentially a variation of which search algorithm?",
        options: ["Breadth-First Search (BFS)", "Depth-First Search (DFS)", "Binary Search", "Linear Search"],
        correctIndex: 1,
        explanation: "Backtracking is a DFS-based exploration of the state space.",
        difficulty: "hard"
      },
      {
        id: "rb-10",
        question: "Which of these is NOT a common backtracking problem?",
        options: ["Generating Permutations", "Subset Sum", "Sudoku Solver", "Finding the shortest path in an unweighted graph"],
        correctIndex: 3,
        explanation: "Shortest path in an unweighted graph is usually solved using BFS, not backtracking.",
        difficulty: "hard"
      },
      {
        id: "rb-11",
        question: "What is 'memoization'?",
        options: ["A way to increase stack size", "Storing the results of expensive function calls to avoid redundant work", "A debugging technique for recursion", "Another name for backtracking"],
        correctIndex: 1,
        explanation: "Memoization is used in recursion to store results of subproblems and reuse them.",
        difficulty: "medium"
      },
      {
        id: "rb-12",
        question: "Which statement is true about the Space Complexity of recursion?",
        options: ["It is always O(1)", "It is determined by the maximum depth of the recursion tree", "It is determined by the number of variables in the function", "It is always O(N^2)"],
        correctIndex: 1,
        explanation: "The space complexity is O(depth) due to the call stack entries.",
        difficulty: "hard"
      }
    ]
  },
  {
    id: "sorting-algorithms",
    title: "Sorting Algorithms",
    estimatedMinutes: 40,
    explanation: `Sorting is the process of arranging data in a specific order (ascending or descending). It is one of the most fundamental operations in computer science. Sorting algorithms are categorized into two types: Comparison-based and Non-comparison-based.

Comparison-based algorithms include:
1. **Bubble Sort**: Repeatedly swaps adjacent elements if they are in the wrong order. O(n^2).
2. **Selection Sort**: Finds the minimum element and places it at the beginning. O(n^2).
3. **Insertion Sort**: Builds the sorted array one item at a time. O(n^2) but efficient for small/nearly sorted data.
4. **Merge Sort**: A divide-and-conquer algorithm that splits the array in half, sorts them, and merges them. O(n log n).
5. **Quick Sort**: Uses a 'pivot' to partition the array into smaller and larger elements. O(n log n) average, O(n^2) worst case.
6. **Heap Sort**: Uses a Binary Heap data structure to sort. O(n log n).

Non-comparison-based algorithms like **Counting Sort** or **Radix Sort** can achieve O(n) time complexity but have specific constraints on the input data. Stability in sorting means that elements with equal values maintain their relative order after sorting.`,
    realWorldExample: `Sorting a deck of cards is a classic example. If you go through the cards and pick the smallest one each time, you're doing Selection Sort. If you take one card at a time and insert it into its correct position among the cards you've already sorted, you're doing Insertion Sort.`,
    keyPoints: [
      "Bubble, Selection, and Insertion Sort are O(n^2) algorithms.",
      "Merge Sort and Heap Sort are O(n log n) in all cases.",
      "Quick Sort is O(n log n) average but O(n^2) worst case.",
      "Stability: Equal elements keep their relative order.",
      "In-place sorting: Sorting without extra space (e.g., Bubble, Quick, Heap).",
      "Merge Sort requires O(n) extra space."
    ],
    exercises: [
      {
        title: "Bubble Sort Implementation",
        description: "Implement a simple Bubble Sort function.",
        hint: "Use nested loops. The inner loop swaps adjacent elements if arr[j] > arr[j+1].",
        solution: "function bubbleSort(arr) {\n  let n = arr.length;\n  for (let i = 0; i < n; i++) {\n    for (let j = 0; j < n - i - 1; j++) {\n      if (arr[j] > arr[j + 1]) {\n        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];\n      }\n    }\n  }\n  return arr;\n}"
      },
      {
        title: "Identify Stable Sort",
        description: "Which of these is NOT stable: Merge Sort, Insertion Sort, Quick Sort?",
        hint: "Standard Quick Sort is typically not stable because of how it swaps elements across the pivot.",
        solution: "Quick Sort is not stable."
      }
    ],
    quiz: [
      {
        id: "so-1",
        question: "What is the worst-case time complexity of Quick Sort?",
        options: ["O(n log n)", "O(n)", "O(n^2)", "O(log n)"],
        correctIndex: 2,
        explanation: "Quick Sort's worst case is O(n^2) when the pivot is consistently the smallest or largest element.",
        difficulty: "easy"
      },
      {
        id: "so-2",
        question: "Which sorting algorithm is always O(n log n)?",
        options: ["Bubble Sort", "Quick Sort", "Merge Sort", "Insertion Sort"],
        correctIndex: 2,
        explanation: "Merge Sort consistently performs O(n log n) operations regardless of the input data.",
        difficulty: "easy"
      },
      {
        id: "so-3",
        question: "What does it mean for a sort to be 'stable'?",
        options: ["It uses O(1) extra space", "It never crashes", "Equal elements retain their relative order", "It always takes the same amount of time"],
        correctIndex: 2,
        explanation: "Stability ensures that if two items have the same key, their relative order remains unchanged.",
        difficulty: "easy"
      },
      {
        id: "so-4",
        question: "What will be the result of the first pass of Bubble Sort on [5, 1, 4, 2, 8]?",
        code: "// Initial: [5, 1, 4, 2, 8]\n// Pass 1 logic...",
        options: ["[1, 5, 4, 2, 8]", "[1, 4, 2, 5, 8]", "[5, 4, 2, 1, 8]", "[1, 2, 4, 5, 8]"],
        correctIndex: 1,
        explanation: "In the first pass, 5 moves to the right until it hits 8: [1, 4, 2, 5, 8].",
        difficulty: "medium"
      },
      {
        id: "so-5",
        question: "Which sorting algorithm uses a divide-and-conquer strategy?",
        options: ["Selection Sort", "Merge Sort", "Bubble Sort", "Insertion Sort"],
        correctIndex: 1,
        explanation: "Merge Sort divides the array into halves, recursively sorts them, and then merges them.",
        difficulty: "medium"
      },
      {
        id: "so-6",
        question: "How much extra space does Merge Sort require?",
        options: ["O(1)", "O(log n)", "O(n)", "O(n^2)"],
        correctIndex: 2,
        explanation: "Merge Sort requires O(n) auxiliary space for the merging process.",
        difficulty: "medium"
      },
      {
        id: "so-7",
        question: "Insertion Sort is highly efficient for which type of data?",
        options: ["Random data", "Reverse-sorted data", "Nearly sorted data", "Large datasets"],
        correctIndex: 2,
        explanation: "Insertion Sort takes O(n) time for nearly sorted arrays, making it very efficient in that scenario.",
        difficulty: "medium"
      },
      {
        id: "so-8",
        question: "Which algorithm uses a pivot to partition data?",
        code: "function partition(arr, low, high) {\n  let pivot = arr[high];\n  // ... rearrangement ...\n}",
        options: ["Merge Sort", "Quick Sort", "Heap Sort", "Shell Sort"],
        correctIndex: 1,
        explanation: "Quick Sort works by partitioning the array around a pivot element.",
        difficulty: "medium"
      },
      {
        id: "so-9",
        question: "What is the best-case time complexity of Bubble Sort (with optimization)?",
        options: ["O(n)", "O(n log n)", "O(1)", "O(n^2)"],
        correctIndex: 0,
        explanation: "If an optimized Bubble Sort finds no swaps in a pass, it terminates in O(n) time.",
        difficulty: "hard"
      },
      {
        id: "so-10",
        question: "Which of these sorting algorithms is NOT an in-place sort?",
        options: ["Quick Sort", "Heap Sort", "Merge Sort", "Selection Sort"],
        correctIndex: 2,
        explanation: "Merge Sort is typically not in-place as it requires O(n) extra space for merging.",
        difficulty: "hard"
      },
      {
        id: "so-11",
        question: "What is the time complexity of building a heap in Heap Sort?",
        options: ["O(log n)", "O(n)", "O(n log n)", "O(n^2)"],
        correctIndex: 1,
        explanation: "Building a heap takes O(n) time, though total Heap Sort takes O(n log n).",
        difficulty: "hard"
      },
      {
        id: "so-12",
        question: "Which sorting algorithm would you use if stability is required and extra memory is not a concern?",
        options: ["Quick Sort", "Merge Sort", "Heap Sort", "Selection Sort"],
        correctIndex: 1,
        explanation: "Merge Sort is stable and efficient, making it the choice if memory is available.",
        difficulty: "hard"
      }
    ]
  },
  {
    id: "searching-algorithms",
    title: "Searching Algorithms",
    estimatedMinutes: 25,
    explanation: `Searching algorithms are used to retrieve information stored within some data structure. The most common searching algorithms are Linear Search and Binary Search.

1. **Linear Search**: Checks every element in the collection sequentially until a match is found or the end is reached. It works on both sorted and unsorted collections. Time complexity: O(n).

2. **Binary Search**: A much faster algorithm that works only on **sorted** collections. It uses a divide-and-conquer approach:
   - Check the middle element.
   - If it matches, return the index.
   - If the target is smaller than the middle, search the left half.
   - If the target is larger, search the right half.
   - Repeat until the target is found or the search space is empty.
   Time complexity: O(log n).

Other search techniques include using Hash Tables for O(1) average search or using Search Trees (like BSTs).`,
    realWorldExample: `Linear search is like looking through a messy drawer for your keys. You check items one by one. Binary search is like looking for a word in a dictionary. You open it to the middle, see if your word is before or after that page, and narrow your search by half each time.`,
    keyPoints: [
      "Linear Search works on any collection (sorted or unsorted).",
      "Binary Search requires the collection to be sorted.",
      "Binary Search has O(log n) time complexity.",
      "Linear Search has O(n) time complexity.",
      "Searching in a Hash Table is O(1) on average.",
      "Binary Search can be implemented both iteratively and recursively."
    ],
    exercises: [
      {
        title: "Binary Search Implementation",
        description: "Implement an iterative Binary Search.",
        hint: "Use two pointers, low and high. Calculate mid = floor((low + high) / 2).",
        solution: "function binarySearch(arr, target) {\n  let low = 0, high = arr.length - 1;\n  while (low <= high) {\n    let mid = Math.floor((low + high) / 2);\n    if (arr[mid] === target) return mid;\n    if (arr[mid] < target) low = mid + 1;\n    else high = mid - 1;\n  }\n  return -1;\n}"
      },
      {
        title: "Search in Rotated Array",
        description: "Explain if Binary Search can be adapted for a rotated sorted array (e.g., [4, 5, 6, 7, 0, 1, 2]).",
        hint: "Yes, you can check which half is sorted and adjust low/high accordingly.",
        solution: "Yes, by checking which side of the mid is properly sorted and determining if the target lies within that range."
      }
    ],
    quiz: [
      {
        id: "se-1",
        question: "What is the main requirement for Binary Search?",
        options: ["Array must be large", "Array must be sorted", "Array must contain only numbers", "Array must be small"],
        correctIndex: 1,
        explanation: "Binary search relies on the sorted order to eliminate half of the elements in each step.",
        difficulty: "easy"
      },
      {
        id: "se-2",
        question: "What is the time complexity of Linear Search?",
        options: ["O(log n)", "O(n)", "O(1)", "O(n^2)"],
        correctIndex: 1,
        explanation: "In the worst case, linear search checks every element once.",
        difficulty: "easy"
      },
      {
        id: "se-3",
        question: "What is the time complexity of Binary Search?",
        options: ["O(n)", "O(n log n)", "O(log n)", "O(1)"],
        correctIndex: 2,
        explanation: "Binary search halves the search space in each step, leading to logarithmic complexity.",
        difficulty: "easy"
      },
      {
        id: "se-4",
        question: "In Binary Search, how do you calculate the middle index to avoid potential overflow in some languages?",
        code: "// Standard: mid = Math.floor((low + high) / 2);\n// Safer version?",
        options: ["low + (high - low) / 2", "(low + high) * 2", "high - low / 2", "low + high"],
        correctIndex: 0,
        explanation: "low + (high - low) / 2 is safer because it avoids adding two large numbers that might exceed the integer limit.",
        difficulty: "medium"
      },
      {
        id: "se-5",
        question: "In the array [2, 5, 8, 12, 16, 23, 38, 56, 72, 91], how many comparisons are needed to find 23 using Binary Search?",
        options: ["2", "3", "4", "6"],
        correctIndex: 1,
        explanation: "1st: mid=16 (index 4). 23 > 16, search right. 2nd: mid=56 (index 7). 23 < 56, search left. 3rd: mid=23 (index 5). Found!",
        difficulty: "medium"
      },
      {
        id: "se-6",
        question: "Which algorithm is better for finding an element in a small unsorted array?",
        options: ["Binary Search", "Linear Search", "Jump Search", "Interpolation Search"],
        correctIndex: 1,
        explanation: "For unsorted data, Linear Search is necessary unless you sort it first (which takes more time).",
        difficulty: "medium"
      },
      {
        id: "se-7",
        question: "What is the space complexity of iterative Binary Search?",
        options: ["O(n)", "O(log n)", "O(1)", "O(n^2)"],
        correctIndex: 2,
        explanation: "Iterative binary search only uses a few pointers, so it has constant space complexity.",
        difficulty: "medium"
      },
      {
        id: "se-8",
        question: "Interpolation Search is an improvement over Binary Search for what kind of data?",
        options: ["Randomly distributed data", "Uniformly distributed sorted data", "Unsorted data", "Reverse sorted data"],
        correctIndex: 1,
        explanation: "Interpolation search estimates the position of the target, which works best on uniformly distributed sorted data.",
        difficulty: "hard"
      },
      {
        id: "se-9",
        question: "What happens to the time complexity of Binary Search if we use a Linked List instead of an Array?",
        options: ["It stays O(log n)", "It becomes O(n)", "It becomes O(n log n)", "It becomes O(1)"],
        correctIndex: 1,
        explanation: "Linked lists don't have O(1) access to the middle element, so finding the middle takes O(n), negating the binary search advantage.",
        difficulty: "hard"
      },
      {
        id: "se-10",
        question: "What is the worst-case time complexity of Exponential Search?",
        options: ["O(log n)", "O(n)", "O(n log n)", "O(2^n)"],
        correctIndex: 0,
        explanation: "Exponential search finds the range and then performs binary search, resulting in O(log n).",
        difficulty: "hard"
      }
    ]
  },
  {
    id: "two-pointers-sliding-window",
    title: "Two Pointers & Sliding Window",
    estimatedMinutes: 30,
    explanation: `Two Pointers and Sliding Window are powerful optimization techniques used primarily on arrays and strings. They often help reduce a nested-loop O(n^2) solution to an O(n) linear solution.

**Two Pointers**:
- Uses two variables (pointers) to track indices.
- **Opposite directions**: Start at the beginning and end, moving toward each other (e.g., checking if a string is a palindrome or finding a pair that sums to a target in a sorted array).
- **Same direction (Fast & Slow)**: One pointer moves faster than the other (e.g., detecting a cycle in a linked list or finding the middle element).

**Sliding Window**:
- Used to find a sub-segment of data (subarray or substring) that meets certain criteria.
- **Fixed Window**: The size of the window remains constant (e.g., max sum of k consecutive elements).
- **Variable Window**: The window expands or shrinks based on conditions (e.g., smallest subarray with a sum greater than X).`,
    realWorldExample: `A two-pointer approach is like two people walking toward each other from opposite ends of a bridge. A sliding window is like a camera lens moving across a long panorama photo, looking at one specific frame at a time.`,
    keyPoints: [
      "Two Pointers can solve 'pair sum' problems in O(n) on sorted arrays.",
      "Fast and Slow pointers (Floyd's Cycle-Finding) can detect loops.",
      "Sliding Window is ideal for 'subarray' or 'substring' problems.",
      "Fixed window: move both 'start' and 'end' pointers together.",
      "Variable window: expand 'end', then shrink 'start' to maintain the condition.",
      "These techniques significantly reduce time complexity from O(n^2) to O(n)."
    ],
    exercises: [
      {
        title: "Two Sum (Sorted)",
        description: "Given a sorted array, find if two numbers add up to a target.",
        hint: "Use one pointer at index 0 and another at array.length - 1.",
        solution: "function twoSum(arr, target) {\n  let left = 0, right = arr.length - 1;\n  while (left < right) {\n    let sum = arr[left] + arr[right];\n    if (sum === target) return true;\n    if (sum < target) left++;\n    else right--;\n  }\n  return false;\n}"
      },
      {
        title: "Max Sum Subarray (Fixed Window)",
        description: "Find the maximum sum of any k consecutive elements.",
        hint: "Calculate initial window sum, then slide by adding next element and subtracting previous.",
        solution: "function maxSubarraySum(arr, k) {\n  let maxSum = 0, windowSum = 0;\n  for (let i = 0; i < k; i++) windowSum += arr[i];\n  maxSum = windowSum;\n  for (let i = k; i < arr.length; i++) {\n    windowSum += arr[i] - arr[i - k];\n    maxSum = Math.max(maxSum, windowSum);\n  }\n  return maxSum;\n}"
      }
    ],
    quiz: [
      {
        id: "tp-1",
        question: "When is the 'opposite direction' two-pointer technique most useful?",
        options: ["On unsorted arrays", "On sorted arrays", "On linked lists", "On graphs"],
        correctIndex: 1,
        explanation: "Sorted arrays allow us to decide which pointer to move based on the comparison with the target.",
        difficulty: "easy"
      },
      {
        id: "tp-2",
        question: "What is the typical time complexity when applying the Sliding Window technique?",
        options: ["O(1)", "O(n)", "O(n log n)", "O(n^2)"],
        correctIndex: 1,
        explanation: "Sliding window usually processes each element at most twice (once by the end pointer, once by the start pointer).",
        difficulty: "easy"
      },
      {
        id: "tp-3",
        question: "Which pattern is used to detect a cycle in a Linked List?",
        options: ["Fixed Sliding Window", "Opposite Two Pointers", "Fast and Slow Pointers", "Binary Search"],
        correctIndex: 2,
        explanation: "Floyd's cycle-finding algorithm uses a slow pointer (1 step) and a fast pointer (2 steps).",
        difficulty: "easy"
      },
      {
        id: "tp-4",
        question: "What defines a 'variable' sliding window?",
        options: ["The elements change", "The window size changes based on a condition", "The array size changes", "The target changes"],
        correctIndex: 1,
        explanation: "A variable window expands to meet a condition and shrinks to find the optimal size.",
        difficulty: "medium"
      },
      {
        id: "tp-5",
        question: "In a 'Two Sum' problem on a sorted array, if the current sum is too small, which pointer do you move?",
        options: ["Left pointer to the right", "Right pointer to the left", "Both pointers", "Neither"],
        correctIndex: 0,
        explanation: "Moving the left pointer to the right increases the sum in a sorted array.",
        difficulty: "medium"
      },
      {
        id: "tp-6",
        question: "Which problem can be solved using the sliding window technique?",
        options: ["Finding the shortest path in a graph", "Finding the longest substring with K unique characters", "Sorting an array", "Finding the median of an array"],
        correctIndex: 1,
        explanation: "Longest substring problems are classic candidates for variable-sized sliding windows.",
        difficulty: "medium"
      },
      {
        id: "tp-7",
        question: "In Fast and Slow pointers, if there is a cycle, what will eventually happen?",
        options: ["Slow pointer will reach null", "Fast pointer will reach null", "Fast and Slow pointers will meet", "Fast pointer will crash"],
        correctIndex: 2,
        explanation: "In a cycle, the fast pointer will eventually 'lap' the slow pointer and they will point to the same node.",
        difficulty: "medium"
      },
      {
        id: "tp-8",
        question: "What is the space complexity of the Sliding Window technique (excluding input storage)?",
        options: ["O(1)", "O(n)", "O(k)", "O(log n)"],
        correctIndex: 0,
        explanation: "Sliding window usually only needs a few variables to track indices and the current state.",
        difficulty: "hard"
      },
      {
        id: "tp-9",
        question: "How do you calculate the new sum in a sliding window of size K when moving from index 'i' to 'i+1'?",
        options: ["Re-sum all K elements", "Subtract arr[i] and add arr[i+K]", "Add arr[i] and subtract arr[i+K]", "Subtract arr[i-1] and add arr[i+K-1]"],
        correctIndex: 3,
        explanation: "You remove the element that is no longer in the window (i-1) and add the new element (i+K-1).",
        difficulty: "hard"
      },
      {
        id: "tp-10",
        question: "Why is Two Pointers better than a nested loop for the 'Sorted Two Sum' problem?",
        options: ["It uses less memory", "It reduces time from O(n^2) to O(n)", "It works on unsorted arrays", "It is easier to write"],
        correctIndex: 1,
        explanation: "The nested loop approach is O(n^2), while the two-pointer approach is O(n).",
        difficulty: "hard"
      }
    ]
  },
  {
    id: "binary-search-patterns",
    title: "Binary Search Patterns",
    estimatedMinutes: 35,
    explanation: `Binary Search is not just for finding an element in a sorted array. It is a powerful pattern that can be applied whenever the search space is monotonic (sorted/ordered in some way).

Common patterns include:
1. **Find Exact Value**: Standard binary search.
2. **Find Boundary**: Finding the first or last occurrence of an element, or the first element that satisfies a condition (e.g., first element >= target).
3. **Search on Range/Answer**: When the answer lies within a known range (e.g., 'minimum time to complete a task' or 'square root of X'), we can binary search on that range.
4. **Search in Rotated Array**: Handling cases where a sorted array has been shifted.
5. **Searching in a 2D Matrix**: Treating a matrix as a flattened sorted array.

The key to identifying a binary search problem is asking: "If I pick a candidate, can I discard half of the remaining search space?"`,
    realWorldExample: `Imagine you're trying to find the highest floor of a building from which an egg can be dropped without breaking. If you drop it from floor 50 and it doesn't break, you know floors 1-49 are safe. If it breaks, you know floors 51-100 are unsafe. You've halved your search space.`,
    keyPoints: [
      "Binary Search works on any monotonic search space.",
      "Binary search on the 'answer' is a common competitive programming technique.",
      "Left/Right boundaries (Lower/Upper Bound) are variations of the standard algorithm.",
      "Always check your 'while' condition (low < high vs low <= high).",
      "Pay attention to how you update 'low' and 'high' (mid vs mid + 1).",
      "Can be used to find peak elements in an array."
    ],
    exercises: [
      {
        title: "Find First Occurrence",
        description: "In a sorted array with duplicates, find the first index of a target.",
        hint: "When arr[mid] === target, don't return. Instead, set high = mid and keep searching left.",
        solution: "function firstOccurrence(arr, target) {\n  let low = 0, high = arr.length - 1, ans = -1;\n  while (low <= high) {\n    let mid = Math.floor((low + high) / 2);\n    if (arr[mid] === target) {\n      ans = mid;\n      high = mid - 1;\n    } else if (arr[mid] < target) low = mid + 1;\n    else high = mid - 1;\n  }\n  return ans;\n}"
      },
      {
        title: "Square Root",
        description: "Calculate the integer square root of x using binary search.",
        hint: "The search space is from 1 to x. If mid * mid <= x, it's a candidate.",
        solution: "function mySqrt(x) {\n  let low = 1, high = x, ans = 0;\n  while (low <= high) {\n    let mid = Math.floor((low + high) / 2);\n    if (mid * mid <= x) {\n      ans = mid;\n      low = mid + 1;\n    } else high = mid - 1;\n  }\n  return ans;\n}"
      }
    ],
    quiz: [
      {
        id: "bp-1",
        question: "When searching for the 'first occurrence' of a target, what should you do when arr[mid] == target?",
        options: ["Return mid", "Set low = mid + 1", "Set high = mid - 1 and record mid", "Stop the search"],
        correctIndex: 2,
        explanation: "To find the first occurrence, you need to continue searching in the left half to see if there's an earlier instance.",
        difficulty: "medium"
      },
      {
        id: "bp-2",
        question: "What is 'Binary Search on Answer'?",
        options: ["Searching the array for the answer", "Binary searching a range of possible values for the answer", "Searching a string for a character", "Asking the user for the answer"],
        correctIndex: 1,
        explanation: "Binary search on answer involves finding the optimal value within a range [min_possible, max_possible] where the property is monotonic.",
        difficulty: "medium"
      },
      {
        id: "bp-3",
        question: "In a rotated sorted array [4, 5, 6, 7, 0, 1, 2], what property does at least one half of the array always maintain?",
        options: ["It contains the zero", "It is sorted", "It contains the target", "It is empty"],
        correctIndex: 1,
        explanation: "In a rotated sorted array, splitting it at any point will always result in at least one side being sorted.",
        difficulty: "medium"
      },
      {
        id: "bp-4",
        question: "How can you apply binary search to a 2D matrix (M x N) that is sorted row-wise and column-wise?",
        code: "1 3 5\n7 9 11\n13 15 17",
        options: ["Treat it as a 1D array of size M*N", "Search only the first row", "Search only the first column", "You can't use binary search"],
        correctIndex: 0,
        explanation: "If the last element of a row is smaller than the first element of the next row, it can be treated as a single sorted 1D array.",
        difficulty: "medium"
      },
      {
        id: "bp-5",
        question: "What is the result of binary search for target 7 in [1, 3, 5, 8, 10] if we want the 'insertion position'?",
        options: ["2", "3", "4", "5"],
        correctIndex: 1,
        explanation: "7 would fit between 5 (index 2) and 8 (index 3).",
        difficulty: "medium"
      },
      {
        id: "bp-6",
        question: "Which condition allows binary search on a function f(x)?",
        options: ["f(x) must be continuous", "f(x) must be monotonic (always non-increasing or non-decreasing)", "f(x) must be a polynomial", "f(x) must be positive"],
        correctIndex: 1,
        explanation: "Monotonicity is the core requirement for binary search.",
        difficulty: "medium"
      },
      {
        id: "bp-7",
        question: "In finding a 'peak' element (arr[i-1] < arr[i] > arr[i+1]), why can binary search be used?",
        options: ["The array is sorted", "You can always move in the direction of the greater neighbor", "The array is small", "Peak elements are always in the middle"],
        correctIndex: 1,
        explanation: "If arr[mid] < arr[mid+1], a peak must exist to the right. Otherwise, it exists to the left.",
        difficulty: "hard"
      },
      {
        id: "bp-8",
        question: "What is the time complexity of searching for an element in a row-wise and column-wise sorted M x N matrix using the 'step search' (starting from top-right)?",
        options: ["O(log(M*N))", "O(M+N)", "O(M*N)", "O(1)"],
        correctIndex: 1,
        explanation: "The 'step' approach moves left or down, taking at most M+N steps. Note: this is different from the flattened 1D binary search.",
        difficulty: "hard"
      },
      {
        id: "bp-9",
        question: "What happens if 'low' and 'high' are not updated correctly, for example using 'low = mid' and 'high = mid' in a 'low < high' loop?",
        options: ["It runs faster", "It might result in an infinite loop", "It returns the wrong index", "Nothing, it's fine"],
        correctIndex: 1,
        explanation: "If mid doesn't change, the loop condition low < high will always be true, causing an infinite loop.",
        difficulty: "easy"
      },
      {
        id: "bp-10",
        question: "Which of the following problems can be solved with 'Binary Search on Answer'?",
        options: ["Capacity to Ship Packages Within D Days", "Koko Eating Bananas", "Find Minimum in Rotated Sorted Array", "All of the above"],
        correctIndex: 3,
        explanation: "All these problems have a monotonic property that allows binary searching for the result.",
        difficulty: "hard"
      }
    ]
  },
  {
    id: "dynamic-programming-intro",
    title: "Dynamic Programming Intro",
    estimatedMinutes: 45,
    explanation: `Dynamic Programming (DP) is an algorithmic technique for solving complex problems by breaking them down into simpler subproblems. It is mainly used for optimization problems. To apply DP, a problem must have two key properties:
1. **Overlapping Subproblems**: The problem can be broken down into subproblems which are reused several times.
2. **Optimal Substructure**: An optimal solution to the problem contains optimal solutions to its subproblems.

There are two main approaches to DP:
- **Top-Down (Memoization)**: Start with the original problem and recursively break it down. Store the results of subproblems in a table (usually an array or hash map) to avoid redundant calculations.
- **Bottom-Up (Tabulation)**: Start with the smallest subproblems and build up to the solution for the original problem. This is usually implemented iteratively using a table.

DP is often seen as an optimization over recursion. For example, calculating the nth Fibonacci number using simple recursion takes O(2^n) time, but with DP, it takes O(n) time.`,
    realWorldExample: `Imagine you're climbing stairs. To get to the 10th step, you must have come from either the 9th or the 8th step. The number of ways to reach the 10th step is the sum of ways to reach the 9th and 8th. Instead of re-calculating the ways for the 5th step every time, you write it down once and reuse it.`,
    keyPoints: [
      "DP = Recursion + Memoization (Top-Down) or Tabulation (Bottom-Up).",
      "Requires Overlapping Subproblems and Optimal Substructure.",
      "Tabulation is usually more space-efficient (avoids call stack).",
      "Memoization is often more intuitive as it follows the recursive structure.",
      "Classic problems: Fibonacci, Longest Common Subsequence, Knapsack.",
      "State: The set of variables that uniquely identify a subproblem."
    ],
    exercises: [
      {
        title: "Fibonacci (Tabulation)",
        description: "Write an iterative function to find the nth Fibonacci number using a table.",
        hint: "Initialize an array dp = [0, 1]. Loop from 2 to n: dp[i] = dp[i-1] + dp[i-2].",
        solution: "function fib(n) {\n  if (n <= 1) return n;\n  let dp = [0, 1];\n  for (let i = 2; i <= n; i++) {\n    dp[i] = dp[i - 1] + dp[i - 2];\n  }\n  return dp[n];\n}"
      },
      {
        title: "Climbing Stairs",
        description: "You can climb 1 or 2 steps at a time. How many ways to reach step n?",
        hint: "This is identical to the Fibonacci sequence.",
        solution: "Ways(n) = Ways(n-1) + Ways(n-2) with base cases Ways(1)=1, Ways(2)=2."
      }
    ],
    quiz: [
      {
        id: "dp-1",
        question: "What are the two essential properties for Dynamic Programming?",
        options: ["Sorting and Searching", "Recursion and Loops", "Overlapping Subproblems and Optimal Substructure", "Dividing and Conquering"],
        correctIndex: 2,
        explanation: "Overlapping subproblems allow reuse of results, and optimal substructure means sub-solutions build the final solution.",
        difficulty: "easy"
      },
      {
        id: "dp-2",
        question: "What is 'Memoization' in DP?",
        options: ["The process of deleting subproblems", "Storing results of expensive function calls (Top-Down)", "Starting from the smallest subproblem (Bottom-Up)", "A way to increase memory capacity"],
        correctIndex: 1,
        explanation: "Memoization is the Top-Down approach that caches recursive results.",
        difficulty: "easy"
      },
      {
        id: "dp-3",
        question: "What is 'Tabulation' in DP?",
        options: ["The iterative Bottom-Up approach", "Writing code in a table format", "Using a database to store results", "The recursive approach"],
        correctIndex: 0,
        explanation: "Tabulation involves filling a table (usually an array) starting from the base cases.",
        difficulty: "easy"
      },
      {
        id: "dp-4",
        question: "What is the time complexity of the Fibonacci sequence using DP (Tabulation)?",
        options: ["O(2^n)", "O(n^2)", "O(n)", "O(log n)"],
        correctIndex: 2,
        explanation: "DP reduces the Fibonacci calculation to a single linear pass.",
        difficulty: "medium"
      },
      {
        id: "dp-5",
        question: "How does DP differ from Divide and Conquer?",
        options: ["DP uses recursion", "Divide and Conquer doesn't have overlapping subproblems", "DP is only for sorting", "There is no difference"],
        correctIndex: 1,
        explanation: "Divide and Conquer (like Merge Sort) splits problems into independent subproblems. DP is used when those subproblems overlap.",
        difficulty: "medium"
      },
      {
        id: "dp-6",
        question: "What is 'State' in Dynamic Programming?",
        options: ["The current line of code", "The set of parameters that uniquely identify a subproblem", "The global variables", "The boolean result"],
        correctIndex: 1,
        explanation: "The state (e.g., dp[i][j]) represents the specific instance of a subproblem we are solving.",
        difficulty: "medium"
      },
      {
        id: "dp-7",
        question: "Which approach is generally preferred if you want to avoid 'Stack Overflow' errors?",
        options: ["Top-Down (Memoization)", "Bottom-Up (Tabulation)", "Simple Recursion", "Brute Force"],
        correctIndex: 1,
        explanation: "Tabulation is iterative and doesn't consume stack space for recursion.",
        difficulty: "medium"
      },
      {
        id: "dp-8",
        question: "What is the space complexity of the standard Tabulation approach for Fibonacci?",
        options: ["O(1)", "O(n)", "O(n^2)", "O(log n)"],
        correctIndex: 1,
        explanation: "It uses an array of size N to store the results.",
        difficulty: "medium"
      },
      {
        id: "dp-9",
        question: "In the 0/1 Knapsack problem, why can't we use a Greedy approach?",
        options: ["Greedy is too slow", "We cannot take fractions of items, and local optimal choices may not lead to global optimum", "The items are not sorted", "The knapsack is too small"],
        correctIndex: 1,
        explanation: "Greedy works for the Fractional Knapsack, but for 0/1, we need to explore combinations using DP.",
        difficulty: "hard"
      },
      {
        id: "dp-10",
        question: "Can the space complexity of the Fibonacci DP be optimized to O(1)?",
        options: ["No", "Yes, by only storing the last two results", "Yes, by using a hash map", "Only for small N"],
        correctIndex: 1,
        explanation: "Since we only need dp[i-1] and dp[i-2], we can use two variables instead of a full array.",
        difficulty: "hard"
      },
      {
        id: "dp-11",
        question: "What is the result of the 'Coin Change' problem (minimum coins to make change for 11 using [1, 2, 5])?",
        options: ["2", "3", "4", "5"],
        correctIndex: 1,
        explanation: "5 + 5 + 1 = 11. (3 coins)",
        difficulty: "medium"
      },
      {
        id: "dp-12",
        question: "Which of these is a classic 2D DP problem?",
        options: ["Longest Common Subsequence", "Quick Sort", "Binary Search", "Linear Regression"],
        correctIndex: 0,
        explanation: "LCS uses a 2D table to compare characters of two strings.",
        difficulty: "hard"
      }
    ]
  },
  {
    id: "greedy-algorithms",
    title: "Greedy Algorithms",
    estimatedMinutes: 25,
    explanation: `A Greedy algorithm is an approach that builds up a solution piece by piece, always choosing the next piece that offers the most immediate (local) benefit. The main idea is that choosing a local optimum will lead to a global optimum.

Greedy algorithms are generally faster than Dynamic Programming because they don't reconsider previous choices. However, they don't always produce the optimal solution. To use Greedy, the problem must satisfy:
1. **Greedy Choice Property**: A global optimum can be reached by making a local optimal choice.
2. **Optimal Substructure**: An optimal solution to the problem contains optimal solutions to subproblems.

Common Greedy algorithms include:
- **Kruskal’s & Prim’s**: For finding Minimum Spanning Trees.
- **Dijkstra’s Algorithm**: For finding the shortest path in a weighted graph (with non-negative weights).
- **Huffman Coding**: For data compression.
- **Fractional Knapsack**: Choosing items based on value/weight ratio.`,
    realWorldExample: `Imagine you're at a grocery store and have to make change for $0.99 using the fewest coins possible. You would first take as many quarters as possible, then dimes, then nickels, and finally pennies. This local optimal choice (taking the largest coin first) leads to the global optimal solution.`,
    keyPoints: [
      "Greedy makes the best choice at each step without looking back.",
      "Faster than DP (usually O(n log n) or O(n)).",
      "Does not guarantee the best solution for all problems (e.g., 0/1 Knapsack).",
      "Requires the 'Greedy Choice Property'.",
      "Used in graph algorithms and compression.",
      "Sorting is often a prerequisite for greedy strategies."
    ],
    exercises: [
      {
        title: "Coin Change (Greedy)",
        description: "Write a function to return the coins used for a value (assume standard US denominations).",
        hint: "Start with the largest coin and take as many as you can.",
        solution: "function getChange(amount) {\n  let coins = [25, 10, 5, 1];\n  let result = [];\n  for (let coin of coins) {\n    while (amount >= coin) {\n      result.push(coin);\n      amount -= coin;\n    }\n  }\n  return result;\n}"
      },
      {
        title: "Activity Selection",
        description: "Given start and end times of activities, find the max number of non-overlapping activities.",
        hint: "Sort activities by their end times and always pick the one that finishes earliest.",
        solution: "Sort by end time. Pick the first. For next, if start >= last_end, pick it."
      }
    ],
    quiz: [
      {
        id: "gr-1",
        question: "What is the core principle of a Greedy algorithm?",
        options: ["Pick the locally optimal choice at each step", "Try all possible combinations", "Backtrack when a choice fails", "Use a table to store results"],
        correctIndex: 0,
        explanation: "Greedy algorithms make the best immediate choice available at each stage.",
        difficulty: "easy"
      },
      {
        id: "gr-2",
        question: "Which of these is a major advantage of Greedy algorithms?",
        options: ["They always find the global optimum", "They are generally faster and simpler than DP", "They use more memory", "They are only for sorting"],
        correctIndex: 1,
        explanation: "Greedy algorithms are often very efficient because they don't re-compute subproblems.",
        difficulty: "easy"
      },
      {
        id: "gr-3",
        question: "Does the Greedy approach work for the 0/1 Knapsack problem?",
        options: ["Yes, always", "No, it may not find the optimal solution", "Only if weights are equal", "Only if values are equal"],
        correctIndex: 1,
        explanation: "0/1 Knapsack requires considering combinations of items, which Greedy cannot do (it works for Fractional Knapsack though).",
        difficulty: "easy"
      },
      {
        id: "gr-4",
        question: "Which graph algorithm uses a Greedy strategy?",
        options: ["Dijkstra's Algorithm", "Breadth-First Search", "Depth-First Search", "Floyd-Warshall"],
        correctIndex: 0,
        explanation: "Dijkstra's always picks the unvisited node with the smallest distance.",
        difficulty: "medium"
      },
      {
        id: "gr-5",
        question: "In the Activity Selection problem, how should we sort activities to use Greedy?",
        options: ["By start time", "By duration", "By end time", "By value"],
        correctIndex: 2,
        explanation: "Sorting by end time allows us to pick the activity that leaves the most room for others.",
        difficulty: "medium"
      },
      {
        id: "gr-6",
        question: "Huffman Coding uses Greedy for what purpose?",
        options: ["Sorting data", "Finding shortest path", "Optimal data compression/prefix coding", "Building a heap"],
        correctIndex: 2,
        explanation: "Huffman coding builds a tree by repeatedly merging the two least frequent characters.",
        difficulty: "medium"
      },
      {
        id: "gr-7",
        question: "What is the typical time complexity of Greedy algorithms that require sorting?",
        options: ["O(n)", "O(n log n)", "O(n^2)", "O(1)"],
        correctIndex: 1,
        explanation: "Sorting takes O(n log n), and the greedy pass is usually O(n).",
        difficulty: "medium"
      },
      {
        id: "gr-8",
        question: "When is a Greedy algorithm NOT appropriate?",
        options: ["When the problem has an optimal substructure", "When the greedy choice property does not hold", "When the data is sorted", "When the data is integers"],
        correctIndex: 1,
        explanation: "If local choices don't lead to a global optimum, Greedy will fail.",
        difficulty: "hard"
      },
      {
        id: "gr-9",
        question: "Kruskal's algorithm finds the Minimum Spanning Tree by greedily picking what?",
        options: ["The shortest edge that doesn't form a cycle", "The longest edge", "The first edge", "Random edges"],
        correctIndex: 0,
        explanation: "Kruskal's sorts edges by weight and picks the smallest ones that don't create cycles.",
        difficulty: "hard"
      },
      {
        id: "gr-10",
        question: "Why does Greedy work for the Fractional Knapsack but not the 0/1 Knapsack?",
        options: ["Because you can take fractions of items", "Because sorting is easier", "Because it uses more memory", "It works for both"],
        correctIndex: 0,
        explanation: "Fractions allow us to perfectly fill the capacity using the value/weight ratio.",
        difficulty: "hard"
      }
    ]
  },
  {
    id: "divide-and-conquer",
    title: "Divide & Conquer",
    estimatedMinutes: 30,
    explanation: `Divide and Conquer is an algorithmic paradigm that breaks a problem into smaller subproblems, solves each subproblem recursively, and then combines their results to solve the original problem. It consists of three steps:
1. **Divide**: Split the problem into smaller, independent subproblems of the same type.
2. **Conquer**: Solve the subproblems recursively. If they are small enough (base case), solve them directly.
3. **Combine**: Merge the solutions of the subproblems into the solution for the original problem.

Classic examples include Merge Sort, Quick Sort, Binary Search, and Strassen's Matrix Multiplication. Divide and Conquer is particularly powerful because it can often be parallelized, as subproblems are independent.`,
    realWorldExample: `A legal trial is like Divide and Conquer. The massive case is divided into smaller issues. Different lawyers handle different witnesses or pieces of evidence. Finally, all the findings are combined to reach a verdict.`,
    keyPoints: [
      "Breaks problems into independent subproblems.",
      "Usually implemented using recursion.",
      "Different from DP (DP subproblems overlap, D&C subproblems don't).",
      "Base case is essential for the 'Conquer' step.",
      "Efficiency often comes from reducing O(n^2) problems to O(n log n).",
      "Examples: Merge Sort, Quick Sort, Binary Search."
    ],
    exercises: [
      {
        title: "Merge Step",
        description: "Write a function to merge two sorted arrays into one sorted array.",
        hint: "Use two pointers, one for each array. Compare elements and push the smaller one.",
        solution: "function merge(left, right) {\n  let res = [], i = 0, j = 0;\n  while(i < left.length && j < right.length) {\n    if(left[i] < right[j]) res.push(left[i++]);\n    else res.push(right[j++]);\n  }\n  return [...res, ...left.slice(i), ...right.slice(j)];\n}"
      },
      {
        title: "Power Function",
        description: "Calculate x^n using Divide and Conquer.",
        hint: "x^n = (x^(n/2))^2. Handle even and odd n.",
        solution: "function power(x, n) {\n  if (n === 0) return 1;\n  let half = power(x, Math.floor(n / 2));\n  if (n % 2 === 0) return half * half;\n  return x * half * half;\n}"
      }
    ],
    quiz: [
      {
        id: "dc-1",
        question: "What are the three stages of Divide and Conquer?",
        options: ["Start, Middle, End", "Divide, Conquer, Combine", "Recursive, Iterative, Final", "Sort, Search, Return"],
        correctIndex: 1,
        explanation: "Divide the problem, conquer recursively, and combine the results.",
        difficulty: "easy"
      },
      {
        id: "dc-2",
        question: "Which of these is NOT a Divide and Conquer algorithm?",
        options: ["Merge Sort", "Binary Search", "Linear Search", "Quick Sort"],
        correctIndex: 2,
        explanation: "Linear search checks every element sequentially without dividing the problem.",
        difficulty: "easy"
      },
      {
        id: "dc-3",
        question: "How does Divide and Conquer differ from Dynamic Programming?",
        options: ["D&C subproblems are independent; DP subproblems overlap", "D&C is faster", "DP uses recursion and D&C doesn't", "There is no difference"],
        correctIndex: 0,
        explanation: "In D&C, subproblems are distinct. In DP, the same subproblems are solved repeatedly.",
        difficulty: "easy"
      },
      {
        id: "dc-4",
        question: "What is the time complexity of Merge Sort, a classic D&C algorithm?",
        options: ["O(n)", "O(n log n)", "O(n^2)", "O(log n)"],
        correctIndex: 1,
        explanation: "Dividing takes log n levels, and merging at each level takes O(n).",
        difficulty: "medium"
      },
      {
        id: "dc-5",
        question: "What happens in the 'Conquer' step?",
        options: ["The problem is split", "The results are merged", "Subproblems are solved recursively or directly (base case)", "Memory is allocated"],
        correctIndex: 2,
        explanation: "Conquering is the actual solving of the subproblems.",
        difficulty: "medium"
      },
      {
        id: "dc-6",
        question: "Binary Search is a Divide and Conquer algorithm. What is its 'Combine' step?",
        options: ["Merging two arrays", "Adding two numbers", "There is effectively no combine step, as it only returns one value", "Sorting"],
        correctIndex: 2,
        explanation: "In Binary Search, once the item is found, the work is done. No merging of sub-results is needed.",
        difficulty: "medium"
      },
      {
        id: "dc-7",
        question: "Which of these algorithms uses D&C to multiply large numbers more efficiently than the standard method?",
        options: ["Bubble Sort", "Karatsuba Algorithm", "Dijkstra", "BFS"],
        correctIndex: 1,
        explanation: "The Karatsuba algorithm reduces the multiplication of two n-digit numbers to at most three multiplications of n/2 digit numbers.",
        difficulty: "hard"
      },
      {
        id: "dc-8",
        question: "What is the recurrence relation for Merge Sort?",
        options: ["T(n) = T(n-1) + 1", "T(n) = 2T(n/2) + n", "T(n) = T(n/2) + 1", "T(n) = 2T(n/2) + 1"],
        correctIndex: 1,
        explanation: "Merge sort splits the problem into 2 halves and takes linear time (n) to merge.",
        difficulty: "hard"
      },
      {
        id: "dc-9",
        question: "Can Divide and Conquer be used for finding the Closest Pair of Points in a plane?",
        options: ["Yes, in O(n log n)", "No, it's O(n^2)", "Only for 1D", "Yes, in O(n)"],
        correctIndex: 0,
        explanation: "A famous D&C algorithm solves this in O(n log n).",
        difficulty: "hard"
      },
      {
        id: "dc-10",
        question: "Which Master Theorem case applies to T(n) = 2T(n/2) + n?",
        options: ["Case 1", "Case 2", "Case 3", "Does not apply"],
        correctIndex: 1,
        explanation: "Case 2 applies when f(n) matches the complexity of the branching, leading to an extra log n factor.",
        difficulty: "hard"
      }
    ]
  },
  {
    id: "bit-manipulation",
    title: "Bit Manipulation",
    estimatedMinutes: 25,
    explanation: `Bit manipulation is the act of algorithmically manipulating bits (0s and 1s) directly. It is highly efficient because it operates at the hardware level.

Key Bitwise Operators:
- **AND (&)**: 1 if both bits are 1.
- **OR (|)**: 1 if either bit is 1.
- **XOR (^)**: 1 if bits are different.
- **NOT (~)**: Inverts all bits.
- **Left Shift (<<)**: Shifts bits to the left, equivalent to multiplying by 2^n.
- **Right Shift (>>)**: Shifts bits to the right, equivalent to dividing by 2^n.

Common tricks:
- **Check even/odd**: \`n & 1\` (0 if even, 1 if odd).
- **Check power of 2**: \`n > 0 && (n & (n - 1)) == 0\`.
- **Set a bit**: \`n | (1 << i)\`.
- **Clear a bit**: \`n & ~(1 << i)\`.
- **XOR property**: \`x ^ x = 0\`, \`x ^ 0 = x\`. This is used to find a single non-repeating element in an array where every other element appears twice.`,
    realWorldExample: `Permission systems (like in Linux) often use bits. Read (4), Write (2), and Execute (1) are represented by the first three bits. A permission of 7 (111 in binary) means all three permissions are granted. This is much more memory-efficient than storing three separate booleans.`,
    keyPoints: [
      "Operating on bits is extremely fast.",
      "XOR is self-inverting and very useful for identifying unique elements.",
      "Shifting is a fast way to multiply or divide by powers of 2.",
      "Masking is used to isolate or change specific bits.",
      "Two's complement is how negative numbers are represented.",
      "Bit manipulation is essential in systems programming and embedded devices."
    ],
    exercises: [
      {
        title: "Find Unique Element",
        description: "Given an array where every element appears twice except for one, find that element.",
        hint: "XOR all elements in the array. Duplicates will cancel out.",
        solution: "function findUnique(arr) {\n  let res = 0;\n  for (let num of arr) res ^= num;\n  return res;\n}"
      },
      {
        title: "Count Set Bits",
        description: "Count the number of 1s in the binary representation of a number.",
        hint: "Repeatedly use n = n & (n - 1) to clear the lowest set bit.",
        solution: "function countBits(n) {\n  let count = 0;\n  while (n > 0) {\n    n &= (n - 1);\n    count++;\n  }\n  return count;\n}"
      }
    ],
    quiz: [
      {
        id: "bm-1",
        question: "What is the result of 5 & 3? (Binary: 5 is 101, 3 is 011)",
        options: ["1", "7", "3", "0"],
        correctIndex: 0,
        explanation: "101 & 011 = 001, which is 1.",
        difficulty: "easy"
      },
      {
        id: "bm-2",
        question: "What does the XOR (^) operator return if both bits are the same?",
        options: ["0", "1", "Depends on the number", "Undefined"],
        correctIndex: 0,
        explanation: "XOR returns 0 for 0^0 and 1^1. It returns 1 for 0^1 and 1^0.",
        difficulty: "easy"
      },
      {
        id: "bm-3",
        question: "What is the result of 1 << 3?",
        options: ["1", "3", "8", "4"],
        correctIndex: 2,
        explanation: "1 shifted left 3 times is 2^3 = 8.",
        difficulty: "easy"
      },
      {
        id: "bm-4",
        question: "How can you check if a number N is even using bit manipulation?",
        options: ["(N & 1) == 0", "(N | 1) == 1", "N >> 1", "N ^ 1"],
        correctIndex: 0,
        explanation: "The last bit of an even number is always 0. ANDing with 1 isolates this bit.",
        difficulty: "medium"
      },
      {
        id: "bm-5",
        question: "Which operation can be used to clear the i-th bit of a number?",
        options: ["N | (1 << i)", "N & ~(1 << i)", "N ^ (1 << i)", "N >> i"],
        correctIndex: 1,
        explanation: "1 << i creates a mask with 1 at the i-th bit. ~ inverts it to have 0 at the i-th bit. ANDing clears it.",
        difficulty: "medium"
      },
      {
        id: "bm-6",
        question: "What is the binary representation of -5 using 8-bit Two's Complement?",
        options: ["00000101", "11111010", "11111011", "10000101"],
        correctIndex: 2,
        explanation: "5 is 00000101. Invert bits (11111010) and add 1 (11111011).",
        difficulty: "hard"
      },
      {
        id: "bm-7",
        question: "What does N & (N - 1) do?",
        options: ["Multiplies by 2", "Divides by 2", "Removes the lowest set bit", "Sets the lowest bit"],
        correctIndex: 2,
        explanation: "Subtracting 1 flips all bits after the lowest set bit. ANDing with N removes that bit.",
        difficulty: "hard"
      },
      {
        id: "bm-8",
        question: "How do you swap two numbers a and b without using a temporary variable?",
        options: ["a = a+b; b = a-b; a = a-b;", "a = a^b; b = a^b; a = a^b;", "Both of the above", "None of the above"],
        correctIndex: 2,
        explanation: "Both arithmetic and XOR can swap numbers without a third variable.",
        difficulty: "medium"
      },
      {
        id: "bm-9",
        question: "What is the value of ~0 (8-bit signed)?",
        options: ["0", "255", "-1", "127"],
        correctIndex: 2,
        explanation: "Inverting all 0s gives all 1s, which in Two's Complement is -1.",
        difficulty: "hard"
      },
      {
        id: "bm-10",
        question: "What is the time complexity of counting set bits using the Brian Kernighan's algorithm?",
        options: ["O(number of bits)", "O(number of set bits)", "O(1)", "O(log n)"],
        correctIndex: 1,
        explanation: "The algorithm iterates once for each set bit (1), making it O(k) where k is the number of set bits.",
        difficulty: "hard"
      }
    ]
  },
  {
    id: "time-space-complexity",
    title: "Time & Space Complexity",
    estimatedMinutes: 30,
    explanation: `Analysis of algorithms is the determination of the amount of resources (such as time and storage) necessary to execute them. We use Big O notation to describe the upper bound of these requirements.

**Time Complexity**: Measures how the runtime of an algorithm grows as the input size (n) increases.
- **O(1)**: Constant time. Runtime doesn't change with input size.
- **O(log n)**: Logarithmic time. Search space halves each step (e.g., Binary Search).
- **O(n)**: Linear time. Runtime grows proportionally to input size.
- **O(n log n)**: Log-linear. Common in efficient sorting (e.g., Merge Sort).
- **O(n^2)**: Quadratic. Common in nested loops (e.g., Bubble Sort).
- **O(2^n)**: Exponential. Common in recursive solutions without optimization.

**Space Complexity**: Measures the total amount of extra memory used by an algorithm relative to the input size. This includes the call stack for recursive functions.

Understanding complexity helps us choose the most efficient algorithm for the task at hand and predict how our code will perform at scale.`,
    realWorldExample: `Imagine you have to find a name in a phone book. If you read every page (O(n)), it might take hours. If you use the tabs to jump to the right letter and then narrow down (O(log n)), it takes seconds. That difference is the impact of algorithmic efficiency.`,
    keyPoints: [
      "Big O describes the worst-case scenario.",
      "Ignore constants and lower-order terms (e.g., O(2n + 5) becomes O(n)).",
      "Space complexity includes auxiliary space and space used by input.",
      "Recursive calls consume stack space.",
      "O(1) < O(log n) < O(n) < O(n log n) < O(n^2) < O(2^n).",
      "Analyzing complexity is crucial for system scalability."
    ],
    exercises: [
      {
        title: "Identify Complexity",
        description: "What is the time complexity of: for(i=0; i<n; i++) { for(j=0; j<n; j++) { ... } }",
        hint: "Nested loops usually result in multiplying the complexities.",
        solution: "O(n^2)"
      },
      {
        title: "Space Complexity of Recursion",
        description: "What is the space complexity of a recursive function that goes N levels deep?",
        hint: "Each call adds a frame to the stack.",
        solution: "O(N)"
      }
    ],
    quiz: [
      {
        id: "ts-1",
        question: "What does Big O notation describe?",
        options: ["The average performance", "The best-case scenario", "The upper bound (worst-case) of growth", "The exact runtime in seconds"],
        correctIndex: 2,
        explanation: "Big O gives the maximum rate of growth for an algorithm's resource usage.",
        difficulty: "easy"
      },
      {
        id: "ts-2",
        question: "Which of these is the most efficient time complexity?",
        options: ["O(n)", "O(n log n)", "O(log n)", "O(n^2)"],
        correctIndex: 2,
        explanation: "Logarithmic time (O(log n)) grows much slower than linear or quadratic time.",
        difficulty: "easy"
      },
      {
        id: "ts-3",
        question: "What is the time complexity of accessing an element in an array by its index?",
        options: ["O(1)", "O(n)", "O(log n)", "O(n^2)"],
        correctIndex: 0,
        explanation: "Arrays allow direct access via index in constant time.",
        difficulty: "easy"
      },
      {
        id: "ts-4",
        question: "What is the time complexity of the following code snippet?",
        code: "for (let i = 0; i < n; i++) {\n  console.log(i);\n}\nfor (let j = 0; j < n; j++) {\n  console.log(j);\n}",
        options: ["O(n^2)", "O(n)", "O(2n)", "O(log n)"],
        correctIndex: 1,
        explanation: "Two sequential loops result in O(n + n), which simplifies to O(n).",
        difficulty: "medium"
      },
      {
        id: "ts-5",
        question: "What is the time complexity of Binary Search?",
        options: ["O(n)", "O(n log n)", "O(log n)", "O(1)"],
        correctIndex: 2,
        explanation: "Binary search halves the input in each step, which is logarithmic growth.",
        difficulty: "medium"
      },
      {
        id: "ts-6",
        question: "If an algorithm has a time complexity of O(n^2), how much longer will it take if the input size doubles?",
        options: ["2 times longer", "4 times longer", "8 times longer", "The same"],
        correctIndex: 1,
        explanation: "(2n)^2 = 4n^2, so it takes 4 times as long.",
        difficulty: "medium"
      },
      {
        id: "ts-7",
        question: "What is 'Auxiliary Space'?",
        options: ["The space used by the input data", "Extra space or temporary space used by the algorithm", "The space on the hard drive", "The space used by the operating system"],
        correctIndex: 1,
        explanation: "Auxiliary space is the extra space used by the algorithm, excluding the input itself.",
        difficulty: "medium"
      },
      {
        id: "ts-8",
        question: "What is the time complexity of finding an element in a Hash Table (average case)?",
        options: ["O(1)", "O(n)", "O(log n)", "O(n log n)"],
        correctIndex: 0,
        explanation: "Hash tables provide constant time access on average due to hashing.",
        difficulty: "medium"
      },
      {
        id: "ts-9",
        question: "What is the worst-case space complexity of Quick Sort?",
        options: ["O(1)", "O(n)", "O(log n)", "O(n^2)"],
        correctIndex: 2,
        explanation: "While in-place, the recursive call stack takes O(log n) space on average and O(n) in the worst case.",
        difficulty: "hard"
      },
      {
        id: "ts-10",
        question: "Which of the following describes the growth of O(n!)?",
        options: ["Polynomial", "Logarithmic", "Factorial", "Exponential"],
        correctIndex: 2,
        explanation: "n! is factorial growth, which is even faster than exponential growth.",
        difficulty: "hard"
      },
      {
        id: "ts-11",
        question: "What is the complexity of merging two sorted arrays of size N and M?",
        options: ["O(N*M)", "O(N+M)", "O(log(N+M))", "O(N log N)"],
        correctIndex: 1,
        explanation: "Merging requires visiting each element in both arrays once.",
        difficulty: "hard"
      },
      {
        id: "ts-12",
        question: "If an algorithm has O(log n) complexity, what happens to the runtime when n increases from 100 to 10,000?",
        options: ["It increases 100 times", "It increases 2 times", "It increases 10 times", "It stays the same"],
        correctIndex: 1,
        explanation: "log(10,000) is twice as large as log(100) (if base is 10).",
        difficulty: "hard"
      }
    ]
  }
];
