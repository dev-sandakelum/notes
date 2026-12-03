import type { QuizData } from "@/content/types";

const quiz: QuizData = {
  slug: "10-avl-and-red-black-trees",
  title: "Chapter 10 quiz: AVL & red-black trees",
  questions: [
    {
      prompt: "The balance factor of a node is defined as:",
      options: [
        "height(right subtree) − height(left subtree)",
        "height(left subtree) − height(right subtree)",
        "number of left children − number of right children",
        "height of the tree − depth of the node",
      ],
      answer: 1,
      explanation:
        "BF = height of the left subtree minus the height of the right subtree, and every node must keep it at −1, 0 or +1.",
    },
    {
      prompt:
        "Which balance factors may a node of an AVL tree have?",
      options: [
        "Only 0",
        "−1, 0 and +1",
        "−2 to +2",
        "Any value, as long as it is a BST",
      ],
      answer: 1,
      explanation:
        "The balance factor of every node is no more than 1, so only −1, 0 and +1 are legal. One node at ±2 disqualifies the tree.",
    },
    {
      prompt:
        "Inserting 1, 2, 3 into an empty AVL tree ends with which node as the root?",
      options: ["1", "2", "3", "4"],
      answer: 1,
      explanation:
        "After 3 lands, node 1 has BF = −2 (inserted right of right: RR case), so a single left rotation lifts 2 to the root with children 1 and 3.",
    },
    {
      prompt:
        "A node has BF = +2, and the new key was inserted into the right subtree of its left child. The cure is:",
      options: [
        "a single right rotation",
        "a single left rotation",
        "a left rotation on the child, then a right rotation on the node",
        "a right rotation on the child, then a left rotation on the node",
      ],
      answer: 2,
      explanation:
        "Right subtree of the left child is the LR case: one left rotation on the child first, then one right rotation on the node.",
    },
    {
      prompt: "Which statement about red-black trees is FALSE?",
      options: [
        "The root node must be coloured black",
        "Every new node is inserted with red colour",
        "A red node may have a red child",
        "All paths must hold the same number of black nodes",
      ],
      answer: 2,
      explanation:
        "Rule 3: the children of a red node must be black, so two consecutive red nodes are never allowed.",
    },
    {
      prompt:
        "During red-black insertion, the new red node's parent is red and the parent's sibling is also red. The lecture's fix is to:",
      options: [
        "make a suitable rotation and recolor",
        "recolor and recheck",
        "delete the sibling",
        "recolour the root black and stop",
      ],
      answer: 1,
      explanation:
        "Step 7: a red sibling means recolor and recheck, repeating until the tree becomes a red-black tree. Rotation plus recolor is reserved for a black or NULL sibling.",
    },
  ],
};

export default quiz;
