import type { QuizData } from "@/content/types";

const quiz: QuizData = {
  slug: "01-introduction-to-dsa",
  title: "Chapter 1 quiz: Introduction to DSA",
  questions: [
    {
      prompt: "Which definition matches an algorithm?",
      options: [
        "A step-by-step procedure which can be applied to data to achieve some goal",
        "The manner in which data is represented in the computer",
        "A group of data elements grouped together under one name",
        "A collection of facts from which conclusions may be drawn",
      ],
      answer: 0,
      explanation:
        "An algorithm is a step-by-step procedure applied to data to achieve a goal; the second option defines a data structure and the last defines data.",
    },
    {
      prompt: "Which data structure is dynamic, expanding and shrinking at run time?",
      options: ["Array", "Ordered array", "Linked list", "Structure"],
      answer: 2,
      explanation:
        "A linked list grows and shrinks at run time through pointers; arrays are static, with size fixed at compile time.",
    },
    {
      prompt: "Which of these is a non-primitive (abstract) data structure?",
      options: ["Integer", "Float", "Stack", "Char"],
      answer: 2,
      explanation:
        "Integer, Float, Boolean and Char are primitive; Stack, Queue, Linked List, Tree and Graph are non-primitive.",
    },
    {
      prompt: "Which of these is NOT one of the six operations on data structures?",
      options: ["Traversing", "Merging", "Sorting", "Encoding"],
      answer: 3,
      explanation:
        "The six operations are traversing, searching, insertion, deletion, sorting and merging; encoding is not on the list.",
    },
    {
      prompt: "According to the structure comparison table, which structure gives very fast access when the index is known?",
      options: ["Linked list", "Array", "Stack", "Queue"],
      answer: 1,
      explanation:
        "Arrays give very fast access when the index is known, at the cost of slow search, slow deletion and fixed size.",
    },
    {
      prompt: "In Lab 1's twice(int *val) function, calling twice(&num) does what?",
      options: [
        "Doubles a copy, leaving num unchanged",
        "Doubles the original num through the pointer",
        "Stores the address of num inside num",
        "Fails to compile",
      ],
      answer: 1,
      explanation:
        "The function receives an address, so *val = *val * 2 updates the caller's variable; this is pass by reference.",
    },
  ],
};

export default quiz;
