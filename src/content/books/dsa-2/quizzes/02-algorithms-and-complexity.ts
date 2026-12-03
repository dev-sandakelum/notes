import type { QuizData } from "@/content/types";

const quiz: QuizData = {
  slug: "02-algorithms-and-complexity",
  title: "Chapter 2 quiz: Algorithms & complexity",
  questions: [
    {
      prompt: "Which is NOT one of the five properties of an algorithm?",
      options: ["Input", "Output", "Finiteness", "Reusability"],
      answer: 3,
      explanation:
        "The five properties are input, output, definiteness, finiteness and correctness; reusability is a design goal, not a property.",
    },
    {
      prompt:
        "int cal(int b) { return b*b; } needs 2 bytes for b and 2 bytes for the return value. Its space complexity is:",
      options: [
        "O(N)",
        "O(N²)",
        "Constant: 4 bytes for any input",
        "O(log N)",
      ],
      answer: 2,
      explanation:
        "The space stays a fixed 2 + 2 = 4 bytes whatever the input, which is constant space complexity.",
    },
    {
      prompt:
        "Algorithm 1 runs 5n²+2n+1 steps and Algorithm 2 runs 10n²+8n+3. In Big-Oh terms:",
      options: [
        "Algorithm 1 is O(n), Algorithm 2 is O(n²)",
        "Both are O(n²)",
        "Both are O(n)",
        "They cannot be compared",
      ],
      answer: 1,
      explanation:
        "Keeping only the most significant term and dropping constants, both algorithms are O(n²).",
    },
    {
      prompt: "Big-Oh notation describes:",
      options: [
        "the lower bound, like the best case",
        "the exact number of operations",
        "an upper bound, matching the worst case",
        "the compiler's time estimate",
      ],
      answer: 2,
      explanation:
        "O gives an upper bound, f(n) ≤ C·g(n) for n ≥ n₀, which is why it suits worst-case analysis.",
    },
    {
      prompt: "Insertion into an unordered array costs:",
      options: ["O(1)", "O(N)", "O(log N)", "O(N²)"],
      answer: 0,
      explanation:
        "A new item can be appended without shifting, so insertion is O(1); in an ordered array insertion is O(N).",
    },
    {
      prompt:
        "Line-by-line counting of the sum-of-cubes loop totals 1 + (2N+2) + 4N + 1 units. The time complexity is:",
      options: ["O(6N + 4)", "O(N²)", "O(N)", "O(1)"],
      answer: 2,
      explanation:
        "The total 6N + 4 drops its constant 4 and coefficient 6, leaving the dominant term N, so the loop is O(N).",
    },
  ],
};

export default quiz;
