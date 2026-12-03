import type { QuizData } from "@/content/types";

const quiz: QuizData = {
  slug: "05-linked-lists-singly",
  title: "Chapter 5 quiz: Linked lists: singly",
  questions: [
    {
      prompt: "Each node of a singly linked list contains:",
      options: [
        "only data",
        "data and a pointer to the next node",
        "two data fields",
        "a pointer to the previous node",
      ],
      answer: 1,
      explanation:
        "A node holds its data plus a self-referencing pointer Next to the following node; the last node's Next is NULL.",
    },
    {
      prompt: "Which is an advantage of a linked list over an array?",
      options: [
        "Random access in one step",
        "Better cache locality",
        "Dynamic size",
        "No per-element memory overhead",
      ],
      answer: 2,
      explanation:
        "Linked lists have dynamic size and allow easy insertion and deletion without shifting; random access and cache locality belong to arrays.",
    },
    {
      prompt: "Why can binary search NOT be used on a singly linked list?",
      options: [
        "The list is always sorted",
        "There is no random access: traversal must be sequential from the first node",
        "The nodes are too small",
        "malloc does not allow it",
      ],
      answer: 1,
      explanation:
        "Reaching the middle element needs a walk from the head, so the quick jumps that binary search relies on are impossible.",
    },
    {
      prompt:
        "After one->next = two; two->next = three; three->next = NULL; head = one, what does head point to?",
      options: ["three", "two", "one, the first node", "NULL"],
      answer: 2,
      explanation:
        "head is assigned one, the first node; the chain then runs one → two → three → NULL.",
    },
    {
      prompt: "The three steps for deleting a node from a linked list are:",
      options: [
        "free the node, find the previous node, shift elements",
        "find the previous node, change its next pointer, free() the node",
        "sort the list, remove the node, reverse the list",
        "count the nodes, swap data, delete the head",
      ],
      answer: 1,
      explanation:
        "First find the previous node, then change its next to skip the victim, then free() the node's memory.",
    },
    {
      prompt: "malloc() allocates memory for new nodes from:",
      options: [
        "the stack",
        "the heap, during execution",
        "the code segment",
        "the array",
      ],
      answer: 1,
      explanation:
        "malloc() returns heap memory at run time, which is why a linked list can grow while the program runs.",
    },
  ],
};

export default quiz;
