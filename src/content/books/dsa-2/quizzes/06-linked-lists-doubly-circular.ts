import type { QuizData } from "@/content/types";

const quiz: QuizData = {
  slug: "06-linked-lists-doubly-circular",
  title: "Chapter 6 quiz: Linked lists: doubly & circular",
  questions: [
    {
      prompt: "Why choose a doubly linked list over a singly linked one?",
      options: [
        "It uses less memory per node",
        "It reaches the predecessor node quickly",
        "It needs no malloc calls",
        "It keeps the nodes sorted",
      ],
      answer: 1,
      explanation:
        "The prev pointer gives quick access to the predecessor, so deleting a node you already hold a pointer to avoids the traversal a singly list needs.",
    },
    {
      prompt: "In the middle insertion code, which line must run BEFORE pCur->right = pNew?",
      options: [
        "pNew->data = 64;",
        "pCur->right->left = pNew;",
        "pNew->left = pCur;",
        "free(pCur);",
      ],
      answer: 1,
      explanation:
        "pCur->right->left = pNew must run first: once pCur->right changes, the old successor (124) is no longer reachable from pCur.",
    },
    {
      prompt: "Deleting the only node of a doubly linked list leaves:",
      options: [
        "head pointing at freed memory",
        "head = NULL",
        "the trailer sentinel as head",
        "an infinite loop",
      ],
      answer: 1,
      explanation:
        "With a single node there is nothing to relink, so the code sets head = NULL after freeing the node.",
    },
    {
      prompt: "A queue built on a circular linked list needs how many external pointers?",
      options: [
        "Two: FRONT and REAR",
        "One: to the last inserted node",
        "Three: head, tail and size",
        "None at all",
      ],
      answer: 1,
      explanation:
        "Only one pointer to the last node is needed; front is next of last, unlike the two-pointer FRONT and REAR version.",
    },
    {
      prompt: "Which is a listed application of circular linked lists?",
      options: [
        "Round-robin scheduling in operating systems",
        "Binary search on arrays",
        "Hashing with chaining",
        "Quicksort partitioning",
      ],
      answer: 0,
      explanation:
        "The OS keeps applications on a circular list and cycles round, giving each a time slice; multiplayer games use the same trick with players.",
    },
    {
      prompt: "In the linked-list stack, after pushes 25, 32, 50 and 99, the first pop returns:",
      options: ["25", "32", "99", "the head address"],
      answer: 2,
      explanation:
        "Every push lands at the head, so 99 is the top and pops first: last in, first out.",
    },
  ],
};

export default quiz;
