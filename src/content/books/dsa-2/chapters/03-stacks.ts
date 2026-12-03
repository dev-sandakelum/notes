import type { ChapterData } from "@/content/types";

/**
 * DSA 2.0 · Chapter 3: Stacks (Lecture 2 · Lab 2).
 *
 * Mind map chapter: root > topic > subtopic > point. Only `note` fields
 * are prose (short, italic); everything else is short points, tables and
 * code. Sources: Lecture 2 slides, Lab 2 sheet, C reference snippets
 * adapted from DSA-in-C-Programing (MIT) where credited.
 */
const chapter: ChapterData = {
  meta: {
    slug: "03-stacks",
    number: 3,
    title: "Stacks",
    subtitle: "Mind map · Lecture 2 · Lab 2",
    kind: "topic",
    words: 780,
    minutes: 6,
  },
  blocks: [
    {
      type: "paragraph",
      html: "<i>Explore the map: tap the <b>&lt;</b> buttons to fold branches, drag to pan, scroll or pinch to zoom, and tap any node to open its side panel with notes, live players, calculators and code.</i>",
    },
    {
      type: "mindmap",
      alt: "Stacks mind map: LIFO principle, ADT operations, TOP bookkeeping, implementations, infix prefix postfix notation, uses of stacks and Lab 2 exercises",
      hint: "Tap a node to open its details",
      root: {
        id: "stacks",
        label: "Stacks",
        panel: {
          note: "A stack stores and retrieves data at one end only, so the last element in is always the first one out.",
          points: [
            "<b>Linear</b> structure, access at the <b>top</b> only",
            "Insert = <b>push</b>, remove = <b>pop</b>",
            "Removed in reverse order of insertion: <b>LIFO</b>",
            "Name comes from the spring-loaded plate dispenser",
          ],
          complexity: {
            head: ["Operation", "Array", "Linked list"],
            rows: [
              ["Push", "O(1)", "O(1)"],
              ["Pop", "O(1)", "O(1)"],
              ["Peek", "O(1)", "O(1)"],
              ["Search", "O(n)", "O(n)"],
              ["Space", "fixed (MAX)", "grows per node"],
            ],
            caption: "Cost",
          },
          quiz: [
            {
              q: "Which element can be removed from a stack?",
              options: ["Any element", "The bottom element", "The most recently pushed one", "The smallest one"],
              answer: 2,
              why: "Only the top item is accessible; pop removes the last element pushed (LIFO).",
            },
            {
              q: "TOP is initialised to which value in the array version?",
              options: ["0", "1", "MAX", "−1"],
              answer: 3,
              why: "TOP = −1 means empty; the first push makes TOP = 0.",
            },
          ],
        },
        children: [
          {
            id: "lifo",
            label: "LIFO principle",
            panel: {
              note: "Like a stack of plates: you can only touch the top plate, and removing it exposes the next one.",
              points: [
                "Insertion and deletion at <b>one end only</b> (the top)",
                "Restricted from the middle and the end",
                "A stack is a <b>constantly changing</b> object",
                "Browser history and editor undo work this way",
              ],
            },
            children: [
              { id: "lifo-reverse", label: "reverse order of insertion" },
              { id: "lifo-plate", label: "plate dispenser analogy" },
              {
                id: "lifo-examples",
                label: "everyday examples",
                panel: {
                  points: [
                    "Stack of plates or newspapers",
                    "Browser back button: URLs pushed, back pops",
                    "Text editor undo",
                  ],
                },
                children: [
                  { id: "lifo-ex-browser", label: "browser back button" },
                  { id: "lifo-ex-undo", label: "editor undo" },
                ],
              },
            ],
          },
          {
            id: "ops",
            label: "ADT operations",
            panel: {
              note: "The stack ADT lists what the operations do, not how they are coded.",
              points: [
                "User defines <code>MAX_ITEMS</code> and <code>ItemType</code>",
                "Operations: MakeEmpty, IsEmpty, IsFull, Push, Pop, Peek",
                "Push needs the stack <b>not full</b>",
                "Pop needs the stack <b>not empty</b>",
              ],
            },
            children: [
              {
                id: "push",
                label: "Push(item)",
                panel: {
                  note: "Check for overflow first, then grow TOP by one and store the item.",
                  viz: { kind: "stack", caption: "Push and pop on an array stack of 6 slots" },
                  code: {
                    title: "Push (array implementation)",
                    file: "stack.c",
                    lines: [
                      "void push(Stack *s, int item) {",
                      "  if (s->TOP == MAX - 1) {",
                      '    printf("Stack is full");',
                      "    return;",
                      "  }",
                      "  s->TOP = s->TOP + 1;",
                      "  s->ele[s->TOP] = item;",
                      "}",
                    ],
                    steps: [
                      { line: 2, note: "Overflow guard: TOP at MAX−1 means the array is full." },
                      { line: 3, note: "Report overflow and refuse the push." },
                      { line: 6, note: "Move TOP up by one." },
                      { line: 7, note: "Store the new item at the top position." },
                    ],
                  },
                  mistakes: [
                    "Pushing without checking IsFull writes past the array",
                    "Storing the item before moving TOP",
                  ],
                },
                children: [
                  { id: "push-pre", label: "precondition: not full" },
                  { id: "push-post", label: "new item becomes top" },
                ],
              },
              {
                id: "pop",
                label: "Pop()",
                panel: {
                  note: "Copy the top item out, then shrink TOP by one.",
                  code: {
                    title: "Pop (array implementation)",
                    file: "stack.c",
                    lines: [
                      "int pop(Stack *s, int *item) {",
                      "  if (s->TOP == -1) {",
                      '    printf("Stack is empty");',
                      "    return -1;",
                      "  }",
                      "  *item = s->ele[s->TOP];",
                      "  s->TOP = s->TOP - 1;",
                      "  return 0;",
                      "}",
                    ],
                    steps: [
                      { line: 2, note: "Underflow guard: TOP = −1 means empty." },
                      { line: 6, note: "Copy the top element out for the caller." },
                      { line: 7, note: "Move TOP down by one; the slot is free again." },
                    ],
                  },
                  mistakes: [
                    "Popping an empty stack (underflow)",
                    "Forgetting that pop returns a copy of the removed element",
                  ],
                },
                children: [
                  { id: "pop-pre", label: "precondition: not empty" },
                  { id: "pop-post", label: "returns removed element" },
                ],
              },
              {
                id: "peek",
                label: "Peek / Top()",
                panel: {
                  points: [
                    "Reads the top element <b>without removing</b> it",
                    "Also called Top()",
                  ],
                },
              },
              {
                id: "checks",
                label: "IsEmpty · IsFull · MakeEmpty",
                panel: {
                  points: [
                    "<code>IsEmpty</code>: TOP == −1",
                    "<code>IsFull</code>: TOP == MAX",
                    "<code>MakeEmpty</code>: reset to the empty state",
                  ],
                },
              },
            ],
          },
          {
            id: "top",
            label: "TOP bookkeeping",
            panel: {
              note: "The TOP pointer is the whole state of an array stack.",
              complexity: {
                head: ["TOP value", "Meaning"],
                rows: [
                  ["−1", "empty stack"],
                  ["0", "first element just added"],
                  ["N − 1", "full (N = MAX)"],
                  ["N", "overflow"],
                ],
                caption: "Position of TOP",
              },
              examples: [
                "Size 6 stack: max TOP = 5, empty TOP = −1",
                "After push: TOP = TOP + 1",
                "After pop: TOP = TOP − 1",
              ],
            },
            children: [
              { id: "top-init", label: "start at −1" },
              { id: "top-push", label: "push: TOP + 1" },
              { id: "top-pop", label: "pop: TOP − 1" },
              { id: "top-full", label: "full: TOP = N − 1" },
            ],
          },
          {
            id: "impl",
            label: "Implementations",
            panel: {
              note: "Three ways to build the same ADT; the choice depends on the application.",
              complexity: {
                head: ["Version", "Good", "Bad"],
                rows: [
                  ["Array", "best performance", "fixed size"],
                  ["Linked list", "O(1) push/pop, unlimited size", "slowest common case"],
                  ["Vector", "grows", "language dependent"],
                ],
                caption: "Options",
              },
              viz: { kind: "linkedList", caption: "Push and pop at the head of a linked list stack" },
            },
            children: [
              {
                id: "impl-array",
                label: "array",
                panel: {
                  points: [
                    "<code>struct stack { int arr[Max]; int top; }</code>",
                    "Lab 2 Q1 menu: push, pop, display, exit",
                  ],
                },
              },
              {
                id: "impl-ll",
                label: "linked list",
                panel: {
                  points: [
                    "Push inserts a new node at the <b>head</b>",
                    "Pop removes the head node and frees it",
                    "No fixed size: works for unlimited values",
                  ],
                  code: {
                    title: "Stack via linked list (Lecture 5)",
                    file: "llstack.c",
                    lines: [
                      "int pop() {",
                      "  node *tmp;",
                      "  int n;",
                      "  tmp = top;",
                      "  n = tmp->data;",
                      "  top = top->next;",
                      "  free(tmp);",
                      "  return n;",
                      "}",
                    ],
                    steps: [
                      { line: 4, note: "Temporarily hold the top node." },
                      { line: 5, note: "Save its data to return later." },
                      { line: 6, note: "Move top to the next node down." },
                      { line: 7, note: "Give the old node back to the heap." },
                      { line: 8, note: "Hand the popped value to the caller." },
                    ],
                  },
                },
              },
            ],
          },
          {
            id: "notation",
            label: "Infix · prefix · postfix",
            panel: {
              note: "Compilers convert infix expressions like 2+4/5*(7−9) into postfix before evaluating them with a stack.",
              viz: { kind: "infixPostfix", caption: "Convert infix to postfix step by step" },
              complexity: {
                head: ["Infix", "Prefix", "Postfix"],
                rows: [
                  ["A+B", "+AB", "AB+"],
                  ["A+B*C", "+A*BC", "ABC*+"],
                  ["(A+B)*(C+D)", "*+AB+CD", "AB+CD+*"],
                  ["A*B+C*D", "+*AB*CD", "AB*CD*+"],
                  ["A+B+C+D", "+++ABCD", "AB+C+D+"],
                ],
                caption: "Notations",
              },
              points: [
                "Infix: operator between operands",
                "Prefix: operator before (Polish)",
                "Postfix: operator after (Reverse Polish)",
              ],
            },
            children: [
              {
                id: "prec",
                label: "precedence rules",
                panel: {
                  points: [
                    "Highest: <code>^</code> (exponent, right to left)",
                    "Middle: <code>* /</code>",
                    "Lowest: <code>+ −</code>",
                    "Parentheses override everything",
                    "Equal precedence goes left to right",
                  ],
                },
              },
              {
                id: "postfix-eval",
                label: "evaluating postfix",
                panel: {
                  note: "Operands are pushed; each operator pops two values, computes and pushes the result.",
                  viz: { kind: "postfixEval", caption: "Postfix evaluation with a live stack" },
                  calc: { kind: "postfixEval" },
                  examples: [
                    "1 2 4 * + 3 + : [1] [2,1] [4,2,1] [8,1] [9] [3,9] [12]",
                    "Final result 12 stays on top of the stack",
                  ],
                },
              },
            ],
          },
          {
            id: "uses",
            label: "Uses of stacks",
            panel: {
              points: [
                "Converting numeric characters to integers",
                "Reversing character strings",
                "Evaluating arithmetic expressions",
                "<b>Implementing recursion</b> (return addresses)",
                "Microprocessors run on a built-in stack",
              ],
            },
            children: [
              { id: "uses-reverse", label: "reversing a word" },
              { id: "uses-compiler", label: "compiler expression evaluation" },
              { id: "uses-recursion", label: "recursion call stack" },
            ],
          },
          {
            id: "lab",
            label: "Lab 2 drills",
            panel: {
              note: "Five lab exercises cover the array stack, the pointer stack and two stack applications.",
              points: [
                "Q1: menu stack with <code>struct</code> and array (Max 5)",
                "Q2: stack with structure and pointers",
                "Q3: decimal to binary",
                "Q4: reverse a stack using recursion (2 4 8 9 → 9 8 4 2)",
                "Q5: reverse a string with an array stack",
              ],
              mistakes: [
                "Lab 2 Q1 has deliberate bugs: <code>scanf</code> missing &amp; and a missing <code>break</code>",
                "Lab sheet prints 27 → 1101; the correct binary of 27 is 11011",
              ],
            },
            children: [
              {
                id: "lab-decbin",
                label: "decimal → binary",
                panel: {
                  note: "Divide by 2 repeatedly, push every remainder, then pop everything.",
                  calc: { kind: "decToBin" },
                  points: [
                    "27 ÷ 2 keeps remainders 1 1 0 1 1",
                    "Popping gives 11011 (read last remainder first)",
                    "This is the classic stack application from Lab 2 Q3",
                  ],
                },
              },
              { id: "lab-reverse", label: "reverse via recursion" },
              { id: "lab-string", label: "reverse a string" },
            ],
          },
        ],
      },
    },
    {
      type: "quiz",
      title: "Chapter 3 quiz: Stacks",
      count: 6,
      quizSlug: "03-stacks",
    },
  ],
};

export default chapter;
