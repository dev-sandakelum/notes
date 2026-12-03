import type { QuizData } from "@/content/types";

const quiz: QuizData = {
  slug: "08-tree-traversals",
  title: "Chapter 8 quiz: Tree traversals",
  questions: [
    {
      prompt: "Which traversal processes the root first?",
      options: ["Inorder", "Preorder", "Postorder", "Level order"],
      answer: 1,
      explanation:
        "Preorder means process the root, then all subtrees left to right, so the root is always printed first.",
    },
    {
      prompt: "On the lecture tree 1(2(4,5),3), the inorder traversal gives:",
      options: ["1 2 4 5 3", "4 2 5 1 3", "4 5 2 3 1", "1 2 3 4 5"],
      answer: 1,
      explanation:
        "Inorder is Left, Root, Right: 4 and 5 sit under 2, so 4 2 5, then 1, then 3 gives 4 2 5 1 3.",
    },
    {
      prompt: "In the path-tracing trick, preorder processes a node when the path passes:",
      options: [
        "Underneath the node",
        "Up the right side of the node",
        "Down the left side of the node",
        "Through the root only",
      ],
      answer: 2,
      explanation:
        "Down the left side is preorder, underneath is inorder, and up the right side is postorder.",
    },
    {
      prompt: "The breadth-first (level order) traversal of 1(2(4,5),3) is:",
      options: ["1 2 3 4 5", "1 2 4 5 3", "4 5 2 3 1", "4 2 5 1 3"],
      answer: 0,
      explanation:
        "Level order reads level by level, left to right: 1, then 2 and 3, then 4 and 5.",
    },
    {
      prompt: "The postfix form of 4 × (3 + 8) is:",
      options: ["* 4 + 3 8", "4 3 8 + *", "4 * (3 + 8)", "4 3 + 8 *"],
      answer: 1,
      explanation:
        "Postorder puts each operator after its operands: 4, 3, 8, then +, then * gives 4 3 8 + *.",
    },
    {
      prompt: "The slide's table pairs N = 8192 with log₂N = 14. The correct value is:",
      options: ["12", "13", "14", "15"],
      answer: 1,
      explanation:
        "2¹³ = 8192, so log₂ 8192 = 13. The slide row is a typo; its 16384 row prints 13 where 14 is correct.",
    },
  ],
};

export default quiz;
