import type { QuizData } from "@/content/types";

const quiz: QuizData = {
  slug: "11-heaps-and-heap-sort",
  title: "Chapter 11 quiz: Heaps & heap sort",
  questions: [
    {
      prompt: "A heap must always be which kind of binary tree?",
      options: [
        "A complete binary tree",
        "A full binary tree",
        "A perfect binary tree",
        "Any shape is allowed",
      ],
      answer: 0,
      explanation:
        "All levels must be full except possibly the last, and the last level has all keys as left as possible: a complete binary tree.",
    },
    {
      prompt: "In a max-heap, the largest element always sits:",
      options: [
        "at the leftmost leaf",
        "at the root",
        "at the rightmost leaf",
        "in the middle level",
      ],
      answer: 1,
      explanation:
        "Every parent is ≥ its children, so the maximum value sits at the root, ready to be extracted.",
    },
    {
      prompt: "Which statement about heaps is TRUE?",
      options: [
        "Duplicate values are not allowed",
        "The left child must be smaller than the right child",
        "A heap follows all the Binary Search tree rules",
        "Duplicates are allowed and sibling order does not matter",
      ],
      answer: 3,
      explanation:
        "There is no restriction against duplicate values, and only the parent-vs-children ordering matters; a heap is not a BST.",
    },
    {
      prompt: "In a 0-based heap array, the children of index i sit at:",
      options: [
        "2i and 2i + 1",
        "2i + 1 and 2i + 2",
        "i + 1 and i + 2",
        "i/2 and i/2 + 1",
      ],
      answer: 1,
      explanation:
        "Left child at (2·i) + 1 and right child at (2·i) + 2; the parent of i is at (i − 1) / 2.",
    },
    {
      prompt: "Build Heap runs Heapify:",
      options: [
        "top-down, starting at the root",
        "bottom-up, starting at the last parent",
        "only on the leaves",
        "only on the root",
      ],
      answer: 1,
      explanation:
        "The elements in A[n/2+1..n] are all leaves already, so BUILD_HEAP heapifies the remaining nodes from the bottom up.",
    },
    {
      prompt:
        "Unlike the other n log n sorts, heap sort's space complexity is O(1) because:",
      options: [
        "it copies the array once",
        "the heap is stored on disk",
        "the algorithm is not recursive",
        "n is always small",
      ],
      answer: 2,
      explanation:
        "The heap sort algorithm is not recursive and works in place, so its memory efficiency is constant, O(1).",
    },
  ],
};

export default quiz;
