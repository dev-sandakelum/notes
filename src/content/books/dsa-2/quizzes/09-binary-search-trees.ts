import type { QuizData } from "@/content/types";

const quiz: QuizData = {
  slug: "09-binary-search-trees",
  title: "Chapter 9 quiz: Binary search trees",
  questions: [
    {
      prompt: "In a BST, the left subtree of any node contains only keys:",
      options: [
        "Greater than the node's key",
        "Less than the node's key",
        "Equal to the node's key",
        "In any order",
      ],
      answer: 1,
      explanation:
        "The search order property keeps smaller keys in the left subtree and greater keys in the right, at every node.",
    },
    {
      prompt: "During TreeSearch, key k is smaller than key(v). The next call is:",
      options: [
        "TreeSearch(k, T.right(v))",
        "TreeSearch(k, T.left(v))",
        "return v",
        "TreeSearch(k, root)",
      ],
      answer: 1,
      explanation:
        "Smaller keys live in the left subtree, so the search recurses left; going right here is the classic mistake.",
    },
    {
      prompt: "find(4) on the tree 6(2(1,4),9(8,NULL)) visits which nodes, in order?",
      options: ["6, 2, 4", "6, 9, 8", "2, 1, 4", "6, 2, 1"],
      answer: 0,
      explanation:
        "4 &lt; 6 goes left to 2, 4 &gt; 2 goes right to 4, and there the keys match.",
    },
    {
      prompt: "Inserting 63 into the lecture tree (50, 76, 65, 59 below) ends with 63 as:",
      options: [
        "The left child of 65",
        "The right child of 59",
        "The left child of 50",
        "The right child of 76",
      ],
      answer: 1,
      explanation:
        "63 &gt; 50 goes right, 63 &lt; 76 goes left, 63 &lt; 65 goes left, 63 &gt; 59: it becomes 59's right child.",
    },
    {
      prompt: "The in-order predecessor of a node is:",
      options: [
        "The smallest element of the right sub tree",
        "The largest element of the left sub tree",
        "Its parent node",
        "The tree's root",
      ],
      answer: 1,
      explanation:
        "Predecessor means the previous key in sorted order: the rightmost, largest node of the left subtree.",
    },
    {
      prompt: "The worst-case cost of searching a degenerate BST (built from sorted insertions) is:",
      options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
      answer: 2,
      explanation:
        "A degenerate BST is a linked list, so a search can walk every one of the n nodes.",
    },
  ],
};

export default quiz;
