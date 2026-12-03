import type { QuizData } from "@/content/types";

const quiz: QuizData = {
  slug: "15-master-cheat-sheet",
  title: "Chapter 15 quiz: Master cheat sheet",
  questions: [
    {
      prompt: "Which traversal of a BST outputs the keys in sorted order?",
      options: ["Pre-order", "In-order", "Post-order", "Level order"],
      answer: 1,
      explanation:
        "Left subtree (smaller keys), node, right subtree (greater keys): the visit order always ascends.",
    },
    {
      prompt: "In a 0-based heap array, the children of node i sit at:",
      options: [
        "i+1 and i+2",
        "2i and 2i+1",
        "2i+1 and 2i+2",
        "i/2 and i/2+1",
      ],
      answer: 2,
      explanation:
        "With 0-based indexing the children of i are 2i+1 and 2i+2; heapify starts at n/2 − 1.",
    },
    {
      prompt: "Summing letter positions, the key 'cats' (c=3, a=1, t=20, s=19) hashes to:",
      options: ["34", "43", "52", "91"],
      answer: 1,
      explanation:
        "3 + 1 + 20 + 19 = 43, ready to be folded into the table with 43 % tableSize.",
    },
    {
      prompt: "How many edges does a complete graph with 5 vertices have?",
      options: ["5", "10", "20", "25"],
      answer: 1,
      explanation:
        "n(n−1)/2 = 5×4/2 = 10 edges; each of the 5 nodes has n − 1 = 4 edges.",
    },
    {
      prompt: "How much extra space does quick sort really need?",
      options: [
        "O(1) in every case",
        "O(log n) average and O(n) worst",
        "O(n log n)",
        "O(n²)",
      ],
      answer: 1,
      explanation:
        "The slide's O(n log n) space is an erratum; the recursion depth is O(log n) on average and O(n) in the worst case.",
    },
    {
      prompt:
        "An array queue holds elements from front to rear. How many elements does it contain?",
      options: [
        "rear − front",
        "rear − front + 1",
        "front − rear + 1",
        "rear + front",
      ],
      answer: 1,
      explanation:
        "Both ends are included, so count = rear − front + 1; a circular queue instead checks the full and empty tests.",
    },
  ],
};

export default quiz;
