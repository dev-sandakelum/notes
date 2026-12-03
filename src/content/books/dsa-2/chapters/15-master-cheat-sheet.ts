import type { ChapterData } from "@/content/types";

/**
 * DSA 2.0 · Chapter 15: Master cheat sheet (whole course).
 *
 * Summary mind map: one branch per course topic, each carrying its
 * chapter's key tables as complexity tables plus examples and exam
 * traps. Only `note` fields are prose (short, italic). Corrections are
 * flagged where the slides slipped (quick sort space, 8192 typo).
 */
const chapter: ChapterData = {
  meta: {
    slug: "15-master-cheat-sheet",
    number: 15,
    title: "Master cheat sheet",
    subtitle: "Mind map · every formula and table on one map",
    kind: "cheatsheet",
    words: 620,
    minutes: 5,
  },
  blocks: [
    {
      type: "paragraph",
      html: "<i>Explore the map: tap the <b>&lt;</b> buttons to fold branches, drag to pan, scroll or pinch to zoom, and tap any node to open its side panel with notes, live players, calculators and code.</i>",
    },
    {
      type: "mindmap",
      alt: "DSA 2.0 master cheat sheet: complexity basics with the growth ladder, stack TOP and queue count bookkeeping, linked list facts, tree node counting and traversals, BST and AVL rules, heap array indexes, the sorting master table, hashing formulas and graph key numbers, with exam traps flagged",
      hint: "Tap a node to open its details",
      root: {
        id: "cheatsheet",
        label: "DSA 2.0 cheat sheet",
        panel: {
          note: "Every formula, table and exam trap from the whole course, arranged by topic on one map.",
          points: [
            "Nine topics, from complexity basics to graphs",
            "Each topic node carries its chapter's key table",
            "Corrections flagged where the slides slipped",
          ],
          complexity: {
            head: ["Topic", "One-liner"],
            rows: [
              ["Stacks", "LIFO · TOP starts at −1"],
              ["Queues", "FIFO · count = rear − front + 1"],
              ["Linked lists", "hop to reach item k"],
              ["Trees", "level L holds 2^L nodes"],
              ["BST & AVL", "in-order = sorted"],
              ["Heaps", "children at 2i+1, 2i+2"],
              ["Sorting", "quick, heap, merge at n log n"],
              ["Hashing", "index = key % tableSize"],
              ["Graphs", "BFS queue · DFS stack"],
            ],
            caption: "The course at a glance",
          },
          quiz: [
            {
              q: "Which traversal of a BST prints the keys in sorted order?",
              options: ["Pre-order", "In-order", "Post-order", "Level order"],
              answer: 1,
              why: "Left subtree (smaller), node, right subtree (greater): the output always ascends.",
            },
            {
              q: "Which sort is stable and needs an extra array?",
              options: ["Quick sort", "Heap sort", "Merge sort", "Selection sort"],
              answer: 2,
              why: "Merge sort keeps equal keys in order and merges into a second, sequential-access array.",
            },
          ],
        },
        children: [
          {
            id: "cs-bigoh",
            label: "Complexity basics",
            panel: {
              note: "Rank every algorithm on one ladder, then count loops to place them.",
              points: [
                "Ladder: O(1) → O(log n) → O(n) → O(n log n) → O(n²) → O(2ⁿ)",
                "Linear search <b>O(N)</b> · binary search <b>O(log N)</b>",
                "Insert unordered <b>O(1)</b> · insert ordered <b>O(N)</b> · delete <b>O(N)</b>",
                "Simple loop <b>O(n)</b> · nested loops <b>O(n²)</b>",
              ],
              calc: {
                kind: "growth",
                hint: "Try n = 1000: n² work is about 100 times the n log n work.",
              },
            },
            children: [
              {
                id: "cs-bigoh-search",
                label: "search costs",
                panel: {
                  note: "Linear search walks every item; binary search halves a sorted range.",
                  points: [
                    "Linear search: <b>O(N)</b>",
                    "Binary search: <b>O(log N)</b>",
                    "Binary search needs a <b>sorted</b> array",
                  ],
                },
              },
              {
                id: "cs-bigoh-rules",
                label: "counting rules",
                panel: {
                  points: [
                    "One simple loop over n items: <b>O(n)</b>",
                    "A loop nested inside a loop: <b>O(n²)</b>",
                  ],
                },
              },
              {
                id: "cs-bigoh-table",
                label: "operation costs",
                panel: {
                  complexity: {
                    head: ["Operation", "Cost"],
                    rows: [
                      ["Linear search", "O(N)"],
                      ["Binary search", "O(log N)"],
                      ["Insert, unordered list", "O(1)"],
                      ["Insert, ordered list", "O(N)"],
                      ["Delete", "O(N)"],
                    ],
                    caption: "List operations",
                  },
                },
              },
            ],
          },
          {
            id: "cs-linear",
            label: "Linear structures",
            panel: {
              note: "Two restricted linear lists: one end for a stack, two ends for a queue.",
            },
            children: [
              {
                id: "cs-lin-stack",
                label: "stack TOP table",
                panel: {
                  complexity: {
                    head: ["TOP", "Meaning"],
                    rows: [
                      ["−1", "empty stack"],
                      ["0", "first element just added"],
                      ["N − 1", "full (N = MAX)"],
                      ["N", "overflow"],
                    ],
                    caption: "TOP bookkeeping",
                  },
                  points: [
                    "Push: <b>TOP+1</b> · Pop: <b>TOP−1</b>",
                    "Stacks are <b>LIFO</b>: last in, first out",
                  ],
                },
              },
              {
                id: "cs-lin-queue",
                label: "queue count",
                panel: {
                  note: "Count the elements from front to rear, with both ends included.",
                  points: [
                    "Count = <b>rear − front + 1</b>",
                    "Queues are <b>FIFO</b>: first in, first out",
                    "Insert at the <b>rear</b>, delete from the <b>front</b>",
                  ],
                },
              },
              {
                id: "cs-lin-circ",
                label: "circular queue tests",
                panel: {
                  note: "A circular queue reuses freed slots; two tests separate full from empty.",
                  points: [
                    "Full: <code>(front == 0 && rear == SIZE−1) || (front == rear+1)</code>",
                    "Empty: <b>front and rear both −1</b>",
                  ],
                  mistakes: [
                    "Forgetting the second full test: a wrapped queue is also full when front == rear+1",
                  ],
                },
              },
              {
                id: "cs-lin-spool",
                label: "SPOOLING",
                panel: {
                  points: [
                    "<b>SPOOLING</b> = Simultaneous Peripheral Operations Online",
                    "Print jobs wait in a queue for the printer",
                  ],
                },
              },
            ],
          },
          {
            id: "cs-ll",
            label: "Linked lists",
            panel: {
              note: "Pointers buy cheap insertion but cost random access.",
            },
            children: [
              {
                id: "cs-ll-node",
                label: "node shape",
                panel: {
                  note: "A node is data plus pointers; the doubly linked version needs a third field.",
                  points: [
                    "Singly linked: <b>data + next</b> pointer",
                    "Doubly linked: <b>3 fields</b>: prev, data, next",
                  ],
                },
              },
              {
                id: "cs-ll-ops",
                label: "no random access",
                panel: {
                  points: [
                    "Reaching item k takes <b>k hops</b> from the head",
                    "<b>No binary search</b>: the middle is not addressable",
                    "Search is <b>O(n)</b>",
                  ],
                  mistakes: [
                    "Trying binary search on a linked list: without random access it cannot work",
                  ],
                },
              },
              {
                id: "cs-ll-sentinel",
                label: "sentinels",
                panel: {
                  points: [
                    "Doubly linked lists use <b>header</b> and <b>trailer</b> sentinel nodes",
                    "Sentinels sit at both ends of the list",
                  ],
                },
              },
              {
                id: "cs-ll-circular",
                label: "circular list",
                panel: {
                  points: [
                    "<b>Any node</b> can be the start",
                    "A queue needs only <b>one pointer</b>",
                    "The last node points back to the first",
                  ],
                },
              },
            ],
          },
          {
            id: "cs-tree",
            label: "Trees",
            panel: {
              note: "Count with powers of two, search with logs: level L holds 2^L nodes.",
            },
            children: [
              {
                id: "cs-tree-counts",
                label: "node counting",
                panel: {
                  examples: [
                    "Level L: <b>2^L</b> nodes",
                    "L levels: <b>2^L − 1</b> nodes in total",
                    "3 levels: 1 + 2 + 4 = 7 nodes",
                  ],
                },
              },
              {
                id: "cs-tree-strict",
                label: "strictly binary",
                panel: {
                  points: [
                    "Every node has <b>0 or 2 children</b>",
                    "n leaves → <b>2n − 1</b> nodes",
                  ],
                  examples: ["4 leaves → 2×4 − 1 = 7 nodes"],
                },
              },
              {
                id: "cs-tree-complete",
                label: "complete tree",
                panel: {
                  note: "A complete binary tree of depth d puts 2^d leaves on the bottom level.",
                  points: [
                    "Depth d: <b>2^d leaves</b>",
                    "Internal nodes: <b>2^d − 1</b>",
                    "Classes: strict · complete · almost complete",
                  ],
                },
              },
              {
                id: "cs-tree-balanced",
                label: "balanced search",
                panel: {
                  note: "A balanced tree of N nodes searches in log₂(N+1) comparisons; a chain needs N.",
                  complexity: {
                    head: ["N", "log₂N"],
                    rows: [
                      ["2", "1"],
                      ["4", "2"],
                      ["8", "3"],
                      ["16", "4"],
                      ["32", "5"],
                      ["64", "6"],
                      ["128", "7"],
                      ["256", "8"],
                      ["512", "9"],
                      ["1024", "10"],
                      ["8192", "13"],
                    ],
                    caption: "N vs log₂N",
                  },
                  mistakes: [
                    "Slide typo: the N vs log₂N table prints 8192 → 14; the correct value is 13",
                  ],
                },
              },
              {
                id: "cs-tree-trav",
                label: "traversal orders",
                panel: {
                  note: "Fix the node's position: before, between or after its two children.",
                  complexity: {
                    head: ["Traversal", "Visit order"],
                    rows: [
                      ["Pre-order", "Node, Left, Right"],
                      ["In-order", "Left, Node, Right"],
                      ["Post-order", "Left, Right, Node"],
                      ["Level order", "top level down, left to right"],
                    ],
                    caption: "Four traversals",
                  },
                  points: [
                    "Trace trick: <b>left side down</b> = pre, <b>underneath</b> = in, <b>right side up</b> = post",
                  ],
                  examples: [
                    "A+B → prefix <b>+AB</b> → postfix <b>AB+</b>",
                    "A+B*C → postfix <b>ABC*+</b>",
                    "(A+B)*(C+D) → postfix <b>AB+CD+*</b>",
                  ],
                },
              },
              {
                id: "cs-tree-hd",
                label: "height vs depth",
                panel: {
                  points: [
                    "Depth of a node: its <b>number of ancestors</b>",
                    "Height of the tree: the <b>maximum depth</b>",
                  ],
                },
              },
            ],
          },
          {
            id: "cs-bst",
            label: "BST & AVL",
            panel: {
              note: "One order property for searching; one balance factor for staying logarithmic.",
            },
            children: [
              {
                id: "cs-bst-order",
                label: "BST order property",
                panel: {
                  points: [
                    "Left subtree keys are <b>less</b> than the node's key",
                    "Right subtree keys are <b>greater</b>",
                    "<b>No duplicates</b> allowed",
                    "In-order traversal → <b>sorted list</b>",
                  ],
                },
              },
              {
                id: "cs-bst-delete",
                label: "delete: 3 cases",
                panel: {
                  complexity: {
                    head: ["Case", "Fix"],
                    rows: [
                      ["Leaf", "just remove the node"],
                      ["One child", "the child takes its place"],
                      ["Two children", "copy the in-order predecessor or successor, then delete that"],
                    ],
                    caption: "BST deletion",
                  },
                  points: [
                    "In-order predecessor: <b>max of the left subtree</b>",
                    "In-order successor: <b>min of the right subtree</b>",
                  ],
                },
              },
              {
                id: "cs-avl-bf",
                label: "balance factor",
                panel: {
                  points: [
                    "<b>BF = hL − hR</b>",
                    "AVL keeps BF in <b>−1, 0 or 1</b>",
                    "AVL insert costs <b>O(log n)</b>",
                    "The new node is always a <b>leaf</b>",
                  ],
                },
              },
              {
                id: "cs-avl-rot",
                label: "rotation cases",
                panel: {
                  complexity: {
                    head: ["Case", "Fix"],
                    rows: [
                      ["LL", "single right rotation"],
                      ["RR", "single left rotation"],
                      ["LR", "left rotation, then right rotation"],
                      ["RL", "right rotation, then left rotation"],
                    ],
                    caption: "AVL rebalancing",
                  },
                  mistakes: [
                    "Naming trap: the lecture names the single rotations LL and RR; other texts name the cases after the insertion path",
                  ],
                },
              },
              {
                id: "cs-rb",
                label: "red-black properties",
                panel: {
                  points: [
                    "1: it is a <b>BST</b>",
                    "2: the root is <b>black</b>",
                    "3: red nodes have <b>black children</b>",
                    "4: every path has the <b>same number of black</b> nodes",
                    "5: new nodes are <b>red</b>",
                    "6: NULL leaves are <b>black</b>",
                  ],
                },
              },
            ],
          },
          {
            id: "cs-heap",
            label: "Heaps",
            panel: {
              note: "A complete tree packed into an array, ordered between parent and children.",
            },
            children: [
              {
                id: "cs-heap-rules",
                label: "shape & order",
                panel: {
                  points: [
                    "Shape property: a <b>complete</b> binary tree",
                    "Min heap order: parent <b>&lt;=</b> children",
                    "Max heap order: parent <b>&gt;=</b> children",
                  ],
                },
              },
              {
                id: "cs-heap-index",
                label: "array indexes",
                panel: {
                  points: [
                    "Children of i: <b>2i+1 and 2i+2</b> (0-based)",
                    "Build: heapify from <b>n/2 − 1</b> downto 0",
                  ],
                  examples: [
                    "Node 0 → children 1 and 2",
                    "Node 1 → children 3 and 4",
                    "n = 7: start heapifying at index 2",
                  ],
                },
              },
              {
                id: "cs-heap-sort",
                label: "heap sort",
                panel: {
                  points: [
                    "Ascending output needs a <b>MAX heap</b>",
                    "Extract max: <b>swap root and last</b>, then heapify",
                    "Time <b>O(n log n)</b> in every case",
                    "Space <b>O(1)</b>, <b>not recursive</b>",
                  ],
                  mistakes: [
                    "Treating a heap as a BST: heaps order parent against children, never left against right",
                  ],
                },
              },
            ],
          },
          {
            id: "cs-sort",
            label: "Sorting master table",
            panel: {
              note: "Six sorts on one table: choose by input size, stability and space.",
              complexity: {
                head: ["Sort", "Time", "Space", "Notes"],
                rows: [
                  ["Selection", "O(n²)", "in-place", "slow · small inputs"],
                  ["Insertion", "O(n²)", "in-place", "slow · small inputs"],
                  ["Bubble", "O(N²)", "in-place", "needs one clean pass to stop"],
                  ["Quick", "O(n log n) avg · O(n²) worst", "O(log n) avg / O(n) worst", "in-place · randomized · fastest for large · not stable"],
                  ["Heap", "O(n log n) all cases", "O(1)", "in-place"],
                  ["Merge", "O(n log n)", "extra array", "sequential access · huge inputs · stable"],
                ],
                caption: "Sorting master table",
              },
              calc: {
                kind: "sortOps",
                hint: "At n = 1000, n² work is about 100 times the n log n work.",
              },
              mistakes: [
                "Slide erratum: quick sort space is O(log n) average and O(n) worst, not O(n log n)",
              ],
            },
            children: [
              {
                id: "cs-sort-quick",
                label: "quick sort traps",
                panel: {
                  points: [
                    "<b>Randomized</b> pivot choice",
                    "<b>Fastest for large</b> inputs",
                    "<b>Not stable</b>",
                    "Worst case <b>O(n²)</b>",
                  ],
                },
              },
              {
                id: "cs-sort-pick",
                label: "picking a sort",
                panel: {
                  complexity: {
                    head: ["You need", "Pick"],
                    rows: [
                      ["Huge inputs, sequential access", "merge sort"],
                      ["Fastest for large inputs", "quick sort"],
                      ["Guaranteed n log n, O(1) space", "heap sort"],
                      ["Small inputs", "selection or insertion"],
                      ["Stability, equal keys keep order", "merge sort"],
                    ],
                    caption: "Choice guide",
                  },
                },
              },
            ],
          },
          {
            id: "cs-hash",
            label: "Hashing",
            panel: {
              note: "One modulo turns a key into a slot; collisions are the price.",
            },
            children: [
              {
                id: "cs-hash-fn",
                label: "hash function",
                panel: {
                  points: [
                    "index = <b>key % tableSize</b> (division-remainder)",
                    "Valid slots: <b>0 to m−1</b>",
                    "<b>Prime</b> table sizes spread keys better",
                    "Average search <b>O(1)</b>, faster than trees' O(log₂ n)",
                  ],
                },
              },
              {
                id: "cs-hash-coll",
                label: "collisions",
                panel: {
                  points: [
                    "Collision: two keys land in the <b>same slot</b>",
                    "Colliding keys are <b>synonyms</b>",
                    "Fix: <b>forward walk</b> to the next empty slot",
                  ],
                },
              },
              {
                id: "cs-hash-del",
                label: "deletion & search",
                panel: {
                  points: [
                    "Delete must <b>mark</b> the slot, not empty it",
                    "Search: hash the key, then <b>walk until found or an empty slot</b>",
                  ],
                },
              },
              {
                id: "cs-hash-ex",
                label: "worked numbers",
                panel: {
                  examples: [
                    "cats = 3+1+20+19 = <b>43</b>",
                    "SSAN hashed <b>mod 47</b>",
                    "580625685 mod 701 = <b>3</b> (701-record table)",
                  ],
                },
              },
            ],
          },
          {
            id: "cs-graph",
            label: "Graphs",
            panel: {
              note: "G = (V, E): the most general structure, swept by a queue or a stack.",
              points: [
                "Degree (directed) = <b>in-degree + out-degree</b>",
              ],
              complexity: {
                head: ["Representation", "Grid", "Values"],
                rows: [
                  ["Adjacency matrix", "V×V", "0 or 1"],
                  ["Incidence matrix", "V×E", "0, 1 or −1"],
                  ["Adjacency list", "one list per vertex", "adjacent vertices"],
                ],
                caption: "Three representations",
              },
            },
            children: [
              {
                id: "cs-graph-num",
                label: "key formulas",
                panel: {
                  complexity: {
                    head: ["Formula", "Value"],
                    rows: [
                      ["Complete graph edges", "n(n−1)/2"],
                      ["Edges per node (complete)", "n − 1"],
                      ["Max spanning trees", "n^(n−2)"],
                      ["Example, n = 3", "3 edges · 3 spanning trees"],
                    ],
                    caption: "Graph numbers",
                  },
                },
              },
              {
                id: "cs-graph-trav",
                label: "BFS vs DFS",
                panel: {
                  complexity: {
                    head: ["BFS", "DFS"],
                    rows: [
                      ["uses a queue", "uses a stack"],
                      ["level by level", "depth wise"],
                      ["slower, more memory", "faster, less memory"],
                      ["result: spanning tree", "result: spanning tree"],
                    ],
                    caption: "Traversal face-off",
                  },
                },
              },
              {
                id: "cs-graph-span",
                label: "spanning trees",
                panel: {
                  points: [
                    "A connected graph can have <b>more than one</b> spanning tree",
                    "All spanning trees share the <b>same number of edges and vertices</b>",
                    "No cycles: <b>minimally connected</b>",
                    "Add an edge and a <b>circuit</b> appears: maximally acyclic",
                    "A disconnected graph has <b>no</b> spanning tree",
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
      title: "Chapter 15 quiz: Master cheat sheet",
      count: 6,
      quizSlug: "15-master-cheat-sheet",
    },
  ],
};

export default chapter;
