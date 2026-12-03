import type { ChapterData } from "@/content/types";

/**
 * DSA 2.0 · Chapter 6: Linked lists, doubly & circular (Lecture 5 · Labs 4–5).
 *
 * Mind map chapter: root > topic > subtopic > point. Only `note` fields
 * are prose (short, italic); everything else is short points, tables and
 * code. Sources: Lecture 5 slides (LL complete 2026), Lab 4–5 sheets, and
 * one C snippet adapted from DSA-in-C-Programing (MIT) where credited.
 */
const chapter: ChapterData = {
  meta: {
    slug: "06-linked-lists-doubly-circular",
    number: 6,
    title: "Linked lists: doubly & circular",
    subtitle: "Mind map · Lecture 5 · Labs 4–5",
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
      alt: "Doubly and circular linked lists mind map: DLL node anatomy, why doubly linked, sentinel nodes, insertion deletion and search, circular lists and their applications, stack and queue via linked lists, and Lab 5 drills",
      hint: "Tap a node to open its details",
      root: {
        id: "dclist",
        label: "Doubly and circular lists",
        panel: {
          note: "A doubly linked list gives every node a link back to its predecessor, and a circular list removes the ends entirely.",
          points: [
            "DLL node: <b>prev + DATA + next</b>",
            "Circular list: the last node links back to the <b>first</b>",
            "Lecture 5 also builds <b>stacks</b> and <b>queues</b> on linked nodes",
            "Labs 4–5 drill the same code",
          ],
          complexity: {
            head: ["Operation", "DLL cost"],
            rows: [
              ["Insert after pCur", "O(1) rewire"],
              ["Delete pCur node", "O(1) with prev"],
              ["Find predecessor", "O(1) via prev"],
              ["Search by value", "O(n)"],
              ["Space per node", "data + 2 pointers"],
            ],
            caption: "Costs",
          },
          quiz: [
            {
              q: "Besides DATA, how many pointer fields does a doubly linked list node have?",
              options: ["None", "One", "Two", "Four"],
              answer: 2,
              why: "Three fields in total: LeftPointer (prev), DATA and RightPointer (next), so the list can be walked both ways.",
            },
            {
              q: "In a circular singly linked list, the last node's link field stores:",
              options: ["NULL", "the first node's address", "its own address", "a size counter"],
              answer: 1,
              why: "Storing the first node's address in the last link field closes the circle: no beginning and no end.",
            },
          ],
        },
        children: [
          {
            id: "dll-anatomy",
            label: "DLL node anatomy",
            panel: {
              note: "Every node carries three fields: two pointers sandwiching the data.",
              points: [
                "<b>LeftPointer</b> (prev), DATA, <b>RightPointer</b> (next)",
                "All nodes linked by multiple links",
                "Walk forward with next, backwards with prev",
              ],
            },
            children: [
              {
                id: "dll-anatomy-struct",
                label: "typedef struct node",
                panel: {
                  points: [
                    "Slide fields: LeftPointer, DATA, RightPointer",
                    "prev = left pointer, next = right pointer",
                  ],
                  code: {
                    title: "DLL node type",
                    file: "dll.c",
                    lines: [
                      "typedef struct node {",
                      "  int data;",
                      "  struct node* next;",
                      "  struct node* prev;",
                      "} node;",
                    ],
                  },
                },
              },
              {
                id: "dll-anatomy-fields",
                label: "three fields per node",
                panel: {
                  points: [
                    "The <b>LeftPointer</b> points at the previous node",
                    "The <b>DATA</b> field holds the payload",
                    "The <b>RightPointer</b> points at the next node",
                  ],
                },
                children: [
                  { id: "dll-anatomy-left", label: "LeftPointer (prev)" },
                  { id: "dll-anatomy-data", label: "DATA payload" },
                  { id: "dll-anatomy-right", label: "RightPointer (next)" },
                ],
              },
              {
                id: "dll-anatomy-both",
                label: "traverse both directions",
                panel: {
                  points: [
                    "Forward with the right pointers",
                    "Reverse with the left pointers",
                    "Movement in either direction over one list",
                  ],
                },
              },
              {
                id: "dll-anatomy-adt",
                label: "natural List ADT",
                panel: {
                  points: [
                    "The DLL is the <b>natural implementation</b> of the List ADT",
                    "Nodes implement <b>Position</b>: element + prev + next",
                  ],
                },
              },
            ],
          },
          {
            id: "dll-why",
            label: "Why doubly linked?",
            panel: {
              note: "The second pointer buys backwards walks and cheap updates at the price of space.",
              points: [
                "Chosen when a problem moves in <b>either direction</b>",
                "Gives <b>quick access to the predecessor</b> node",
              ],
            },
            children: [
              {
                id: "dll-why-pred",
                label: "quick predecessor access",
                panel: {
                  points: [
                    "Singly: the previous node means a fresh traversal",
                    "DLL: <code>pCur->prev</code> reaches it in one step",
                  ],
                },
              },
              {
                id: "dll-why-adv",
                label: "advantages over singly",
                panel: {
                  points: [
                    "Traverse the list in <b>both directions</b>",
                    "Quick update operations: insertions and deletions at head, tail and middle",
                    "Delete is more efficient when a pointer to the node is given: singly needs the previous node, sometimes a traversal",
                  ],
                },
              },
              {
                id: "dll-why-dis",
                label: "costs and trade-offs",
                panel: {
                  points: [
                    "Extra space per node for the <b>previous</b> pointer",
                    "It is possible to implement a DLL with a single pointer, though",
                    "Every operation maintains the extra pointer: <b>1–2 extra steps</b>",
                  ],
                  complexity: {
                    head: ["Aspect", "Singly", "Doubly"],
                    rows: [
                      ["Traverse", "forward only", "forward + reverse"],
                      ["Delete given node", "needs previous node", "prev pointer at hand"],
                      ["Insert before node", "traversal needed", "via prev pointer"],
                      ["Space per node", "data + 1 pointer", "data + 2 pointers"],
                      ["Link maintenance", "1 link per update", "2 links per update"],
                    ],
                    caption: "Singly vs doubly",
                  },
                },
              },
              {
                id: "dll-why-calc",
                label: "node size cost",
                panel: {
                  note: "Try the calculator: the second pointer is a per-node tax on memory.",
                  calc: { kind: "dllSize" },
                  examples: [
                    "100 nodes, 2-byte data, 4-byte pointers: 600 B singly, 1000 B doubly",
                    "The extra prev pointer costs 100 × 4 = 400 bytes here",
                  ],
                },
              },
            ],
          },
          {
            id: "dll-sentinel",
            label: "Sentinel nodes",
            panel: {
              note: "Two special dummy nodes sit at both ends of the list and store no data.",
              points: [
                "<b>Two special dummy nodes</b> at both ends",
                "They hold <b>no data</b> at all",
              ],
            },
            children: [
              {
                id: "dll-sentinel-header",
                label: "header sentinel",
                panel: {
                  points: [
                    "Sits at the <b>front</b> of the list",
                    "Its <b>prev is null</b>",
                  ],
                },
              },
              {
                id: "dll-sentinel-trailer",
                label: "trailer sentinel",
                panel: {
                  points: [
                    "Sits at the <b>back</b> of the list",
                    "Its <b>next is null</b>",
                  ],
                },
              },
              {
                id: "dll-sentinel-fields",
                label: "DLL object fields",
                panel: {
                  points: [
                    "Reference to the sentinel <b>head</b> node",
                    "Reference to the sentinel <b>tail</b> node",
                    "A <b>size counter</b>: nodes between the sentinels only",
                  ],
                },
              },
            ],
          },
          {
            id: "dll-ops",
            label: "DLL operations",
            panel: {
              note: "Insert and delete both search first, then rewire two pointers instead of one.",
              viz: { kind: "linkedList", caption: "Step through insertions and deletions on a linked list" },
              points: [
                "Insert: <b>4 steps</b>; delete: check, rewire, free",
                "Both need the position found by a <b>search</b> first",
              ],
            },
            children: [
              {
                id: "dll-ins",
                label: "Insertion (4 steps)",
                panel: {
                  points: [
                    "1: <b>allocate memory</b> for the new node",
                    "2: determine the insertion point, after <code>pCur</code>",
                    "3: point the new node to successor and predecessor",
                    "4: point predecessor and successor to the new node",
                  ],
                  mistakes: [
                    "Updating only one side: BOTH neighbours must point back at the new node",
                    "Writing <code>malloc(sizeof(struct node*))</code> allocates pointer-size bytes; use <code>sizeof(struct node)</code>",
                  ],
                },
                children: [
                  {
                    id: "dll-ins-empty",
                    label: "add to empty list",
                    panel: {
                      code: {
                        title: "Add 39 to an empty list",
                        file: "dll.c",
                        lines: [
                          "pNew = (struct node *) malloc(sizeof(struct dllnode));",
                          "pNew->data = 39;",
                          "pNew->right = pHead;",
                          "pNew->left = pHead;",
                          "pHead = pNew;",
                        ],
                        steps: [
                          { line: 1, note: "Allocate the new node from the heap." },
                          { line: 2, note: "Store 39 in the data field." },
                          { line: 3, note: "The list is empty, so pHead is NULL: right becomes NULL." },
                          { line: 4, note: "Left becomes NULL too: no neighbours yet." },
                          { line: 5, note: "The new node becomes the head, the only node." },
                        ],
                      },
                    },
                  },
                  {
                    id: "dll-ins-mid",
                    label: "insert in the middle",
                    panel: {
                      note: "Wire the new node to both neighbours first, then let the neighbours point back.",
                      code: {
                        title: "Insert 64 between 55 and 124",
                        file: "dll.c",
                        lines: [
                          "pNew->data = 64;",
                          "pNew->left = pCur;",
                          "pNew->right = pCur->right;",
                          "pCur->right->left = pNew;",
                          "pCur->right = pNew;",
                        ],
                        steps: [
                          { line: 1, note: "The new node carries 64." },
                          { line: 2, note: "Step 3a: new node's left points at pCur, the 55 node." },
                          { line: 3, note: "Step 3b: new node's right points at the successor, 124." },
                          { line: 4, note: "Step 4a: the successor's left points back at 64. Do this before line 5." },
                          { line: 5, note: "Step 4b: the predecessor's right (55's right) points at 64." },
                        ],
                      },
                      mistakes: [
                        "Running <code>pCur->right = pNew</code> first loses the 124 node",
                      ],
                    },
                  },
                  {
                    id: "dll-ins-end",
                    label: "insert at the end",
                    panel: {
                      code: {
                        title: "Append 84 after the last node",
                        file: "dll.c",
                        lines: [
                          "pNew->data = 84;",
                          "pNew->left = pCur;",
                          "pNew->right = pCur->right;",
                          "pCur->right = pNew;",
                        ],
                        steps: [
                          { line: 1, note: "The new node carries 84." },
                          { line: 2, note: "Left points at pCur, the current last node." },
                          { line: 3, note: "pCur->right is NULL at the tail, so right becomes NULL." },
                          { line: 4, note: "pCur links forward to the new last node." },
                        ],
                      },
                    },
                  },
                ],
              },
              {
                id: "dll-del",
                label: "Deleting a node",
                panel: {
                  points: [
                    "Check the list is <b>not empty</b> first",
                    "Logically remove: <b>change the links</b>",
                    "Physically delete: <code>free</code> returns the node to the heap",
                    "Deleting the only node: <code>head = NULL</code>",
                  ],
                  code: {
                    title: "Delete pCur (general case)",
                    file: "dll.c",
                    lines: [
                      "if (pCur->left == NULL) {",
                      "  pHead = pCur->right;",
                      "  pCur->right->left = NULL;",
                      "} else {",
                      "  pCur->left->right = pCur->right;",
                      "  pCur->right->left = pCur->left;",
                      "}",
                      "free(pCur);",
                    ],
                    steps: [
                      { line: 1, note: "No left pointer means pCur is the first node." },
                      { line: 2, note: "Head moves to the second node." },
                      { line: 3, note: "The new first node's left becomes NULL." },
                      { line: 5, note: "Middle case: the predecessor skips pCur." },
                      { line: 6, note: "The successor's left points at the predecessor." },
                      { line: 8, note: "free() physically returns the node to the heap." },
                    ],
                  },
                  mistakes: [
                    "Freeing before rewiring loses the rest of the list",
                    "Deleting the only node without setting head = NULL",
                  ],
                },
                children: [
                  {
                    id: "dll-del-first",
                    label: "delete the first node",
                    panel: {
                      points: [
                        "Lecture example: nodes 75 then 124",
                        "<code>pHead = pCur->right;</code>",
                        "<code>pCur->right->left = NULL;</code>",
                        "<code>free(pCur);</code>",
                      ],
                    },
                  },
                ],
              },
              {
                id: "dll-search",
                label: "Search first",
                panel: {
                  points: [
                    "Walk right until the target or the NULL end",
                    "Both insert and delete must <b>search the list first</b>",
                  ],
                  code: {
                    title: "DLL search",
                    file: "dll.c",
                    lines: [
                      "pCur = pHead;",
                      "while (pCur != NULL && pCur->data != target)",
                      "  pCur = pCur->right;",
                      "if (pCur != NULL)",
                      "  found = 1;",
                      "else",
                      "  found = 0;",
                    ],
                    steps: [
                      { line: 1, note: "Start at the head." },
                      { line: 2, note: "Keep walking while nodes remain and the data differs." },
                      { line: 3, note: "Hop forward with the right pointer." },
                      { line: 4, note: "pCur is not NULL: the target was found." },
                      { line: 7, note: "Walked off the end: found stays 0." },
                    ],
                  },
                },
              },
            ],
          },
          {
            id: "cll",
            label: "Circular lists",
            panel: {
              note: "A circular list has no beginning and no end: the last link folds back to the first node.",
              points: [
                "Singly list turns circular by storing the <b>first node's address</b> in the last node's link field",
                "Circular doubly: successor <b>and</b> predecessor pointers both loop round",
              ],
            },
            children: [
              {
                id: "cll-why",
                label: "circular advantages",
                panel: {
                  points: [
                    "<b>Any node</b> can be the starting point",
                    "Stop when the first visited node is visited again",
                    "A queue needs only <b>ONE</b> pointer: to the last inserted node",
                    "front = next of last, versus separate FRONT and REAR",
                    "Suited to repeatedly going around the list",
                  ],
                },
              },
              {
                id: "cll-apps",
                label: "circular applications",
                panel: {
                  points: [
                    "PC operating system: <b>round-robin</b>",
                    "Multiplayer games: players on a circular list",
                    "Creating circular queues",
                  ],
                },
                children: [
                  {
                    id: "cll-apps-os",
                    label: "OS round-robin",
                    panel: {
                      points: [
                        "Applications sit on a list",
                        "The OS cycles round, giving each a <b>time slice</b>",
                      ],
                    },
                  },
                  {
                    id: "cll-apps-games",
                    label: "multiplayer games",
                    panel: {
                      points: [
                        "Players held in a circular list",
                        "The pointer moves forward as a chance ends",
                      ],
                    },
                  },
                  {
                    id: "cll-apps-queue",
                    label: "circular queue creation",
                    panel: {
                      points: [
                        "Circular queues are built on circular lists",
                      ],
                    },
                  },
                ],
              },
              {
                id: "cll-impl",
                label: "circular implementation",
                panel: {
                  note: "Keep one pointer to the last node; its next is always the first.",
                  points: [
                    "Same as linear, except the last node's next points at <b>Head</b>, not NULL",
                    "<code>struct node { int info; struct node *next; };</code>",
                    "<code>typedef struct node *NODEptr;</code>",
                  ],
                  code: {
                    title: "Insert at the end (circular)",
                    file: "cll.c",
                    lines: [
                      "struct Node *insertAtEnd(struct Node *last, int data) {",
                      "  struct Node *n = (struct Node *)malloc(sizeof(struct Node));",
                      "  n->data = data;",
                      "  if (last == NULL) {",
                      "    n->next = n;          /* lone node points at itself */",
                      "    last = n;",
                      "  } else {",
                      "    n->next = last->next; /* new node points at the first node */",
                      "    last->next = n;       /* old last points at the new node */",
                      "    last = n;             /* the new node becomes the last */",
                      "  }",
                      "  return last;",
                      "}",
                    ],
                    steps: [
                      { line: 1, note: "One pointer, last, names the whole circular list." },
                      { line: 2, note: "Allocate the new node." },
                      { line: 4, note: "Empty list check." },
                      { line: 5, note: "A lone node must point at itself: the circle closes." },
                      { line: 8, note: "The new node adopts the first node, which is last->next." },
                      { line: 9, note: "The old last node links forward to the new node." },
                      { line: 10, note: "The new node becomes the last; last->next is the front." },
                      { line: 12, note: "Return the updated last pointer." },
                    ],
                    credit:
                      'Snippet adapted from <a href="https://github.com/mahendramahara/DSA-in-C-Programing" target="_blank" rel="noreferrer">DSA-in-C-Programing</a> (MIT Licence).',
                  },
                  mistakes: [
                    "Setting the last node's next to NULL breaks the circle",
                    "Traversing a circular list without a stop condition loops forever",
                  ],
                },
              },
            ],
          },
          {
            id: "ll-stack",
            label: "Stack via linked list",
            panel: {
              note: "Linked stacks trade the fixed array for unlimited nodes, with the top at the head.",
              points: [
                "Array versions work only for a <b>fixed</b> number of values",
                "Linked versions work for <b>unlimited</b> values",
              ],
              examples: [
                "Push 25, 32, 50, 99 in order: 99 ends on top",
                "The first pop returns 99: LIFO",
              ],
            },
            children: [
              {
                id: "ll-stack-struct",
                label: "node and top",
                panel: {
                  points: [
                    "<code>struct node { int data; struct node *next; };</code>",
                    "<code>node *top;</code> names the stack",
                    "initialize(): <code>top = NULL;</code>",
                  ],
                },
              },
              {
                id: "ll-stack-push",
                label: "Push (4 steps)",
                panel: {
                  points: [
                    "Make a node",
                    "Give it the data",
                    "Point its next at the current top",
                    "<code>top =</code> the new node",
                  ],
                },
              },
              {
                id: "ll-stack-pop",
                label: "Pop (6 steps)",
                panel: {
                  code: {
                    title: "Pop (linked list version)",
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
                      { line: 2, note: "1: make a temporary node pointer." },
                      { line: 4, note: "2: point temp at the top node." },
                      { line: 5, note: "3: store the data of temp." },
                      { line: 6, note: "4: point top at the node next to the current top." },
                      { line: 7, note: "5: delete temp with free." },
                      { line: 8, note: "6: return the stored value." },
                    ],
                  },
                },
              },
              {
                id: "ll-stack-top",
                label: "Top() and isempty()",
                panel: {
                  points: [
                    "<code>int Top() { return top->data; }</code>",
                    "<code>int isempty() { return top==NULL; }</code>",
                  ],
                },
              },
            ],
          },
          {
            id: "ll-queue",
            label: "Queue via linked list",
            panel: {
              note: "The queue struct keeps a count plus front and rear pointers, so both ends are cheap.",
              points: [
                "<code>struct queue { int count; node *front; node *rear; }</code>",
                "initialize(): count = 0, front = NULL, rear = NULL",
                "isempty(): <code>rear == NULL</code>",
              ],
            },
            children: [
              {
                id: "ll-queue-enq",
                label: "Enqueue steps",
                panel: {
                  points: [
                    "Make a node: <code>tmp = malloc(...)</code>",
                    "<code>tmp->data = value;</code>",
                    "Empty: <code>front = rear = tmp;</code>",
                    "Else: <code>rear->next = tmp; rear = tmp;</code>",
                    "Also <code>tmp->next = NULL;</code> and <code>count++</code>",
                  ],
                },
              },
              {
                id: "ll-queue-deq",
                label: "Dequeue code",
                panel: {
                  code: {
                    title: "Dequeue (linked list version)",
                    file: "llqueue.c",
                    lines: [
                      "int dequeue(queue *q) {",
                      "  node *tmp;",
                      "  int n = q->front->data;",
                      "  tmp = q->front;",
                      "  q->front = q->front->next;",
                      "  q->count--;",
                      "  free(tmp);",
                      "  return(n);",
                      "}",
                    ],
                    steps: [
                      { line: 3, note: "Read the front value for the caller." },
                      { line: 4, note: "Hold the front node temporarily." },
                      { line: 5, note: "Front moves to the next node." },
                      { line: 6, note: "One node fewer in the queue." },
                      { line: 7, note: "Free the old front node." },
                      { line: 8, note: "Hand the value back." },
                    ],
                  },
                },
              },
            ],
          },
          {
            id: "lab",
            label: "Lab 5 drills",
            panel: {
              note: "Lab 5 finishes the linked-structure block: stacks, queues and a doubly list of your own.",
              points: [
                "Q1: linked-list stack, <code>char Data</code> nodes",
                "Q2: reverse the stack with <code>reverse(stack *s)</code>",
                "Q3: linked-list queue with front and rear",
                "Q4: doubly linked list creation and display",
              ],
              mistakes: [
                "Q1 uses <code>struct Node { char Data; struct Node * Next; };</code>: match the capitals exactly",
                "Losing the head pointer in a deletion crashes every later operation",
              ],
            },
            children: [
              {
                id: "lab-stack",
                label: "Q1–Q2: stack drills",
                panel: {
                  points: [
                    "Q1: initialized, push, pop, isEmpty, display, then test",
                    "Q2: reverse the stack using <code>reverse(stack *s)</code>",
                  ],
                },
              },
              {
                id: "lab-queue",
                label: "Q3: queue drill",
                panel: {
                  points: [
                    "Queue with front and rear",
                    "initialized, isEmpty, enqueue, dequeue, display, test",
                  ],
                },
              },
              {
                id: "lab-dll",
                label: "Q4: doubly list drill",
                panel: {
                  points: [
                    "<code>DlListcreation()</code> builds the list",
                    "<code>displayDlList()</code> prints it",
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
      title: "Chapter 6 quiz: Linked lists: doubly & circular",
      count: 6,
      quizSlug: "06-linked-lists-doubly-circular",
    },
  ],
};

export default chapter;
