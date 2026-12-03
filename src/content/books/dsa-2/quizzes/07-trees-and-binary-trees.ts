import type { QuizData } from "@/content/types";

const quiz: QuizData = {
  slug: "07-trees-and-binary-trees",
  title: "Chapter 7 quiz: Trees & binary trees",
  questions: [
    {
      prompt: "The depth of a node is:",
      options: [
        "the number of its children",
        "the number of its ancestors",
        "the number of leaves below it",
        "always equal to 1",
      ],
      answer: 1,
      explanation:
        "Depth counts a node's ancestors, so the root has depth 0; the height of the tree is the maximum depth.",
    },
    {
      prompt: "With this course's convention, the root of a tree sits at level:",
      options: ["0", "1", "−1", "it depends on the depth"],
      answer: 0,
      explanation:
        "The level of the root is 0; a node at level 2 is two edges below the root.",
    },
    {
      prompt: "Which statement about binary trees is true?",
      options: [
        "Every binary tree is a binary search tree",
        "Every node has at most two children",
        "All leaves must sit on the same level",
        "Every internal node has exactly two children",
      ],
      answer: 1,
      explanation:
        "Binary means at most two children, named left and right; the left-less, right-greater order property is what makes a BST, and symmetry is not required.",
    },
    {
      prompt: "Level 2 of a binary tree can hold at most how many nodes?",
      options: ["2", "3", "4", "8"],
      answer: 2,
      explanation:
        "At most 2^L nodes fit at level L, so level 2 holds 2² = 4; equivalently, level L+1 holds at most 2m when level L holds m.",
    },
    {
      prompt: "A strictly binary tree with 4 leaf nodes has how many nodes in total?",
      options: ["5", "6", "7", "8"],
      answer: 2,
      explanation:
        "In a strictly binary tree, n leaves always give 2n − 1 nodes: 2 × 4 − 1 = 7.",
    },
    {
      prompt: "Searching a balanced binary tree with 7 nodes visits at most how many nodes?",
      options: ["1", "3", "7", "8"],
      answer: 1,
      explanation:
        "The worst search depth is L = log₂(7+1) = 3; the same keys in a degenerate chain A→B→C→D→E→F→G need 7 visits.",
    },
  ],
};

export default quiz;
