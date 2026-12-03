import type { ChapterData } from "@/content/types";

/**
 * DSA 2.0 · Chapter 11: Heaps & heap sort (Heap lecture).
 *
 * Mind map chapter: root > topic > subtopic > point. Only `note` fields
 * are prose (short, italic); everything else is short points, tables and
 * code. Sources: the Heap & Heap sort lecture slides and a C heap sort
 * adapted from DSA-in-C-Programing (MIT) where credited.
 */
const chapter: ChapterData = {
  meta: {
    slug: "11-heaps-and-heap-sort",
    number: 11,
    title: "Heaps & heap sort",
    subtitle: "Mind map · Heap lecture",
    kind: "topic",
    words: 800,
    minutes: 6,
  },
  blocks: [
    {
      type: "paragraph",
      html: "<i>Explore the map: tap the <b>&lt;</b> buttons to fold branches, drag to pan, scroll or pinch to zoom, and tap any node to open its side panel with notes, live players, calculators and code.</i>",
    },
    {
      type: "mindmap",
      alt: "Heaps and heap sort mind map: the heap definition as a binary tree abstract data type, the two heap rules of shape and order with min heap and max heap examples, important heap facts about duplicates and BST rules, insertion growing and deletion shrinking operations, the array representation with 2i+1 and 2i+2 index formulas, heapify build heap and heap sort pseudocode with the two phases and direction rule, the 16 4 7 1 12 19 worked example with the full sort trace, and heap applications",
      hint: "Tap a node to open its details",
      root: {
        id: "heaps",
        label: "Heaps &amp; heap sort",
        panel: {
          note: "A heap is a complete binary tree with an order rule, so the extreme value always sits at the root.",
          points: [
            "A heap is a <b>binary tree</b>: at most two children per parent",
            "The heap is an <b>abstract data type</b>",
            "Used behind the scenes for <b>heap sort</b>",
            "Two properties: <b>order</b> and <b>shape</b>",
          ],
          complexity: {
            head: ["Measure", "Heap sort"],
            rows: [
              ["Worst", "O(n log n)"],
              ["Best", "O(n log n)"],
              ["Average", "O(n log n)"],
              ["Space", "O(1)"],
            ],
            caption: "Heap sort cost",
          },
          quiz: [
            {
              q: "In a min-heap, the smallest element always sits:",
              options: [
                "at the leftmost leaf",
                "at the root",
                "at the rightmost leaf",
                "anywhere on the bottom level",
              ],
              answer: 1,
              why: "Every parent is ≤ its children, so the minimum value bubbles all the way up to the root.",
            },
            {
              q: "To sort into increasing order, heap sort uses a:",
              options: ["min-heap", "max-heap", "either heap works", "binary search tree"],
              answer: 1,
              why: "Increasing order needs a max-heap: the maximum at the root is extracted first and lands at the end.",
            },
          ],
        },
        children: [
          {
            id: "heap-def",
            label: "What is a heap?",
            panel: {
              note: "At the most, each parent has two children; the heap itself is an abstract data type.",
              points: [
                "A heap is a <b>binary tree</b>: at the most, each parent has two children",
                "The heap is an <b>abstract data type</b>",
                "Used behind the scenes for <b>heap sort</b>",
              ],
            },
            children: [
              {
                id: "heap-def-adt",
                label: "an abstract data type",
                panel: {
                  points: [
                    "Defined by its rules and operations, not by an implementation",
                    "Usually stored in a plain array",
                  ],
                },
              },
              {
                id: "heap-def-two",
                label: "its two properties",
                panel: {
                  points: [
                    "<b>Order</b>: nodes arranged by value, max heap or min heap",
                    "<b>Shape</b>: all levels full except the last, filled strictly left to right",
                  ],
                },
              },
            ],
          },
          {
            id: "heap-rules",
            label: "Two heap rules",
            panel: {
              note: "Both rules must hold at once; break the shape or the order and it is not a heap.",
              points: [
                "Rule 1 <b>SHAPE</b>: a complete binary tree",
                "Rule 2 <b>ORDER</b>: parent &lt;= children (min-heap) or parent &gt;= children (max-heap)",
                "In both cases, the last node can be alone",
              ],
              mistakes: [
                "Checking only the order rule: a heap must also be a complete binary tree",
              ],
            },
            children: [
              {
                id: "heap-rules-shape",
                label: "Rule 1: shape",
                panel: {
                  points: [
                    "All levels must be full, except the last",
                    "The last level is filled <b>strictly left to right</b>",
                    "Complete binary tree: all levels filled except possibly the last, and the last level has all keys as left as possible",
                  ],
                },
              },
              {
                id: "heap-rules-order",
                label: "Rule 2: order",
                panel: {
                  points: [
                    "Min-heap: every parent <b>&lt;=</b> its children",
                    "Max-heap: every parent <b>&gt;=</b> its children",
                    "Only the parent-vs-children order is checked",
                  ],
                  mistakes: [
                    "Expecting left &lt; right order inside a heap: sibling order is never checked",
                  ],
                },
              },
              {
                id: "heap-rules-min",
                label: "min heap",
                panel: {
                  points: [
                    "Every parent <b>&lt;=</b> its children",
                    "The <b>minimum</b> value is always at the root",
                  ],
                  examples: [
                    "Lecture tree: root 5; children 12, 20; and 12's children 25, 13",
                  ],
                },
              },
              {
                id: "heap-rules-max",
                label: "max heap",
                panel: {
                  points: [
                    "Every parent <b>&gt;=</b> its children",
                    "The <b>maximum</b> value is always at the root",
                  ],
                  examples: [
                    "Lecture tree: root 58; children 40, 50; 40's children 31, 3; and 50's child 40",
                  ],
                },
              },
            ],
          },
          {
            id: "heap-facts",
            label: "Important heap facts",
            panel: {
              note: "Three facts trip students up: duplicates are fine, BST rules do not apply, and sibling order is free.",
              points: [
                "In heap, we can have <b>duplicate values</b>: no restriction against that",
                "A heap does <b>not</b> follow the rules of a Binary Search tree",
                "Ordering of the child nodes is <b>not important</b>: only parent vs children matters",
              ],
            },
            children: [
              {
                id: "heap-facts-dups",
                label: "duplicates allowed",
                panel: {
                  points: [
                    "The same value may sit in a parent and a child, or in two siblings",
                    "The lecture max-heap holds the value 40 twice",
                  ],
                },
              },
              {
                id: "heap-facts-bst",
                label: "not a BST",
                panel: {
                  points: [
                    "The left node does not have to be smaller than the right node",
                    "Only the heap-order property is checked",
                  ],
                },
              },
              {
                id: "heap-facts-drill",
                label: "which one is a heap?",
                panel: {
                  note: "Check the shape first, then the order; failing either rule disqualifies the tree.",
                  examples: [
                    "Lecture trees A, B, C: <b>Part C is the heap binary tree</b>",
                    "Another set: <b>only (a) is a heap</b>; (b) is not a heap as it is not complete, and (c) is complete but does not satisfy the second property",
                  ],
                },
              },
            ],
          },
          {
            id: "heap-ops",
            label: "Heap operations",
            panel: {
              note: "Growing adds a node at the leftmost spot; shrinking removes the root and restores the order.",
              points: [
                "<b>Insertion</b> (growing)",
                "<b>Deletion</b> (shrinking)",
                "<b>Find max/min</b>: always at the root",
              ],
            },
            children: [
              {
                id: "heap-ops-insert",
                label: "insertion: growing",
                panel: {
                  note: "A new node can only ever join at the left-most available spot at the lowest possible level.",
                  points: [
                    "Add a node only to the <b>left-most available spot</b>, at the lowest possible level",
                    "Then restore the order property",
                    "We must always maintain the <b>shape and structure</b> of a heap",
                  ],
                  examples: [
                    "Insert 85: it takes the left-most free spot, the order is restored, and the lecture declares: <b>This is a heap tree now</b>",
                  ],
                },
                children: [
                  {
                    id: "heap-ops-insert-85",
                    label: "insert 85 example",
                    panel: {
                      points: [
                        "85 joins at the left-most available node, lowest level",
                        "The order property is repaired after the placement",
                      ],
                    },
                  },
                ],
              },
              {
                id: "heap-ops-delete",
                label: "deletion: shrinking",
                panel: {
                  points: [
                    "Heaps usually remove the <b>root</b>: always the largest or smallest value",
                    "Move the <b>last element</b> to the root",
                    "Then restore the heap property",
                  ],
                },
              },
              {
                id: "heap-ops-find",
                label: "find max or min",
                panel: {
                  points: [
                    "Max-heap: the maximum is at the root",
                    "Min-heap: the minimum is at the root",
                    "No searching needed: just read the root",
                  ],
                },
              },
            ],
          },
          {
            id: "heap-arr",
            label: "Array representation",
            panel: {
              note: "A heap needs no pointers: the children of index i live at 2i+1 and 2i+2.",
              points: [
                "Left child of i: <b>(2·i) + 1</b>",
                "Right child of i: <b>(2·i) + 2</b>",
                "Parent of i: <b>(i − 1) / 2</b>, integer division",
              ],
              calc: {
                kind: "heapIndex",
                hint: "Try the lecture array (size 9): index 0 has children 1 and 2, and the last parent is index 3.",
              },
              mistakes: [
                "Using 2i and 2i+1, the 1-based formulas, in a 0-based array: children live at 2i+1 and 2i+2",
              ],
            },
            children: [
              {
                id: "heap-arr-example",
                label: "the lecture array",
                panel: {
                  examples: [
                    "Max-heap array, indices 0 to 8: <b>80, 18, 40, 13, 5, 25, 1, 2, 9</b>",
                    "80 at index 0 → left child 18 at index 1, right child 40 at index 2",
                    "18 at index 1 → children 13 (index 3) and 5 (index 4)",
                    "40 at index 2 → children 25 (index 5) and 1 (index 6)",
                  ],
                },
              },
              {
                id: "heap-arr-leaves",
                label: "where leaves live",
                panel: {
                  points: [
                    "Indices <b>n/2</b> to n − 1 hold the leaves",
                    "The last parent sits at index <b>n/2 − 1</b>",
                    "Build heap starts at the last parent and works up",
                  ],
                },
              },
            ],
          },
          {
            id: "heap-proc",
            label: "Heapify · build · sort",
            panel: {
              note: "Three procedures stack up: heapify fixes one subtree, build heap fixes the array, heap sort sorts it.",
              points: [
                "<b>Heapify</b>: repair one subtree",
                "<b>Build Heap</b>: heapify bottom-up over the array",
                "<b>Heap Sort</b>: extract the root repeatedly",
              ],
            },
            children: [
              {
                id: "heap-proc-heapify",
                label: "Heapify(A, i)",
                panel: {
                  note: "Heapify compares the parent with its largest child and swaps only when the child wins.",
                  points: [
                    "Picks the <b>largest child key</b> and compares it to the parent key",
                    "Parent key larger → heapify quits",
                    "Otherwise it swaps the parent key with the largest child key",
                    "The parent now becomes larger than its children",
                  ],
                  code: {
                    title: "Heapify (lecture pseudocode)",
                    file: "heapify.txt",
                    lines: [
                      "Heapify(A, i) {",
                      "  l = left(i);  r = right(i);",
                      "  if l <= heapsize[A] and A[l] > A[i]",
                      "       then largest = l  else largest = i",
                      "  if r <= heapsize[A] and A[r] > A[largest]",
                      "       then largest = r",
                      "  if largest != i",
                      "       then swap A[i] <-> A[largest]",
                      "            Heapify(A, largest)",
                      "}",
                    ],
                    steps: [
                      { line: 3, note: "Left child inside the heap and bigger than the parent? It leads so far." },
                      { line: 5, note: "The right child gets the same check against the best so far." },
                      { line: 7, note: "Neither child won: the parent already satisfies the heap property, so heapify quits." },
                      { line: 8, note: "A larger child won: swap the parent with the largest child key." },
                      { line: 9, note: "Continue one level down; the swapped element may still be small." },
                    ],
                  },
                },
              },
              {
                id: "heap-proc-build",
                label: "Build Heap",
                panel: {
                  note: "Build heap runs heapify over every internal node, bottom-up, from the last parent to the root.",
                  points: [
                    "Heapify used in a <b>bottom-up</b> fashion converts an array A[1..n] into a heap",
                    "The elements in A[n/2+1..n] are all leaves, so they are skipped",
                    "BUILD_HEAP goes through the remaining nodes and runs Heapify on each one",
                  ],
                  code: {
                    title: "Buildheap (lecture pseudocode)",
                    file: "buildheap.txt",
                    lines: [
                      "Buildheap(A) {",
                      "  heapsize[A] = length[A];",
                      "  for i = length[A]/2 down to 1",
                      "       do Heapify(A, i)",
                      "}",
                    ],
                    steps: [
                      { line: 2, note: "The heap initially covers the whole array." },
                      { line: 3, note: "Start at the last parent: everything beyond n/2 is a leaf." },
                      { line: 4, note: "Heapify each parent, moving up to the root." },
                    ],
                  },
                  mistakes: [
                    "Running build heap top-down from the root: heapify assumes both subtrees are already heaps",
                  ],
                },
              },
              {
                id: "heap-proc-sort",
                label: "Heap Sort",
                panel: {
                  note: "Build a heap, then repeatedly swap the maximum into its final place and shrink the heap by one.",
                  points: [
                    "Starts by using BUILD-HEAP to build a heap on the input array A[1..n]",
                    "The maximum sits at the root A[1]: exchange it with A[n]",
                    "Discard node n, then make the remaining elements into a heap again",
                    "The new root may violate the heap property: heapify restores it",
                  ],
                  viz: {
                    kind: "heap",
                    caption: "Heap + heap sort player: build, insert and sort the lecture array",
                  },
                  code: {
                    title: "Heapsort (lecture pseudocode)",
                    file: "heapsort.txt",
                    lines: [
                      "Heapsort(A) {",
                      "  Buildheap(A);",
                      "  for i = length[A] down to 2",
                      "       do swap A[1] <-> A[i]",
                      "          heapsize[A] = heapsize[A] - 1",
                      "          Heapify(A, 1)",
                      "}",
                    ],
                    steps: [
                      { line: 2, note: "Phase 1: turn the whole array into a max-heap." },
                      { line: 4, note: "The root holds the maximum: swap it with the last heap slot." },
                      { line: 5, note: "Shrink the heap: the swapped maximum is in its final position." },
                      { line: 6, note: "The new root may violate the heap property, so heapify restores it." },
                    ],
                  },
                },
              },
              {
                id: "heap-proc-phases",
                label: "two phases",
                panel: {
                  note: "Build a heap from an arbitrary array, then use the heap to sort the data.",
                  points: [
                    "Phase 1: <b>build a heap</b> from an arbitrary array",
                    "Phase 2: <b>use the heap</b> to sort the data",
                    "Two major steps: transform the tree into a heap, then extract the largest and re-heap",
                  ],
                  complexity: {
                    head: ["Advantage", "Detail"],
                    rows: [
                      ["Primary advantage", "efficiency"],
                      ["Execution time", "O(n log n)"],
                      ["Memory", "constant, O(1), unlike the other n log n sorts"],
                      ["Why O(1)", "the algorithm is not recursive"],
                    ],
                    caption: "Why heap sort wins",
                  },
                  calc: {
                    kind: "sortOps",
                    hint: "Compare an n² sort with heap sort's n log n: try n = 1000 for roughly a 100× gap.",
                  },
                  mistakes: [
                    "Thinking heap sort needs extra O(n) memory: it sorts in place, O(1)",
                  ],
                },
              },
              {
                id: "heap-proc-direction",
                label: "sort direction rule",
                panel: {
                  points: [
                    "To sort the elements in the <b>decreasing</b> order, use a <b>min heap</b>",
                    "To sort the elements in the <b>increasing</b> order, use a <b>max heap</b>",
                  ],
                  mistakes: [
                    "Mixing up the direction rule: increasing order needs a max heap, decreasing needs a min heap",
                  ],
                },
              },
              {
                id: "heap-proc-code",
                label: "heap sort in C",
                panel: {
                  note: "The lecture algorithm in real 0-based C: build from the last parent, then swap the root down.",
                  code: {
                    title: "Heapify + heap sort",
                    file: "heapsort.c",
                    lines: [
                      "void heapify(int arr[], int n, int i) {",
                      "  int largest = i;",
                      "  int l = 2 * i + 1;",
                      "  int r = 2 * i + 2;",
                      "  if (l < n && arr[l] > arr[largest])",
                      "    largest = l;",
                      "  if (r < n && arr[r] > arr[largest])",
                      "    largest = r;",
                      "  if (largest != i) {",
                      "    int temp = arr[i];",
                      "    arr[i] = arr[largest];",
                      "    arr[largest] = temp;",
                      "    heapify(arr, n, largest);",
                      "  }",
                      "}",
                      "",
                      "void heapSort(int arr[], int n) {",
                      "  for (int i = n / 2 - 1; i >= 0; i--)",
                      "    heapify(arr, n, i);",
                      "  for (int i = n - 1; i > 0; i--) {",
                      "    int temp = arr[0];",
                      "    arr[0] = arr[i];",
                      "    arr[i] = temp;",
                      "    heapify(arr, i, 0);",
                      "  }",
                      "}",
                    ],
                    steps: [
                      { line: 5, note: "Left child exists (l < n) and beats the parent: it becomes the candidate." },
                      { line: 7, note: "The right child is checked against the best so far." },
                      { line: 9, note: "A larger child won: the parent must sink." },
                      { line: 13, note: "Recurse one level down until the order holds." },
                      { line: 18, note: "Build heap: heapify every parent from the last one, n/2 − 1, up to the root." },
                      { line: 21, note: "Sort phase: save the maximum sitting at the root." },
                      { line: 23, note: "It lands at the end of the shrinking heap, in final position." },
                      { line: 24, note: "The heap size is now i; heapify restores the root." },
                    ],
                    credit:
                      'Snippet adapted from <a href="https://github.com/mahendramahara/DSA-in-C-Programing" target="_blank" rel="noreferrer">DSA-in-C-Programing</a> (MIT Licence).',
                  },
                },
              },
            ],
          },
          {
            id: "heap-ex",
            label: "Worked example",
            panel: {
              note: "Convert 16, 4, 7, 1, 12, 19 into a heap, then heap sort it down to 1 4 7 12 16 19.",
              points: [
                "Build phase: turn [16, 4, 7, 1, 12, 19] into the heap [19, 12, 16, 1, 4, 7]",
                "Sort phase: extract the root six times",
              ],
            },
            children: [
              {
                id: "heap-ex-build",
                label: "build the heap",
                panel: {
                  note: "Picture the array as a complete tree, then heapify bottom-up.",
                  examples: [
                    "Start: [16, 4, 7, 1, 12, 19] as the tree 16(4(1, 12), 7(19))",
                    "Node 7 &lt; 19 → swap ⇒ 16(4(1, 12), 19(7))",
                    "Node 4 &lt; 12 → swap ⇒ 16(12(1, 4), 19(7))",
                    "Root 16 &lt; 19 → swap ⇒ 19(12(1, 4), 16(7))",
                    "Final heap array: <b>[19, 12, 16, 1, 4, 7]</b>",
                  ],
                },
              },
              {
                id: "heap-ex-sort",
                label: "heap sort trace",
                panel: {
                  note: "Take out the root, heapify, repeat: the sorted region grows from the right.",
                  examples: [
                    "Take out 19 → A: 7 12 16 1 4 | sorted 19 → heapify → 16 12 7 1 4 | 19",
                    "Take out 16 → 4 12 7 1 | 16 19 → heapify → 12 4 7 1 | 16 19",
                    "Take out 12 → 1 4 7 | 12 16 19 → heapify → 7 4 1 | 12 16 19",
                    "Take out 7 → 1 4 | 7 12 16 19 → heapify → 4 1 | 7 12 16 19",
                    "Take out 4 → 1 | 4 7 12 16 19",
                    "Take out 1 → done",
                  ],
                },
                children: [
                  {
                    id: "heap-ex-step1",
                    label: "the first extraction",
                    panel: {
                      points: [
                        "Swap the root 19 with the last element 7",
                        "Heapify [7, 12, 16, 1, 4]: 7 sinks, 16 rises to the root",
                        "Result: 16 12 7 1 4, with 19 parked at the end",
                      ],
                    },
                  },
                ],
              },
              {
                id: "heap-ex-final",
                label: "final sorted array",
                panel: {
                  points: [
                    "Final result: <b>1 4 7 12 16 19</b>",
                    "Each extraction moved the current maximum to the end of the shrinking heap",
                  ],
                },
              },
            ],
          },
          {
            id: "heap-apps",
            label: "Uses of heaps",
            panel: {
              note: "Quick extremes, priority queues and a guaranteed n log n sort make heaps a standard tool.",
              points: [
                "Quickly find the <b>smallest and largest</b> element of a collection",
                "Implementation of <b>Priority queue</b> in graph algorithms",
                "Overcome the worst case of Quick Sort, <b>O(n²)</b>, with heap sort's O(n log n)",
                "Finding order in statistics",
                "The <b>Linux Kernel</b> uses heap sort because of the O(n log n)",
                "Pick the task with the <b>highest priority</b> out of many things",
                "<b>Interval scheduling</b>: tasks with start and finish times, do as many as possible",
                "Efficient sorting",
              ],
            },
            children: [
              {
                id: "heap-apps-pq",
                label: "priority queues",
                panel: {
                  points: [
                    "Heaps implement the <b>priority queue</b> used in graph algorithms",
                    "The root always exposes the highest-priority item",
                  ],
                },
              },
              {
                id: "heap-apps-sort",
                label: "beating quick sort",
                panel: {
                  points: [
                    "Quick sort can degrade to <b>O(n²)</b>",
                    "Heap sort keeps <b>O(n log n)</b> in every case",
                  ],
                },
              },
              {
                id: "heap-apps-kernel",
                label: "Linux kernel",
                panel: {
                  points: [
                    "The Linux Kernel uses heap sort because of the O(n log n)",
                    "Valued in security and embedded systems",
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
      title: "Chapter 11 quiz: Heaps & heap sort",
      count: 6,
      quizSlug: "11-heaps-and-heap-sort",
    },
  ],
};

export default chapter;
