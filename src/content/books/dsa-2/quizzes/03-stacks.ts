import type { QuizData } from "@/content/types";

const quiz: QuizData = {
  slug: "03-stacks",
  title: "Chapter 3 quiz: Stacks",
  questions: [
    {
      prompt: "A stack is a linear data structure where insertion and deletion happen:",
      options: [
        "at both ends",
        "only at one end, called the top",
        "anywhere in the middle",
        "at the front only",
      ],
      answer: 1,
      explanation:
        "All pushes and pops go through the top of the stack; the middle and the other end are restricted.",
    },
    {
      prompt: "TOP = 3 in an array stack of MAX = 5. How many elements does it hold?",
      options: ["3", "4", "5", "2"],
      answer: 1,
      explanation:
        "With TOP starting at −1, TOP = 3 means positions 0 to 3 are filled, which is 4 elements.",
    },
    {
      prompt: "Which expression is the postfix form of A * B + C / D?",
      options: ["AB*CD/+", "+*AB/CD", "AB+C*D/", "*A+B/CD"],
      answer: 0,
      explanation:
        "A*B becomes AB*, C/D becomes CD/, and the final + joins them: AB*CD/+.",
    },
    {
      prompt: "Evaluating the postfix expression 6 2 3 + − 3 8 2 / + * gives:",
      options: ["1", "7", "13", "−3"],
      answer: 1,
      explanation:
        "Stack trace: 6 2 3 → + gives 5 → − gives 6−5 = 1 → 3 8 2 → / gives 4 → + gives 3+4 = 7 → * gives 1×7 = 7.",
    },
    {
      prompt: "Which is NOT listed as a use of stacks in the lecture?",
      options: [
        "Implementing recursion",
        "Reversing character strings",
        "Evaluating arithmetic expressions",
        "Printer spooling",
      ],
      answer: 3,
      explanation:
        "Printer spooling is a queue application; stacks serve recursion, reversal and expression evaluation.",
    },
    {
      prompt: "The linked-list implementation of a stack pushes a new node:",
      options: [
        "at the tail, like a queue",
        "at the head, making it the new top",
        "in sorted position",
        "after counting all nodes",
      ],
      answer: 1,
      explanation:
        "Push points the new node's next at the old head and moves top to the new node, keeping push and pop O(1).",
    },
  ],
};

export default quiz;
