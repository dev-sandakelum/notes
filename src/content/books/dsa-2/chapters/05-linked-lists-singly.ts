import type { ChapterData } from "@/content/types";

/**
 * DSA 2.0 · Chapter 5: Linked Lists, Singly (Lecture 4 · Lab 4).
 *
 * Mind map chapter: root > topic > subtopic > point. Only `note` fields
 * are prose (short, italic); everything else is short points, tables and
 * code. Sources: LL complete 2026 slides, Lab 4 sheet, and one snippet
 * adapted from DSA-in-C-Programing (MIT) where credited. All C snippets
 * were compile-tested; the repo snippet was fixed (sizeof bug) first.
 */
const chapter: ChapterData = {
  meta: {
    slug: "05-linked-lists-singly",
    number: 5,
    title: "Linked lists: singly",
    subtitle: "Mind map · Lecture 4 · Lab 4",
    kind: "topic",
    words: 740,
    minutes: 6,
  },
  blocks: [
    {
      type: "paragraph",
      html: "<i>Explore the map: tap the <b>&lt;</b> buttons to fold branches, drag to pan, scroll or pinch to zoom, and tap any node to open its side panel with notes, live players, calculators and code.</i>",
    },
    {
      type: "mindmap",
      alt: "Singly linked lists mind map: list ADT, arrays vs linked lists, node anatomy, types of linked lists, malloc and the heap, operations and Lab 4 exercises",
      hint: "Tap a node to open its details",
      root: {
        id: "sll",
        label: "Linked lists: singly",
        panel: {
          note: "A linked list keeps each element in its own node and chains the nodes with pointers, so it grows and shrinks while it runs.",
          points: [
            "A list is a <b>finite sequence of elements</b>",
            "Two implementations: contiguous or non-contiguous storage",
            "Linked nodes sit <b>somewhere</b> in memory",
            "Order is kept by <b>explicit links</b> (Next pointers)",
          ],
          complexity: {
            head: ["Feature", "Array", "Linked list"],
            rows: [
              ["Size", "fixed", "dynamic"],
              ["Insert / delete", "shift elements", "rewire pointers"],
              ["Random access", "yes, arr[i]", "no: walk from the head"],
              ["Binary search", "possible", "not possible"],
              ["Memory", "may waste space", "extra pointer per element"],
              ["Cache locality", "better", "weaker"],
            ],
            caption: "Arrays vs linked lists",
          },
          quiz: [
            {
              q: "What keeps the order of a linked list?",
              options: [
                "Physical adjacency",
                "Explicit links (Next pointers)",
                "Sorted data",
                "The array index",
              ],
              answer: 1,
              why: "Nodes sit anywhere in memory; the explicit Next pointers define the order.",
            },
            {
              q: "HEAD is:",
              options: [
                "The last node",
                "A pointer to the first node",
                "The node's data field",
                "The heap",
              ],
              answer: 1,
              why: "HEAD points at the first node; the chain then runs forward until a NULL Next.",
            },
          ],
        },
        children: [
          {
            id: "sll-list",
            label: "The list ADT",
            panel: {
              note: "A list is a finite sequence of elements; the array and the linked list are its two implementations.",
              points: [
                "<b>Contiguous storage</b>: array, elements physically adjacent",
                "<b>Non-contiguous storage</b>: linked list",
              ],
            },
            children: [
              {
                id: "sll-list-array",
                label: "array storage",
                panel: {
                  note: "Arrays are fast to index but rigid: fixed size, wasted cells and shifting on every front insert.",
                  points: [
                    "Elements are <b>physically adjacent</b> in memory",
                    "Size is fixed; unused cells waste space",
                    "Inserting at the front is expensive: shift every element",
                  ],
                  examples: [
                    "Slide: insert 100 into 2, 5, 1, _, 8, 3, 10",
                    "Slide: delete from 2, 5, 8, 9",
                  ],
                },
              },
              {
                id: "sll-list-linked",
                label: "linked storage",
                panel: {
                  points: [
                    "Elements stored <b>somewhere</b> in memory",
                    "Order maintained by <b>explicit links</b>",
                    "Dynamic: the list grows and shrinks",
                    "No shifting for a middle insertion",
                    "Maximum size <b>not needed</b> in advance",
                  ],
                },
              },
            ],
          },
          {
            id: "sll-vs",
            label: "Arrays vs linked lists",
            panel: {
              note: "The trade: linked lists win on inserts and deletes, arrays win on access speed and memory tightness.",
              points: [
                "Advantages: dynamic size, easy insert and delete",
                "Drawbacks: no random access, pointer memory, weak cache locality",
              ],
            },
            children: [
              {
                id: "sll-vs-adv",
                label: "LL advantages",
                panel: {
                  points: [
                    "1) <b>Dynamic size</b>",
                    "2) <b>Ease of insertion and deletion</b>: no node shifting",
                  ],
                },
              },
              {
                id: "sll-vs-draw",
                label: "LL drawbacks",
                panel: {
                  points: [
                    "1) <b>No random access</b>: traverse sequentially from the first node",
                    "So <b>binary search</b> is impossible",
                    "2) <b>Extra memory</b> per element for the pointer",
                    "3) Arrays have <b>better cache locality</b>: a big performance difference",
                  ],
                },
              },
              {
                id: "sll-vs-hop",
                label: "no random access",
                panel: {
                  note: "There is no arr[i] for nodes: every visit starts at the head and hops forward.",
                  calc: {
                    kind: "llHop",
                    hint: "Node 4 in a 6-node list: 4 hops from the head.",
                  },
                  examples: ["Node 4 of 6 → 4 hops from head, 1 step in an array"],
                },
              },
            ],
          },
          {
            id: "sll-node",
            label: "Node anatomy",
            panel: {
              note: "Every node carries its data plus a self-referencing pointer to the next node.",
              points: [
                "Node = <b>data + pointer to next</b>",
                "The pointer is <b>self-referencing</b>: struct Node *",
                "The last node points to <b>NULL</b>",
              ],
            },
            children: [
              {
                id: "sll-node-struct",
                label: "struct Node",
                panel: {
                  code: {
                    title: "The node struct",
                    file: "node.c",
                    lines: [
                      "struct Node {",
                      "  int Data;",
                      "  struct Node * Next;",
                      "};",
                    ],
                    steps: [
                      { line: 2, note: "The data field holds the element." },
                      { line: 3, note: "Self-referencing pointer to the next node." },
                    ],
                  },
                },
              },
              {
                id: "sll-node-head",
                label: "HEAD & NULL",
                panel: {
                  points: [
                    "<b>HEAD</b>: pointer to the first node",
                    "The chain of Next pointers ends at <b>NULL</b>",
                  ],
                  mistakes: ["Losing the HEAD pointer loses the whole list"],
                },
              },
              {
                id: "sll-node-header",
                label: "header node",
                panel: {
                  points: [
                    "An extra node that <b>holds no data</b>",
                    "Every node with an item then has a previous node",
                  ],
                },
              },
              {
                id: "sll-node-size",
                label: "node bytes",
                panel: {
                  note: "A node costs its data fields plus the bytes of one Next pointer.",
                  calc: {
                    kind: "structSize",
                    hint: "Count the data fields, then add the bytes of the Next pointer.",
                  },
                  points: [
                    "Node bytes = data field bytes + pointer bytes",
                    "Course sizes: int 2 B, char 1 B, float 4 B",
                  ],
                  examples: ["struct Node: int Data (2 B) + Next pointer bytes"],
                },
              },
            ],
          },
          {
            id: "sll-types",
            label: "Types of linked lists",
            panel: {
              note: "Three shapes: singly, doubly and circular; this chapter builds only the singly one.",
              complexity: {
                head: ["Type", "Navigation", "Detail"],
                rows: [
                  ["Simple / singly", "forward only", "this chapter"],
                  ["Doubly", "forward and backward", "chapter 6"],
                  ["Circular", "last item links to first", "chapter 6"],
                ],
                caption: "Three types",
              },
            },
            children: [
              {
                id: "sll-types-singly",
                label: "singly linked",
                panel: {
                  points: ["Forward navigation only", "One Next pointer per node"],
                },
              },
              {
                id: "sll-types-doubly",
                label: "doubly linked",
                panel: {
                  points: ["Forward and backward navigation", "Details in chapter 6"],
                },
              },
              {
                id: "sll-types-circular",
                label: "circular linked",
                panel: {
                  points: ["The last item links to the first", "Details in chapter 6"],
                },
              },
            ],
          },
          {
            id: "sll-malloc",
            label: "malloc & the heap",
            panel: {
              note: "malloc() grabs node memory from the heap while the program runs, so the list grows on demand.",
              points: [
                "<code>malloc()</code> allocates memory <b>during execution</b>",
                "The memory comes from the <b>HEAP</b>",
                "The <b>dynamic</b> method is mostly used",
              ],
            },
            children: [
              {
                id: "sll-malloc-sig",
                label: "malloc signature",
                panel: {
                  points: [
                    "<code>void *malloc(size_t size)</code>",
                    "Returns <code>void *</code>: use it as a pointer to your node",
                    "Returns NULL when the heap is exhausted",
                  ],
                },
              },
              {
                id: "sll-malloc-build",
                label: "build 3 nodes",
                panel: {
                  note: "The lecture's first program: three mallocs, three data values, two links and one NULL.",
                  code: {
                    title: "Three nodes, lecture style",
                    file: "build3.c",
                    lines: [
                      "struct node *one, *two, *three, *head;",
                      "one   = malloc(sizeof(struct node));",
                      "two   = malloc(sizeof(struct node));",
                      "three = malloc(sizeof(struct node));",
                      "one->data   = 1;",
                      "two->data   = 2;",
                      "three->data = 3;",
                      "one->next   = two;",
                      "two->next   = three;",
                      "three->next = NULL;",
                      "head        = one;",
                    ],
                    steps: [
                      { line: 2, note: "Allocate each node from the heap." },
                      { line: 5, note: "Fill in the data fields." },
                      { line: 8, note: "Link the nodes: one to two, two to three." },
                      { line: 10, note: "The last node must point to NULL." },
                      { line: 11, note: "HEAD points at the first node." },
                    ],
                  },
                  mistakes: [
                    "Forgetting three->next = NULL: the traversal never ends",
                  ],
                },
              },
              {
                id: "sll-malloc-alt",
                label: "chained style",
                panel: {
                  note: "The same two-node list written without helper variables, exactly as in the class note.",
                  code: {
                    title: "Same list without helper pointers",
                    file: "chained.c",
                    lines: [
                      "node_t *head = NULL;",
                      "head = malloc(sizeof(node_t));",
                      "head->val = 1;",
                      "head->next = malloc(sizeof(node_t));",
                      "head->next->val = 2;",
                      "head->next->next = NULL;",
                    ],
                    steps: [
                      { line: 2, note: "The first node becomes the head." },
                      { line: 4, note: "The second node hangs off head->next." },
                      { line: 5, note: "Reach through the chain to set the data." },
                      { line: 6, note: "End the list with NULL." },
                    ],
                  },
                },
              },
            ],
          },
          {
            id: "sll-ops",
            label: "List operations",
            panel: {
              note: "The list ADT offers create, traversal, search, insert, delete and sort.",
              viz: {
                kind: "linkedList",
                caption: "Insert and delete nodes by rewiring Next pointers",
              },
              points: [
                "<b>create</b> · <b>traversal</b> · <b>search</b> · <b>sort</b>",
                "Insert: beginning, end, after or before a node",
                "Delete: beginning, end, after or before a node",
              ],
            },
            children: [
              {
                id: "sll-ops-top",
                label: "insert at beginning",
                panel: {
                  note: "Four short steps hook a new node in front of the current head.",
                  points: [
                    "1) create node E",
                    "2) E→data = data",
                    "3) E→next = head",
                    "4) head = E",
                  ],
                  code: {
                    title: "Insert at the top (4 steps)",
                    file: "insert.c",
                    lines: [
                      "void insert(struct Node** head_ref, int new_data) {",
                      "  struct Node* new_node =",
                      "    malloc(sizeof(struct Node));",
                      "  new_node->data = new_data;",
                      "  new_node->next = (*head_ref);",
                      "  (*head_ref) = new_node;",
                      "}",
                    ],
                    steps: [
                      { line: 2, note: "Step 1: create node E with malloc." },
                      { line: 4, note: "Step 2: E→data = data." },
                      { line: 5, note: "Step 3: E→next = head: E adopts the old list." },
                      { line: 6, note: "Step 4: head = E." },
                    ],
                  },
                  mistakes: [
                    "head = E before E→next = head: the old list is lost",
                  ],
                },
                children: [
                  {
                    id: "sll-ops-top-order",
                    label: "rewire E→next first",
                    panel: {
                      points: [
                        "Set E→next = head <b>before</b> moving head",
                        "The wrong order orphans the old list",
                      ],
                    },
                  },
                ],
              },
              {
                id: "sll-ops-after",
                label: "insert after node",
                panel: {
                  note: "The new node adopts the previous node's next, then the previous node adopts the new node.",
                  code: {
                    title: "Insert after a given node",
                    file: "insertAfter.c",
                    lines: [
                      "void insertAfter(struct Node* prev_node, int new_data) {",
                      "  if (prev_node == NULL) {",
                      '    printf("the given previous node cannot be NULL");',
                      "    return;",
                      "  }",
                      "  struct Node* new_node = malloc(sizeof(struct Node));",
                      "  new_node->data = new_data;",
                      "  new_node->next = prev_node->next;",
                      "  prev_node->next = new_node;",
                      "}",
                    ],
                    steps: [
                      { line: 2, note: "Guard: reject a NULL previous node." },
                      { line: 8, note: "The new node adopts prev_node's next first." },
                      { line: 9, note: "Then prev_node points at the new node." },
                    ],
                  },
                  mistakes: [
                    "Swapping lines 8 and 9 orphans the tail of the list",
                  ],
                },
              },
              {
                id: "sll-ops-append",
                label: "append at end",
                panel: {
                  note: "Append must first find the last node, so it walks the whole list.",
                  code: {
                    title: "Append at the end",
                    file: "append.c",
                    lines: [
                      "void append(struct Node** head_ref, int new_data) {",
                      "  struct Node* new_node = malloc(sizeof(struct Node));",
                      "  struct Node* last = *head_ref;",
                      "  new_node->data = new_data;",
                      "  new_node->next = NULL;",
                      "  if (*head_ref == NULL) {",
                      "    *head_ref = new_node;",
                      "    return;",
                      "  }",
                      "  while (last->next != NULL)",
                      "    last = last->next;",
                      "  last->next = new_node;",
                      "}",
                    ],
                    steps: [
                      { line: 5, note: "The new last node must point to NULL." },
                      { line: 6, note: "Empty list: the new node becomes the head." },
                      { line: 10, note: "Walk until the last node." },
                      { line: 12, note: "Hook the new node after the old last one." },
                    ],
                  },
                },
              },
              {
                id: "sll-ops-positions",
                label: "insertion positions",
                panel: {
                  points: [
                    "New <b>first</b> element",
                    "New <b>last</b> element",
                    "<b>Before</b> a given node",
                    "<b>After</b> a given node",
                    "Before a given <b>value</b>",
                    "After a given <b>value</b>",
                  ],
                },
              },
              {
                id: "sll-ops-delete",
                label: "delete a node",
                panel: {
                  note: "Three steps: find the previous node, rewire it, then free the victim.",
                  points: [
                    "1) find the previous node of the node to be deleted",
                    "2) change the next of the previous node",
                    "3) <code>free()</code> the memory of the node",
                  ],
                  code: {
                    title: "Delete by key (3 steps)",
                    file: "delete.c",
                    lines: [
                      "void deleteNode(struct Node** head_ref, int key) {",
                      "  struct Node *temp = *head_ref, *prev = NULL;",
                      "  if (temp != NULL && temp->data == key) {",
                      "    *head_ref = temp->next;",
                      "    free(temp);",
                      "    return;",
                      "  }",
                      "  while (temp != NULL && temp->data != key) {",
                      "    prev = temp;",
                      "    temp = temp->next;",
                      "  }",
                      "  if (temp == NULL) return;",
                      "  prev->next = temp->next;",
                      "  free(temp);",
                      "}",
                    ],
                    steps: [
                      { line: 3, note: "Key at the head: unlink it directly." },
                      { line: 8, note: "Step 1: find the node and its previous node." },
                      { line: 13, note: "Step 2: change the next of the previous node." },
                      { line: 14, note: "Step 3: free() the memory of the node." },
                    ],
                  },
                  mistakes: [
                    "Memory leak: not free()ing the deleted node",
                    "Dereferencing NULL when the key is not in the list",
                  ],
                },
              },
            ],
          },
          {
            id: "sll-apply",
            label: "Applications of lists",
            panel: {
              note: "Any structure that grows at runtime, from stacks to graphs, can be built from linked nodes.",
              points: [
                "Implement <b>stacks, queues, graphs</b> etc.",
                "Insert at the beginning and at the end",
                "No need to know the size in advance",
              ],
            },
            children: [
              { id: "sll-apply-ds", label: "stacks, queues, graphs" },
              { id: "sll-apply-insert", label: "insert at both ends" },
              { id: "sll-apply-size", label: "size unknown in advance" },
            ],
          },
          {
            id: "sll-lab",
            label: "Lab 4 drills",
            panel: {
              note: "Lab 4 builds the singly list from scratch, then a full maintenance suite; the doubly list waits for chapter 6.",
              points: [
                "Q1: create and display a singly linked list",
                "Q2: the ordered-list maintenance suite",
                "Q3: create and display a doubly linked list",
              ],
            },
            children: [
              {
                id: "sll-lab-q1",
                label: "Q1: create & display",
                panel: {
                  note: "Build three nodes, then walk the chain printing each data field.",
                  points: [
                    "Test data: 3 nodes with data 15, 9, 12",
                    "Output: Data = 15 / 9 / 12",
                    "<code>struct node { int num; struct node *nextptr; }</code> *stnode",
                    "Functions: <code>createNodeList(n)</code>, <code>displayList()</code>",
                  ],
                  code: {
                    title: "Insert at the beginning, then print",
                    file: "begininsert.c",
                    credit:
                      'Snippet adapted from <a href="https://github.com/mahendramahara/DSA-in-C-Programing" target="_blank" rel="noreferrer">DSA-in-C-Programing</a> (MIT Licence).',
                    lines: [
                      "struct node {",
                      "  int data;",
                      "  struct node *next;",
                      "};",
                      "struct node *head;",
                      "",
                      "void beginsert(int item) {",
                      "  struct node *ptr = malloc(sizeof(struct node));",
                      "  if (ptr == NULL) {",
                      '    printf("OVERFLOW");',
                      "    return;",
                      "  }",
                      "  ptr->data = item;",
                      "  ptr->next = head;",
                      "  head = ptr;",
                      "}",
                    ],
                    steps: [
                      { line: 8, note: "Allocate one node from the heap." },
                      { line: 9, note: "Overflow check: malloc returns NULL when memory runs out." },
                      { line: 13, note: "Store the item in the new node." },
                      { line: 14, note: "The new node points at the old head." },
                      { line: 15, note: "The new node becomes the head." },
                    ],
                  },
                  examples: [
                    "Repo run with 15, 9, 12: prints 12 9 15, because top inserts reverse the order",
                  ],
                  mistakes: [
                    "Repo fix: the original malloced <code>sizeof(struct node*)</code>, pointer bytes instead of node bytes",
                  ],
                },
              },
              {
                id: "sll-lab-q2",
                label: "Q2: maintenance suite",
                panel: {
                  points: [
                    "<code>createNodeList</code> · <code>displayList</code>",
                    "<code>FindElement(int)</code> · <code>NodeCount()</code>",
                    "<code>NodeInsertatBegin(int)</code> · <code>NodeInsertatEnd(int)</code>",
                    "<code>insertNodeAtMiddle(num, pos)</code>",
                    "<code>FirstNodeDeletion()</code>",
                  ],
                },
              },
              {
                id: "sll-lab-q3",
                label: "Q3: doubly list",
                panel: {
                  points: [
                    "Create and display a doubly linked list",
                    "Details in chapter 6",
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
      title: "Chapter 5 quiz: Linked lists: singly",
      count: 6,
      quizSlug: "05-linked-lists-singly",
    },
  ],
};

export default chapter;
