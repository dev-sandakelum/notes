import type { ChapterData } from "@/content/types";

/**
 * DSA 2.0 · Chapter 7: Trees & binary trees (Lecture 6 · Lab 6).
 *
 * Mind map chapter: root > topic > subtopic > point. Only `note` fields
 * are prose (short, italic); everything else is short points, tables and
 * code. Sources: Trees2026 lecture slides and the Lab 6 sheet, with the
 * slide's 8192 → 14 log-table typo corrected and flagged.
 */
const chapter: ChapterData = {
  meta: {
    slug: "07-trees-and-binary-trees",
    number: 7,
    title: "Trees & binary trees",
    subtitle: "Mind map · Lecture 6 · Lab 6",
    kind: "topic",
    words: 820,
    minutes: 6,
  },
  blocks: [
    {
      type: "paragraph",
      html: "<i>Explore the map: tap the <b>&lt;</b> buttons to fold branches, drag to pan, scroll or pinch to zoom, and tap any node to open its side panel with notes, live players, calculators and code.</i>",
    },
    {
      type: "mindmap",
      alt: "Trees and binary trees mind map: why trees beat linear structures, tree terminology, applications, binary tree definition with level properties, BST preview, representation with newNode code, classifications, balanced versus degenerate shapes, and Lab 6 drills",
      hint: "Tap a node to open its details",
      root: {
        id: "trees",
        label: "Trees and binary trees",
        panel: {
          note: "A tree links each node to many children, cutting search from a long walk to a short climb.",
          points: [
            "<b>Not a linear</b> structure: hierarchical relationships",
            "A set of <b>nodes</b> plus a set of <b>edges</b>",
            "A tree <b>can be empty</b>",
            "Binary tree: at most <b>2</b> children per node",
          ],
          complexity: {
            head: ["Quantity", "Rule", "Example"],
            rows: [
              ["Nodes at level L", "at most 2^L", "level 2 holds 4"],
              ["Nodes in L levels", "2^L − 1", "3 levels hold 7"],
              ["Balanced search", "O(log n)", "7 nodes → 3 visits"],
              ["Linked list search", "O(n)", "7 nodes → 7 visits"],
            ],
            caption: "Tree maths",
          },
          quiz: [
            {
              q: "Which node has no parent?",
              options: ["A leaf", "The root", "A sibling", "An internal node"],
              answer: 1,
              why: "The root has no parent; every other node in the tree descends from it.",
            },
            {
              q: "A binary tree node may have at most:",
              options: ["one child", "two children", "three children", "any number of children"],
              answer: 1,
              why: "Elements have at most two children, named left and right.",
            },
          ],
        },
        children: [
          {
            id: "tree-why",
            label: "Why trees?",
            panel: {
              note: "Arrays and linked lists are linear, so search time stays a little high; trees branch to cut it.",
              points: [
                "Linear structures: search time <b>a little high</b>",
                "Better structures needed for <b>speed</b>",
                "Extend the linked-structure concept to <b>multiple relations</b>",
              ],
            },
            children: [
              {
                id: "tree-why-linear",
                label: "linear is slow",
                panel: {
                  points: [
                    "Arrays and linked lists walk item by item",
                    "Big collections deserve fewer visits",
                  ],
                },
              },
              {
                id: "tree-why-def",
                label: "nodes + edges",
                panel: {
                  points: [
                    "A tree = a <b>set of nodes</b> + a <b>set of edges</b>",
                    "Edges connect pairs of nodes",
                    "The whole structure can be <b>empty</b>",
                  ],
                },
              },
              {
                id: "tree-why-views",
                label: "two views of a tree",
                panel: {
                  points: [
                    "Nature's view: root, branches, leaves",
                    "Computer scientist's view: <b>root at the top</b>",
                    "Diagrams grow <b>downwards</b> from the root",
                  ],
                },
              },
              {
                id: "tree-why-ex",
                label: "course examples",
                panel: {
                  points: [
                    "Fruit tree: <b>duriyan</b> at the root",
                    "Banana and strawberry sit in the middle",
                    "Leaves: apple, cherry, plumb, tomato",
                  ],
                },
                children: [
                  {
                    id: "tree-why-ex-org",
                    label: "restaurant org chart",
                    panel: {
                      points: [
                        "Owner Jake → Manager Brad, Chef Carol",
                        "Brad → Waitress Joyce, Waiter Chris",
                        "Carol → Cook Max, Helper Len",
                        "Left subtree of the root = the Brad branch, right = Carol",
                      ],
                    },
                  },
                ],
              },
            ],
          },
          {
            id: "tree-term",
            label: "Tree terminology",
            panel: {
              note: "Thirteen short words name every position in a tree; the explorer colours each relation.",
              viz: { kind: "terminology", caption: "Tap any node of the A–N specimen tree to colour its relations" },
            },
            children: [
              {
                id: "tree-term-root",
                label: "Root node",
                panel: {
                  points: [
                    "The node with <b>no parent</b>",
                    "All other nodes descend from it",
                  ],
                },
              },
              {
                id: "tree-term-family",
                label: "Parent · child · sibling",
                panel: {
                  points: [
                    "Parent: the node directly above",
                    "Child: the node directly below",
                    "Siblings: children of the <b>same parent</b>",
                  ],
                },
              },
              {
                id: "tree-term-leaf",
                label: "Leaf · internal",
                panel: {
                  points: [
                    "Leaf = external = terminal node: <b>no children</b>",
                    "Internal = nonterminal node: has at least one child",
                  ],
                },
              },
              {
                id: "tree-term-sub",
                label: "Subtree · ancestors",
                panel: {
                  points: [
                    "Subtree: a node <b>plus all its descendants</b>",
                    "Ancestor: any node on the path up to the root",
                    "Descendant: any node below it",
                  ],
                },
              },
              {
                id: "tree-term-degree",
                label: "Degree of a node",
                panel: {
                  points: [
                    "Degree of a node: <b>number of children</b> (subtrees)",
                    "Degree of the tree: the <b>maximum</b> degree of any node",
                  ],
                },
              },
              {
                id: "tree-term-level",
                label: "Level · depth · height",
                panel: {
                  points: [
                    "Level: the root sits at <b>0</b>",
                    "Depth of a node: <b>number of ancestors</b>",
                    "Height of the tree: <b>maximum depth</b>",
                  ],
                  mistakes: [
                    "Confusing height with depth: depth counts a node's ancestors, height is the tree's deepest level",
                    "Counting the root at level 1: this course starts at level 0",
                  ],
                },
              },
              {
                id: "tree-term-ex",
                label: "worked examples",
                panel: {
                  examples: [
                    "A(B(E,F(I,J,K)), C(G), D(H)): root A, internal A · B · C · F, leaves E · I · J · K · G · H · D, height 3",
                    "13-node tree: A level 0, B–D level 1, E–G level 2, H–M level 3",
                    "Degree of A = 3, degree of C = 1, degree of the tree = 3, height 3",
                  ],
                },
              },
            ],
          },
          {
            id: "tree-apps",
            label: "Tree applications",
            panel: {
              note: "The lecture lists seven jobs for trees, from file systems to circuit analysis.",
              points: [
                "Manipulate <b>hierarchical data</b>",
                "Workflow for compositing digital images for visual effects",
                "Router algorithms",
                "Compiler design and text processing",
                "Searching algorithms",
                "Evaluating mathematical expressions",
                "Analysis of electrical circuits",
              ],
            },
            children: [
              {
                id: "tree-apps-files",
                label: "OS file stores",
                panel: {
                  points: [
                    "Directory structure of <b>Windows, Unix, DOS</b>",
                    "Folders nest inside folders: a hierarchy",
                  ],
                },
              },
              {
                id: "tree-apps-vfx",
                label: "VFX compositing workflow",
                panel: {
                  points: [
                    "A shot's layers form a tree",
                    "The compositing workflow runs along it",
                  ],
                },
              },
            ],
          },
          {
            id: "btree",
            label: "Binary tree",
            panel: {
              note: "Each node holds at most two children, named left and right.",
              points: [
                "Elements have <b>at most 2</b> children: left and right",
                "Excellent for searching <b>large amounts</b> of data",
                "Database applications: organize key values that index records",
                "Used to facilitate searches → <b>binary search tree</b>",
              ],
            },
            children: [
              {
                id: "btree-props",
                label: "level properties",
                panel: {
                  points: [
                    "At most <b>2^L</b> nodes at level L",
                    "Level 0: 1 node = 2⁰; level 1: 2; level 2: 4",
                    "Level L holds m nodes → level L+1 holds at most <b>2m</b>",
                  ],
                },
                children: [
                  {
                    id: "btree-props-cap",
                    label: "levels ↔ nodes",
                    panel: {
                      note: "Convert between levels and nodes: L levels hold at most 2^L − 1 nodes.",
                      calc: { kind: "treeCapacity" },
                      points: [
                        "3 levels hold at most 7 nodes",
                        "15 nodes need at least 4 levels",
                      ],
                    },
                  },
                ],
              },
              {
                id: "btree-bst",
                label: "BST preview (ch 9)",
                panel: {
                  note: "Add one ordering rule and a binary tree becomes a search machine; chapter 9 has the details.",
                  points: [
                    "Left subtree: only nodes <b>less</b> than the root",
                    "Right subtree: only nodes <b>greater</b>",
                    "Both subtrees are BSTs too",
                    "Binary trees <b>don't have to be symmetrical</b>",
                  ],
                  examples: [
                    "50(25(12(6,17),37(32,41)),76(65(59,72),89(83,95)))",
                  ],
                  mistakes: [
                    "Calling every binary tree a BST: the left-less, right-greater order property is what makes a BST",
                  ],
                },
                children: [
                  {
                    id: "btree-bst-walk",
                    label: "insert 63 walk",
                    panel: {
                      points: [
                        "63 &gt; 50: go right, to 76",
                        "63 &lt; 76: go left, to 65",
                        "63 &lt; 65: go left, to 59",
                        "63 &gt; 59: 63 becomes 59's <b>right child</b>",
                      ],
                    },
                  },
                ],
              },
            ],
          },
          {
            id: "btree-repr",
            label: "Representing a tree",
            panel: {
              note: "One pointer to the root names the whole tree; each node carries data plus two child pointers.",
              points: [
                "A pointer to the <b>topmost node</b>, the root, represents the tree",
                "Empty tree: <code>root = NULL</code>",
                "Each node: data + left pointer + right pointer",
              ],
            },
            children: [
              {
                id: "btree-repr-code",
                label: "newNode() builder",
                panel: {
                  code: {
                    title: "newNode() builder",
                    file: "btree.c",
                    lines: [
                      "struct node {",
                      "  int data;",
                      "  struct node *left;",
                      "  struct node *right;",
                      "};",
                      "",
                      "struct node* newNode(int data) {",
                      "  struct node* node = malloc(sizeof(struct node));",
                      "  node->data = data;",
                      "  node->left = NULL;",
                      "  node->right = NULL;",
                      "  return(node);",
                      "}",
                      "",
                      "/* main: build a small tree */",
                      "root = newNode(1);",
                      "root->left = newNode(2);",
                      "root->right = newNode(3);",
                      "root->left->left = newNode(4);",
                    ],
                    steps: [
                      { line: 7, note: "newNode takes the data value." },
                      { line: 8, note: "malloc allocates the node on the heap." },
                      { line: 9, note: "Copy the data in." },
                      { line: 10, note: "The left child starts empty." },
                      { line: 11, note: "The right child starts empty." },
                      { line: 12, note: "Return the ready-made node." },
                      { line: 16, note: "The root holds 1." },
                      { line: 17, note: "2 becomes the left child of 1." },
                      { line: 18, note: "3 becomes the right child of 1." },
                      { line: 19, note: "4 becomes the left child of 2." },
                    ],
                  },
                },
              },
              {
                id: "btree-repr-array",
                label: "array representation",
                panel: {
                  points: [
                    "Each element stored at the position corresponding to its <b>number</b>",
                    "The alternative to the linked version",
                  ],
                },
              },
              {
                id: "btree-repr-linked",
                label: "linked representation",
                panel: {
                  points: [
                    "The <b>most popular</b> representation",
                    "binaryTreeNode = element + leftChild + rightChild",
                    "Space: n × sizeof(binaryTreeNode)",
                  ],
                },
              },
            ],
          },
          {
            id: "btree-class",
            label: "Tree classifications",
            panel: {
              note: "Three shape names, from strict to complete to almost complete; each adds a rule about leaves.",
              points: [
                "Strictly binary, complete, almost complete",
                "The shape decides how balanced the tree is",
              ],
            },
            children: [
              {
                id: "btree-class-strict",
                label: "strictly binary",
                panel: {
                  points: [
                    "Every node other than the leaves has <b>two children</b>",
                    "n leaves → always <b>2n − 1</b> nodes",
                  ],
                  examples: [
                    "4 leaves → 2 × 4 − 1 = 7 nodes",
                  ],
                },
              },
              {
                id: "btree-class-complete",
                label: "complete (depth d)",
                panel: {
                  points: [
                    "Strictly binary <b>and</b> all leaves at level d",
                    "Also called <b>completely balanced</b>",
                    "<b>2^d</b> leaves and <b>2^d − 1</b> non-leaf nodes",
                  ],
                  examples: [
                    "d = 2: 4 leaves and 3 non-leaves",
                    "Example tree: D(B(A,C),F(E,G))",
                  ],
                },
              },
              {
                id: "btree-class-almost",
                label: "almost complete",
                panel: {
                  points: [
                    "Each leaf at level <b>d or d−1</b>",
                    "A node with a right descendant at level d must have <b>all left leaf descendants at level d</b>",
                  ],
                  examples: [
                    "F(D(B(A,C),E),J) fails: NO! F has a right descendant at level d, but not all left leaf descendants are at level d!",
                  ],
                  mistakes: [
                    "Calling an almost complete tree complete: check every left leaf descendant first",
                  ],
                },
              },
            ],
          },
          {
            id: "btree-bal",
            label: "Balanced vs degenerate",
            panel: {
              note: "A balanced 7-node tree hides every value three steps from the root; a chain hides it seven.",
              points: [
                "Balanced 7 nodes: worst search depth <b>L = log₂(7+1) = 3</b>",
                "Degenerate chain A→B→C→D→E→F→G: <b>L = 7</b>",
                "Insert and delete must work towards <b>producing balanced trees</b>!",
                "Random insertion order → roughly balanced",
                "Inserting in sorted order degenerates into a <b>linked list</b>",
                "Sometimes the whole tree is rebuilt",
              ],
            },
            children: [
              {
                id: "btree-bal-7",
                label: "7-node comparison",
                panel: {
                  points: [
                    "Balanced: every key within 3 steps of the root",
                    "Chain: the deepest key sits 7 steps down",
                  ],
                  examples: [
                    "Same 7 keys, two shapes: 3 worst-case visits vs 7",
                  ],
                },
              },
              {
                id: "btree-bal-log",
                label: "N vs log₂N",
                panel: {
                  note: "The course table pairs N with log₂N: 1024 items cost 10 tree visits but 1024 list visits.",
                  calc: { kind: "logCompare" },
                  complexity: {
                    head: ["Items N", "Linked list visits", "Balanced tree visits"],
                    rows: [
                      ["2", "2", "1"],
                      ["4", "4", "2"],
                      ["8", "8", "3"],
                      ["16", "16", "4"],
                      ["32", "32", "5"],
                      ["64", "64", "6"],
                      ["128", "128", "7"],
                      ["256", "256", "8"],
                      ["512", "512", "9"],
                      ["1024", "1024", "10"],
                    ],
                    caption: "Worst-case search visits, log₂N",
                  },
                  mistakes: [
                    "The slide table lists 8192 → 14 visits; log₂ 8192 = 13",
                  ],
                },
              },
            ],
          },
          {
            id: "lab6",
            label: "Lab 6 drills",
            panel: {
              note: "Lab 6 opens the tree labs: build a BST by repeated insertion, then print it with inorder traversal.",
              points: [
                "BST construction and inorder traversal program skeleton",
                "<code>struct node</code> with left and right child pointers",
                "inorder: left subtree, the node, then the right subtree",
              ],
              mistakes: [
                "Forgetting to set a new node's left and right to NULL",
              ],
            },
            children: [
              {
                id: "lab6-build",
                label: "build the BST",
                panel: {
                  points: [
                    "Each insert walks from the root down",
                    "Smaller keys go left, larger go right",
                  ],
                },
              },
              {
                id: "lab6-inorder",
                label: "inorder traversal",
                panel: {
                  points: [
                    "<code>inorder(left); print; inorder(right);</code>",
                    "Chapter 8 covers all four traversals",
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
      title: "Chapter 7 quiz: Trees & binary trees",
      count: 6,
      quizSlug: "07-trees-and-binary-trees",
    },
  ],
};

export default chapter;
