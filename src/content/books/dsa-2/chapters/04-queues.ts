import type { ChapterData } from "@/content/types";

/**
 * DSA 2.0 · Chapter 4: Queues (Lecture 3 · Lab 3).
 *
 * Mind map chapter: root > topic > subtopic > point. Only `note` fields
 * are prose (short, italic); everything else is short points, tables and
 * code. Sources: Lecture 3 slides (queue_2026), Lab 3 sheet, Lab 3 Q4
 * circular queue program. All C snippets were compile-tested.
 */
const chapter: ChapterData = {
  meta: {
    slug: "04-queues",
    number: 4,
    title: "Queues",
    subtitle: "Mind map · Lecture 3 · Lab 3",
    kind: "topic",
    words: 760,
    minutes: 6,
  },
  blocks: [
    {
      type: "paragraph",
      html: "<i>Explore the map: tap the <b>&lt;</b> buttons to fold branches, drag to pan, scroll or pinch to zoom, and tap any node to open its side panel with notes, live players, calculators and code.</i>",
    },
    {
      type: "mindmap",
      alt: "Queues mind map: FIFO principle, ADT operations, front and rear bookkeeping, applications, types of queues, circular queues and Lab 3 exercises",
      hint: "Tap a node to open its details",
      root: {
        id: "queues",
        label: "Queues",
        panel: {
          note: "A queue is like a stack, but the first item inserted is the first removed, so it serves everyone in arrival order.",
          points: [
            "Similar to a stack, but <b>FIFO</b>: first in, first out",
            "Insertions at the <b>rear</b>, deletions at the <b>front</b>",
            "Accessed from the front; <b>restricted from the middle</b>",
            "Real-life: queuing at a bank or a bus stop",
          ],
          complexity: {
            head: ["Structure", "Insert at", "Remove at", "Order"],
            rows: [
              ["Queue", "rear", "front", "FIFO"],
              ["Stack", "top", "top", "LIFO"],
            ],
            caption: "Queue vs stack",
          },
          quiz: [
            {
              q: "Which end of a queue receives a new element?",
              options: ["The front", "The rear", "The middle", "Any free slot"],
              answer: 1,
              why: "Enqueue adds at the rear; dequeue takes from the front, giving FIFO order.",
            },
            {
              q: "What does First (peek) do?",
              options: [
                "Removes the front element",
                "Examines the front element without removing it",
                "Adds an element at the front",
                "Counts the elements",
              ],
              answer: 1,
              why: "Peek only examines the item at the front; dequeue is the operation that removes it.",
            },
          ],
        },
        children: [
          {
            id: "q-fifo",
            label: "FIFO principle",
            panel: {
              note: "Items join at the rear and leave from the front, so everyone is served in arrival order.",
              points: [
                "<b>FIFO</b>: the first item inserted is the first removed",
                "A stack is LIFO; the queue reverses that behaviour",
                "Accessed from the <b>front</b> only",
                "Restricted from the middle",
              ],
            },
            children: [
              { id: "q-fifo-rear", label: "insertions at the rear" },
              { id: "q-fifo-front", label: "deletions at the front" },
              { id: "q-fifo-mid", label: "restricted from the middle" },
              {
                id: "q-fifo-real",
                label: "real-life queues",
                panel: {
                  note: "Any waiting line is a queue: the first person to arrive is the first served.",
                  examples: [
                    "Queuing at a bank",
                    "A line at a bus stop",
                  ],
                },
                children: [
                  { id: "q-fifo-real-bank", label: "bank queue" },
                  { id: "q-fifo-real-bus", label: "bus stop line" },
                ],
              },
            ],
          },
          {
            id: "q-ops",
            label: "ADT operations",
            panel: {
              note: "The queue ADT names six operations; enqueue and dequeue are the two that change the structure.",
              complexity: {
                head: ["Operation", "What it does"],
                rows: [
                  ["<code>dequeue</code>", "removes from the front"],
                  ["<code>enqueue</code>", "adds to the rear"],
                  ["<code>First</code> / peek", "examines the front"],
                  ["<code>isEmpty</code>", "checks for no elements"],
                  ["<code>size</code>", "number of elements"],
                  ["<code>toString</code>", "prints the contents"],
                ],
                caption: "Queue operations",
              },
            },
            children: [
              {
                id: "q-ops-enqueue",
                label: "Enqueue(item)",
                panel: {
                  note: "Check for a full queue first, then move rear and store the item where rear points.",
                  viz: {
                    kind: "queue",
                    caption: "Enqueue at the rear, dequeue at the front",
                  },
                  code: {
                    title: "Enqueue (array implementation)",
                    file: "queue.c",
                    lines: [
                      "int enqueue(int data) {",
                      "  if (rear == MAXSIZE - 1) {",
                      '    printf("Overflow error");',
                      "    return -1;",
                      "  }",
                      "  rear = rear + 1;",
                      "  queue[rear] = data;",
                      "  return 0;",
                      "}",
                    ],
                    steps: [
                      { line: 2, note: "Step 1: check if the queue is full: rear == MAXSIZE − 1." },
                      { line: 3, note: "Step 2: overflow error, then exit." },
                      { line: 6, note: "Step 3: increment rear; front also moves to the next empty space." },
                      { line: 7, note: "Step 4: add the data where rear points." },
                      { line: 8, note: "Step 5: return success." },
                    ],
                  },
                  mistakes: [
                    "Letting rear run past MAXSIZE − 1: always test isfull first",
                    "Storing the data before moving rear",
                  ],
                },
                children: [
                  { id: "q-ops-enq-guard", label: "check full first" },
                  { id: "q-ops-enq-store", label: "store at the new rear" },
                ],
              },
              {
                id: "q-ops-dequeue",
                label: "Dequeue()",
                panel: {
                  note: "Check for an empty queue, read the front item, then advance front by one.",
                  code: {
                    title: "Dequeue (array implementation)",
                    file: "queue.c",
                    lines: [
                      "int dequeue() {",
                      "  if (front < 0 || front > rear) {",
                      '    printf("Underflow error");',
                      "    return -1;",
                      "  }",
                      "  int data = queue[front];",
                      "  front = front + 1;",
                      "  return data;",
                      "}",
                    ],
                    steps: [
                      { line: 2, note: "Step 1: check empty: front less than MIN or front greater than rear." },
                      { line: 3, note: "Step 2: underflow error." },
                      { line: 6, note: "Step 3: access the data at front." },
                      { line: 7, note: "Step 4: increment front." },
                      { line: 8, note: "Step 5: return success with the removed data." },
                    ],
                  },
                  mistakes: [
                    "Dequeuing from the rear: only the front may leave",
                    "Forgetting the underflow check on an empty queue",
                  ],
                },
                children: [
                  { id: "q-ops-deq-guard", label: "check empty first" },
                ],
              },
              {
                id: "q-ops-peek",
                label: "First / peek",
                panel: {
                  points: [
                    "Pseudocode: <code>return queue[front]</code>",
                    "Examines the front element <b>without removing</b> it",
                  ],
                  examples: ["front = 2, queue holds 7, 8, 9 → peek returns 7"],
                },
              },
              {
                id: "q-ops-checks",
                label: "isEmpty · isfull",
                panel: {
                  points: [
                    "<code>isfull</code>: rear == MAXSIZE − 1",
                    "<code>isempty</code>: front &lt; MIN or front &gt; rear",
                    "MIN is the first array index (0)",
                  ],
                  examples: ["Start: front = 0, rear = −1 → empty, because front is past rear"],
                },
              },
            ],
          },
          {
            id: "q-state",
            label: "Front & rear",
            panel: {
              note: "Two indexes, front and rear, describe the whole state of a linear array queue.",
              points: [
                "Number of elements = <b>rear − front + 1</b>",
                "Empty queue: <b>rear = front − 1</b>",
                "So rear = −1 and size = 0",
              ],
              complexity: {
                head: ["Quantity", "Rule"],
                rows: [
                  ["count", "rear − front + 1"],
                  ["empty init", "rear = front − 1"],
                  ["start values", "rear = −1, size = 0"],
                  ["full", "rear == MAXSIZE − 1"],
                  ["empty test", "front &lt; MIN or front &gt; rear"],
                ],
                caption: "Linear queue bookkeeping",
              },
            },
            children: [
              {
                id: "q-state-count",
                label: "count formula",
                panel: {
                  note: "The element count follows from the two indexes, no loop needed.",
                  examples: [
                    "front = 0, rear = 2 → 2 − 0 + 1 = 3 elements",
                    "front = 3, rear = 5 → 5 − 3 + 1 = 3 elements",
                    "front = 0, rear = −1 → −1 − 0 + 1 = 0 elements",
                  ],
                },
              },
              {
                id: "q-state-init",
                label: "empty initialisation",
                panel: {
                  points: [
                    "An empty queue initialises rear to <b>front − 1</b>",
                    "With front = 0: rear = −1 and size = 0",
                  ],
                },
              },
              {
                id: "q-state-trace",
                label: "lecture trace",
                panel: {
                  note: "The lecture's full operation trace: follow the queue contents call by call.",
                  examples: [
                    "enqueue(5) → [5] · enqueue(3) → [5, 3]",
                    "dequeue() → 5, [3] · enqueue(7) → [3, 7]",
                    "dequeue() → 3, [7] · front() → 7",
                    "dequeue() → 7, empty · dequeue() → \"error\"",
                    "isEmpty() → true",
                    "enqueue(9), enqueue(7) → [9, 7] · size() → 2",
                    "enqueue(3), enqueue(5) → [9, 7, 3, 5]",
                    "dequeue() → 9, [7, 3, 5]",
                  ],
                },
              },
            ],
          },
          {
            id: "q-apply",
            label: "Applications of queues",
            panel: {
              note: "Wherever work arrives faster than it is served, a queue keeps the order fair.",
              points: [
                "Computer simulation programs",
                "Printer spooling",
                "Computer and video games",
                "Processor scheduling algorithms",
                "Queue of packets in data communication",
              ],
            },
            children: [
              { id: "q-apply-sim", label: "computer simulation programs" },
              {
                id: "q-apply-spool",
                label: "printer spooling",
                panel: {
                  points: [
                    "<b>SPOOLING</b> = Simultaneous Peripheral Operations Online",
                    "Print jobs wait in a queue for the printer",
                  ],
                },
              },
              { id: "q-apply-games", label: "computer and video games" },
              {
                id: "q-apply-cpu",
                label: "job & print queues",
                panel: {
                  points: [
                    "Job queue: multi-user processes waiting for the CPU",
                    "Print queue: one printer, many machines",
                  ],
                },
              },
              { id: "q-apply-packets", label: "queues of packets" },
              {
                id: "q-apply-examples",
                label: "everyday examples",
                panel: {
                  examples: [
                    "Grocery stores",
                    "Banks",
                    "Aeroplanes at airports",
                    "Internet data packets",
                  ],
                },
              },
            ],
          },
          {
            id: "q-kinds",
            label: "Types of queues",
            panel: {
              note: "Four queue families trade simplicity for flexibility; the circular form reuses wasted cells.",
              complexity: {
                head: ["Type", "Rule"],
                rows: [
                  ["Normal", "plain FIFO"],
                  ["Circular", "rear wraps to the start"],
                  ["Deque", "double-ended queue"],
                  ["Priority queue", "elements served by priority"],
                ],
                caption: "Four kinds of queues",
              },
            },
            children: [
              {
                id: "q-kinds-normal",
                label: "normal queue",
                panel: { points: ["Plain <b>FIFO</b> behaviour"] },
              },
              {
                id: "q-kinds-circular",
                label: "circular queue",
                panel: { points: ["Rear wraps around to reuse freed cells", "See the circular branch below"] },
              },
              {
                id: "q-kinds-deque",
                label: "double-ended queue",
                panel: { points: ["Also called a <b>Deque</b>", "Insertion and deletion at both ends"] },
              },
              {
                id: "q-kinds-priority",
                label: "priority queue",
                panel: { points: ["Each element carries a priority", "The highest priority leaves first"] },
              },
            ],
          },
          {
            id: "q-circular",
            label: "Circular queues",
            panel: {
              note: "Bending the array into a ring lets rear wrap around and reuse the cells that dequeue freed.",
              points: [
                "Also called <b>ring buffers</b>",
                "If not full, rear wraps to the beginning",
                "After index 7, the next rear is <b>0</b>",
                "A circular array is empty if <b>read pointer == write pointer</b>",
              ],
              viz: {
                kind: "circularQueue",
                caption: "Ring buffer: rear wraps to reuse freed cells",
              },
              calc: {
                kind: "queueIndex",
                hint: "Try SIZE 4, front 3, rear 2: full, because front == rear + 1.",
              },
              mistakes: [
                "Counting with rear − front + 1 breaks once rear wraps",
              ],
            },
            children: [
              {
                id: "q-circular-problem",
                label: "linear queue problem",
                panel: {
                  note: "In a linear queue, removed items only advance front, so the freed cells stay unreachable.",
                  points: [
                    "Removed items only advance <b>front</b>",
                    "Cells below front are lost forever",
                    "Lecture: \"although the queue is not full we cannot insert more elements\"",
                  ],
                  examples: [
                    "Array indices 0–7 hold 777, 2, 5, 525, 22, 55, 77, 90",
                    "Remove three elements: front = 3, rear = 7",
                    "rear == MAXSIZE − 1, so the full test blocks the next enqueue",
                    "Cells 0, 1 and 2 are free but unusable",
                  ],
                  mistakes: [
                    "Believing the free cells below front are reachable in a linear queue",
                  ],
                },
              },
              {
                id: "q-circular-wrap",
                label: "rear wraps around",
                panel: {
                  points: [
                    "If the queue is not full, rear wraps to the beginning",
                    "rear at 7 → the next slot is <b>0</b>",
                    "A circular array or buffer keeps a <b>read pointer</b>",
                  ],
                },
              },
              {
                id: "q-circular-empty",
                label: "empty test",
                panel: {
                  points: [
                    "A circular array is empty if <b>read pointer == write pointer</b>",
                    "Lab convention: empty is front == −1 and rear == −1",
                  ],
                },
              },
              {
                id: "q-circular-lab",
                label: "Lab 3 Q4: enQueue",
                panel: {
                  code: {
                    title: "Circular enQueue (Lab 3 Q4)",
                    file: "cqueue.c",
                    lines: [
                      "int cQueue[SIZE];",
                      "int front = -1, rear = -1;",
                      "",
                      "void enQueue(int value) {",
                      "  if ((front == 0 && rear == SIZE - 1) ||",
                      "      (front == rear + 1)) {",
                      '    printf("\\nCircular Queue is Full! Insertion not possible!!!");',
                      "  } else {",
                      "    if (rear == SIZE - 1 && front != 0)",
                      "      rear = -1;",
                      "    cQueue[++rear] = value;",
                      "    if (front == -1)",
                      "      front = 0;",
                      "  }",
                      "}",
                    ],
                    steps: [
                      { line: 2, note: "Lab 3 Q4 starts empty: front = rear = −1." },
                      { line: 5, note: "FULL test: straight fill (front 0, rear SIZE − 1) or a wrapped fill (front == rear + 1)." },
                      { line: 7, note: "Refuse the insertion when the queue is full." },
                      { line: 9, note: "Wrap: rear at SIZE − 1 with front not 0 resets rear to −1." },
                      { line: 11, note: "Move rear first (++rear), then store the value." },
                      { line: 12, note: "The first insertion also sets front to 0." },
                    ],
                  },
                  points: [
                    "deQueue: empty test front == −1 and rear == −1",
                    "deQueue prints <code>cQueue[front++]</code>",
                    "Wrap the front: <code>if (front == SIZE) front = 0;</code>",
                    "Reset both: <code>if (front - 1 == rear) front = rear = -1;</code>",
                    "display starts at <code>i = front</code>",
                    "front ≤ rear → one loop; otherwise two loops",
                  ],
                  mistakes: [
                    "Forgetting the wrap-around: rear must reset at SIZE − 1",
                    "Allowing rear to pass front breaks the full detection",
                  ],
                },
              },
            ],
          },
          {
            id: "q-lab",
            label: "Lab 3 drills",
            panel: {
              note: "Lab 3 builds the menu queue twice, then a buffer queue, then the full circular program.",
              points: [
                "Q1: incomplete menu queue, <code>int queue[n]</code>, front = 0, rear = 0",
                "Q1: complete enqueue, dequeue and display",
                "Q2: <code>queue_array[MAX]</code>, MAX = 5, front = −1, rear = −1",
                "Q2: menu with isEmpty, isFull, peek and display",
                "Q3: <code>bufferschedule</code> queue of size 5",
                "Q4: the full circular queue program",
              ],
              examples: [
                "Q1 run: 8 cells, insert 5, display, remove 3, insert 5 more",
                "Q1: after removing 3, only 3 of the 5 new items fit",
              ],
              mistakes: [
                "Q1 ships front = 0 and rear = 0: fix your convention before completing the code",
              ],
            },
            children: [
              {
                id: "q-lab-q1",
                label: "Q1: menu queue",
                panel: {
                  points: [
                    "Given: <code>int queue[n]</code>, front = 0, rear = 0",
                    "Your job: finish enqueue, dequeue and display",
                    "Run with 8 cells: insert 5, display, remove 3, insert 5 more",
                  ],
                  examples: [
                    "Only 3 of the 5 new items fit: rear reaches the last cell",
                  ],
                },
              },
              {
                id: "q-lab-q2",
                label: "Q2: MAX 5 menu",
                panel: {
                  points: [
                    "<code>int queue_array[MAX]</code>, MAX = 5",
                    "front = −1, rear = −1",
                    "Menu: enqueue, dequeue, isEmpty, isFull, peek, display",
                  ],
                },
              },
              {
                id: "q-lab-q3",
                label: "Q3: buffer schedule",
                panel: {
                  points: [
                    "Type <code>bufferschedule</code>: buffer id, capacity, number of items",
                    "A queue of size 5",
                    "Insert 3 buffers, display the last one",
                  ],
                },
              },
              {
                id: "q-lab-q4",
                label: "Q4: circular queue",
                panel: {
                  points: [
                    "The full circular program shown in the circular branch",
                    "enQueue, deQueue and display with wrap-around",
                  ],
                },
              },
              {
                id: "q-lab-ex1",
                label: "Exercise 1: linear",
                panel: {
                  points: [
                    "Linear queue, size 6",
                    "Enqueue 5, 4, 7 · Dequeue · Dequeue",
                    "Enqueue 8, 9 · Dequeue · Enqueue 1, 2",
                  ],
                  examples: [
                    "[5, 4, 7] → two dequeues → [7], front = 2",
                    "[7, 8, 9] → dequeue → [8, 9], front = 3, rear = 4",
                    "Enqueue 1 → rear = 5 = MAXSIZE − 1 → [8, 9, 1]",
                    "Enqueue 2 → overflow error, the queue is full",
                  ],
                },
              },
              {
                id: "q-lab-ex2",
                label: "Exercise 2: circular",
                panel: {
                  points: [
                    "Circular queue, size 4",
                    "Same operations as Exercise 1",
                  ],
                  examples: [
                    "[5, 4, 7] → two dequeues → [7], front = 2",
                    "Enqueue 8 → rear = 3 · Enqueue 9 → rear wraps to 0 → [7, 8, 9]",
                    "Dequeue removes 7 → [8, 9], front = 3, rear = 0",
                    "Enqueue 1, 2 → [8, 9, 1, 2]: all 4 cells used, full",
                  ],
                },
              },
            ],
          },
        ],
      },
    },
    {
      type: "quiz",
      title: "Chapter 4 quiz: Queues",
      count: 6,
      quizSlug: "04-queues",
    },
  ],
};

export default chapter;
