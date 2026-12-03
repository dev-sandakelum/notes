import type { QuizData } from "@/content/types";

const quiz: QuizData = {
  slug: "04-queues",
  title: "Chapter 4 quiz: Queues",
  questions: [
    {
      prompt:
        "A queue is a linear structure where the first item inserted is the first item removed. This rule is called:",
      options: ["LIFO", "FIFO", "priority order", "stack order"],
      answer: 1,
      explanation:
        "Queues are FIFO: the first element inserted is the first removed, the opposite of the stack's LIFO.",
    },
    {
      prompt: "In a queue, insertions happen at the ___ and deletions happen at the ___.",
      options: [
        "front · rear",
        "rear · front",
        "top · top",
        "middle · front",
      ],
      answer: 1,
      explanation:
        "Enqueue adds at the rear and dequeue removes from the front; the queue is accessed from the front only.",
    },
    {
      prompt: "A linear array queue has front = 2 and rear = 5. How many elements does it hold?",
      options: ["2", "3", "4", "6"],
      answer: 2,
      explanation:
        "Number of elements = rear − front + 1 = 5 − 2 + 1 = 4.",
    },
    {
      prompt: "In printer spooling, SPOOLING stands for:",
      options: [
        "Serial Peripheral Operations Online",
        "Simultaneous Peripheral Operations Online",
        "Simple Printer Output Online",
        "System Print Order Output Line",
      ],
      answer: 1,
      explanation:
        "SPOOLING is Simultaneous Peripheral Operations Online, a classic queue application.",
    },
    {
      prompt:
        "A linear array queue has rear = MAXSIZE − 1 after several dequeues. Why can no new element be inserted?",
      options: [
        "The array is physically full",
        "Removed items only advanced front, so the free cells below front cannot be reused",
        "The front pointer must first be reset to −1",
        "The queue must be sorted before insertion",
      ],
      answer: 1,
      explanation:
        "The full test rear == MAXSIZE − 1 blocks the enqueue even though cells are free; the circular queue solves this by wrapping rear to the start.",
    },
    {
      prompt: "In the Lab 3 circular queue, which condition reports that the queue is FULL?",
      options: [
        "front == rear",
        "rear == SIZE − 1",
        "(front == 0 && rear == SIZE − 1) || (front == rear + 1)",
        "front == −1 && rear == −1",
      ],
      answer: 2,
      explanation:
        "The lab tests both the straight fill and the wrapped fill; front == −1 && rear == −1 is the empty test instead.",
    },
  ],
};

export default quiz;
