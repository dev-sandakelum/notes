import type { ChapterData } from "@/content/types";

/**
 * DSA 2.0 · Chapter 8: Tree traversals (Lecture 7 · Labs 6–7).
 *
 * Mind map chapter: root > topic > subtopic > point. Only `note` fields
 * are prose (short, italic); everything else is short points, tables and
 * code. Sources: Lecture 7 slides (Trees part 2) and the Lab 6 sheet.
 */
const chapter: ChapterData = {
  meta: {
    slug: "08-tree-traversals",
    number: 8,
    title: "Tree traversals",
    subtitle: "Mind map · Lecture 7 · Labs 6–7",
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
      alt: "Tree traversals mind map: applications of binary trees, basic operators, preorder inorder postorder and level order definitions, the path-tracing trick, worked traversal results, the C traversal program, expression trees with infix prefix postfix notation, and height levels with the N versus log N cost table",
      hint: "Tap a node to open its details",
      root: {
        id: "traversals",
        label: "Tree traversals",
        panel: {
          note: "Linear structures have one logical order, but a tree can be visited in several different ways.",
          points: [
            "Many algorithms must visit <b>every node</b> and process its contents",
            "Depth first: <b>preorder</b>, <b>inorder</b>, <b>postorder</b>",
            "Breadth first: <b>level order</b>",
            "Left subtree always before right subtree",
            "Every node is processed exactly once",
          ],
          complexity: {
            head: ["Traversal", "Visit order", "Position numbering"],
            rows: [
              ["<b>Preorder</b>", "Root, Left, Right", "Node=1 · Left=2 · Right=3"],
              ["<b>Inorder</b>", "Left, Root, Right", "Left=1 · Node=2 · Right=3"],
              ["<b>Postorder</b>", "Left, Right, Root", "Left=1 · Right=2 · Node=3"],
              ["<b>Level order</b>", "Level by level, left to right", "breadth first"],
            ],
            caption: "The four ways",
          },
          quiz: [
            {
              q: "The three depth-first traversals differ only in:",
              options: [
                "Which subtree is visited first",
                "When the root is processed",
                "How many times each node is visited",
                "The direction of the tracing path",
              ],
              answer: 1,
              why: "Left always precedes right; pre, in and post just move where the root's processing happens.",
            },
            {
              q: "Level order traversal is also called:",
              options: ["Depth-first traversal", "Breadth-first traversal", "Preorder", "Postorder"],
              answer: 1,
              why: "Level order finishes a whole level before the next one, which is exactly breadth-first.",
            },
          ],
        },
        children: [
          {
            id: "trav-apps",
            label: "Applications of binary trees",
            panel: {
              note: "The lecture lists five classic applications that build on the binary tree structure.",
              points: [
                "<b>Arithmetic expression tree</b>",
                "<b>Binary search tree</b> (chapter 9)",
                "<b>Decision tree</b>",
                "<b>AVL tree</b>",
                "<b>Priority queue</b>: binary heap tree",
              ],
            },
            children: [
              { id: "trav-apps-expr", label: "arithmetic expression tree" },
              { id: "trav-apps-bst", label: "binary search tree" },
              { id: "trav-apps-decision", label: "decision tree" },
              { id: "trav-apps-avl", label: "AVL tree" },
              { id: "trav-apps-heap", label: "priority queue · binary heap" },
            ],
          },
          {
            id: "trav-ops",
            label: "Binary tree operators",
            panel: {
              note: "Six basic operators: three traversals plus search, insert and delete.",
              points: [
                "<b>Pre-order traversal</b>: traverses a tree in a pre-order manner",
                "<b>In-order traversal</b>: traverses in an in-order manner",
                "<b>Post-order traversal</b>: traverses in a post-order manner",
                "<b>Search</b>: searches an element in a tree",
                "<b>Insert</b>: inserts an element in a tree",
                "<b>Delete</b>: deletes an element from a tree",
              ],
            },
            children: [
              { id: "trav-ops-pre", label: "pre-order traversal" },
              { id: "trav-ops-in", label: "in-order traversal" },
              { id: "trav-ops-post", label: "post-order traversal" },
              { id: "trav-ops-search", label: "search an element" },
              { id: "trav-ops-insert", label: "insert an element" },
              { id: "trav-ops-delete", label: "delete an element" },
            ],
          },
          {
            id: "trav-defs",
            label: "Three depth-first orders",
            panel: {
              note: "The three depth-first orders differ only in when the root is processed.",
              points: [
                "<b>Preorder</b>: process the root, then all subtrees left to right",
                "<b>Inorder</b>: left subtree, root, right subtree",
                "<b>Postorder</b>: left subtree, right subtree, then the root",
                "Left is always processed before right, in all three",
              ],
              mistakes: [
                "Mixing up the visit orders: the name gives the root's position, pre = first, in = middle, post = last",
              ],
            },
            children: [
              {
                id: "trav-pre",
                label: "Preorder: root first",
                panel: {
                  points: [
                    "Process the <b>root</b>, then all subtrees, <b>left to right</b>",
                    "Numbering: <b>Node = 1, Left = 2, Right = 3</b>",
                    "The root is always printed first",
                  ],
                  examples: ["On 1(2(4,5),3): preorder 1 2 4 5 3"],
                },
              },
              {
                id: "trav-in",
                label: "Inorder: root middle",
                panel: {
                  points: [
                    "Process the <b>left subtree</b>, the <b>root</b>, the <b>right subtree</b>",
                    "Numbering: <b>Left = 1, Node = 2, Right = 3</b>",
                    "The slide notes inorder gives <b>sorted order</b> on a BST",
                  ],
                  examples: ["On 1(2(4,5),3): inorder 4 2 5 1 3"],
                },
              },
              {
                id: "trav-post",
                label: "Postorder: root last",
                panel: {
                  points: [
                    "Process the <b>left subtree</b>, the <b>right subtree</b>, then the <b>root</b>",
                    "Numbering: <b>Left = 1, Right = 2, Node = 3</b>",
                    "The root is always printed last",
                  ],
                  examples: ["On 1(2(4,5),3): postorder 4 5 2 3 1"],
                },
              },
              {
                id: "trav-bfs",
                label: "Level order (BFS)",
                panel: {
                  note: "Level order reads breadth first: finish a whole level before moving down.",
                  points: [
                    "Also called <b>breadth first</b> traversal",
                    "Visit level by level, left to right",
                    "Runs on a <b>queue</b>, not on recursion",
                  ],
                  examples: ["On 1(2(4,5),3): level order 1 2 3 4 5"],
                  mistakes: [
                    "Forgetting that level order is breadth first and uses a queue, while the depth-first orders use recursion and a stack",
                  ],
                },
              },
              {
                id: "trav-path",
                label: "Path-tracing trick",
                panel: {
                  note: "Draw a path starting on the left of the root and keep it close to the tree.",
                  points: [
                    "Start on the <b>left side of the root</b> and trace around the tree",
                    "The path should <b>stay close</b> to the tree",
                    "<b>Preorder</b>: process when passing <b>down the left side</b> of a node",
                    "<b>Inorder</b>: process when passing <b>underneath</b> a node",
                    "<b>Postorder</b>: process when passing <b>up the right side</b> of a node",
                  ],
                  examples: [
                    "Tree 12(49(13,5),42): preorder 12 49 13 5 42",
                    "Same tree: inorder 13 49 5 12 42",
                    "Same tree: postorder 13 5 49 42 12",
                  ],
                },
                children: [
                  { id: "trav-path-pre", label: "left side: preorder" },
                  { id: "trav-path-in", label: "underneath: inorder" },
                  { id: "trav-path-post", label: "right side: postorder" },
                ],
              },
            ],
          },
          {
            id: "trav-results",
            label: "Worked traversal results",
            panel: {
              note: "Predict each sequence first, then check it against the lecture's exact answers.",
              viz: {
                kind: "bstTraversal",
                caption: "Traversal trainer: predict the sequence on a random BST, then verify",
              },
              examples: [
                "Five-node tree 1(2(4,5),3): preorder 1 2 4 5 3 · inorder 4 2 5 1 3 · postorder 4 5 2 3 1 · level order 1 2 3 4 5",
              ],
            },
            children: [
              {
                id: "trav-results-5",
                label: "Five-node example",
                panel: {
                  note: "The standard example: root 1, children 2 and 3, with 4 and 5 under 2.",
                  points: [
                    "Depth first and breadth first give <b>four different sequences</b> on the same tree",
                  ],
                  examples: [
                    "Preorder (Root, Left, Right): 1 2 4 5 3",
                    "Inorder (Left, Root, Right): 4 2 5 1 3",
                    "Postorder (Left, Right, Root): 4 5 2 3 1",
                    "Breadth first / level order: 1 2 3 4 5",
                  ],
                },
              },
              {
                id: "trav-results-12",
                label: "Lecture 12-tree",
                panel: {
                  note: "The path-tracing slide tree: root 12, left child 49 with 13 and 5, right child 42.",
                  examples: [
                    "Preorder: 12 49 13 5 42",
                    "Inorder: 13 49 5 12 42",
                    "Postorder: 13 5 49 42 12",
                  ],
                },
              },
              {
                id: "trav-results-big",
                label: "Big BST traversals",
                panel: {
                  note: "A 17-node BST from the slides, worked in full: trace the path, do not memorise.",
                  examples: [
                    "Preorder: 41 9 0 3 2 4 37 32 21 73 54 46 72 65 89 74 77",
                    "Postorder: 2 4 3 0 21 32 37 9 46 65 72 54 77 74 89 73 41",
                  ],
                },
              },
            ],
          },
          {
            id: "trav-code",
            label: "C traversal program",
            panel: {
              note: "Three functions share one shape: base case, left recursion, print, right recursion.",
              viz: {
                kind: "traversalPlayer",
                caption: "Step through the real recursive traversal calls",
              },
              code: {
                title: "The three traversals",
                file: "tree.c",
                lines: [
                  "struct node {",
                  "  int data;",
                  "  struct node* left;",
                  "  struct node* right;",
                  "};",
                  "",
                  "void inorder(struct node* root) {",
                  "  if(root==NULL) return;",
                  "  inorder(root->left);",
                  '  printf("%d ->", root->data);',
                  "  inorder(root->right);",
                  "}",
                  "",
                  "void preorder(struct node* root) {",
                  "  if(root==NULL) return;",
                  '  printf("%d ->", root->data);',
                  "  preorder(root->left);",
                  "  preorder(root->right);",
                  "}",
                  "",
                  "void postorder(struct node* root) {",
                  "  if(root==NULL) return;",
                  "  postorder(root->left);",
                  "  postorder(root->right);",
                  '  printf("%d ->", root->data);',
                  "}",
                ],
                steps: [
                  { line: 8, note: "Base case: an empty subtree returns immediately." },
                  { line: 9, note: "Inorder finishes the whole left subtree before printing." },
                  { line: 10, note: "The node prints between its subtrees: Left, Node, Right." },
                  { line: 16, note: "Preorder prints the node first, before any recursion." },
                  { line: 17, note: "Then the left subtree, then the right subtree." },
                  { line: 25, note: "Postorder prints last, after both subtrees are finished." },
                ],
              },
            },
            children: [
              {
                id: "trav-code-build",
                label: "Building the tree in C",
                panel: {
                  note: "main builds 1(12(5,6),9) with createNode, insertLeft and insertRight, then runs all three traversals.",
                  code: {
                    title: "Tree builders + main",
                    file: "tree.c",
                    lines: [
                      "struct node* createNode(int value) {",
                      "  struct node* newNode = malloc(sizeof(struct node));",
                      "  newNode->data = value;",
                      "  newNode->left = NULL;",
                      "  newNode->right = NULL;",
                      "  return newNode;",
                      "}",
                      "",
                      "struct node* insertLeft(struct node *root, int value) {",
                      "  root->left = createNode(value);",
                      "  return root->left;",
                      "}",
                      "",
                      "struct node* insertRight(struct node *root, int value) {",
                      "  root->right = createNode(value);",
                      "  return root->right;",
                      "}",
                      "",
                      "int main() {",
                      "  struct node* root = createNode(1);",
                      "  insertLeft(root, 12);",
                      "  insertRight(root, 9);",
                      "  insertLeft(root->left, 5);",
                      "  insertRight(root->left, 6);",
                      '  printf("Inorder traversal \\n");',
                      "  inorder(root);",
                      '  printf("\\nPreorder traversal \\n");',
                      "  preorder(root);",
                      '  printf("\\nPostorder traversal \\n");',
                      "  postorder(root);",
                      "}",
                    ],
                    steps: [
                      { line: 2, note: "One node = one malloc holding data plus two NULL pointers." },
                      { line: 10, note: "insertLeft grafts a fresh node on as the left child." },
                      { line: 20, note: "The root is created with key 1." },
                      { line: 21, note: "12 goes left of 1 and 9 goes right of 1." },
                      { line: 23, note: "5 and 6 hang under 12: the tree is 1(12(5,6),9)." },
                      { line: 26, note: "main runs all three traversals on the built tree." },
                    ],
                  },
                  examples: [
                    "Inorder: 5 12 6 1 9",
                    "Preorder: 1 12 5 6 9",
                    "Postorder: 5 6 12 9 1",
                  ],
                  mistakes: [
                    "The slide writes createNode(value) with no type; modern compilers want createNode(int value)",
                  ],
                },
              },
            ],
          },
          {
            id: "trav-expr",
            label: "Expression trees",
            panel: {
              note: "Traversing an expression tree prints the expression in infix, prefix or postfix notation.",
              viz: {
                kind: "notationPlayer",
                caption: "Watch one expression tree produce infix, prefix and postfix",
              },
              points: [
                "Inorder gives the <b>infix</b> form",
                "Preorder gives the <b>prefix</b> form, operator first",
                "Postorder gives the <b>postfix</b> form, operator last",
              ],
              complexity: {
                head: ["Expression", "Infix (inorder)", "Prefix (preorder)", "Postfix (postorder)"],
                rows: [
                  ["4 × (3 + 8)", "4 * (3 + 8)", "* 4 + 3 8", "4 3 8 + *"],
                  ["(((A/B)*C)*D)+E", "A/B*C*D+E", "+ * * / A B C D E", "A B / C * D * E +"],
                  ["(A+B) × (X−Y)", "A+B*X-Y · ((A+B) * (X-Y))", "*+AB-XY", "AB+XY-*"],
                ],
                caption: "Traversal = notation",
              },
            },
            children: [
              {
                id: "trav-expr-438",
                label: "4 × (3 + 8)",
                panel: {
                  note: "Operators between, before or after the operands: that is the whole difference between the notations.",
                  examples: [
                    "Infix: 4 * (3 + 8)",
                    "Prefix: * 4 + 3 8",
                    "Postfix: 4 3 8 + *",
                  ],
                },
              },
              {
                id: "trav-expr-convert",
                label: "Conversion drills",
                panel: {
                  note: "The lecture asks you to convert each of these four to prefix and postfix.",
                  points: [
                    "4 + 5",
                    "4 / 3 + 7",
                    "(5 + 2) * (3 + 1)",
                    "4 / (3 + 6) + 5 * 9",
                  ],
                },
              },
              {
                id: "trav-expr-abcde",
                label: "A/B*C*D+E tree",
                panel: {
                  note: "The tree chains + over * over * over /, with A and B deepest on the left.",
                  points: [
                    "Inorder traversal: <code>A/B*C*D+E</code>, the infix form",
                    "Preorder traversal: <code>+ * * / A B C D E</code>, the prefix form",
                    "Postorder traversal: <code>A B / C * D * E +</code>, the postfix form",
                  ],
                },
              },
              {
                id: "trav-expr-abxy",
                label: "(A+B) × (X−Y) tree",
                panel: {
                  note: "Root *, left subtree + holding A and B, right subtree − holding X and Y.",
                  points: [
                    "INFIX1: <code>A+B*X-Y</code>, the inorder without brackets",
                    "INFIX2: <code>((A+B) * (X-Y))</code>, fully bracketed",
                    "PREFIX: <code>*+AB-XY</code>",
                    "POSTFIX: <code>AB+XY-*</code>",
                  ],
                  examples: [
                    "Understand the traversal order to display all four forms",
                  ],
                },
              },
              {
                id: "trav-expr-ex",
                label: "Class exercises",
                panel: {
                  note: "Two lecture exercises: draw the tree first, then read the notations off it.",
                  points: [
                    "Exercise 1: draw the expression tree for <code>A + (B * (C / D))</code>",
                    "Exercise 2: draw the tree for <code>A * B − (C + D) * (P / Q)</code>",
                  ],
                },
              },
              {
                id: "trav-expr-home",
                label: "Home exercises",
                panel: {
                  note: "Four home tasks from the same slide: build the trees, then write their traversals.",
                  points: [
                    "1. <code>( a + b ) / ( c − d * e ) + f + g * h / i</code>",
                    "2. <code>(( A + B ) * ( C + D )) / ( E + F * H )</code>",
                    "3. <code>[a + (b − c)] * [(d − e) / (f + g − h)]</code>",
                    "4. Write the preorder and postorder traversals of the resulting tree",
                  ],
                },
              },
              {
                id: "trav-expr-post",
                label: "Postfix evaluation",
                panel: {
                  note: "Postorder of an expression tree is postfix, which a stack evaluates in one left-to-right scan.",
                  calc: {
                    kind: "postfixEval",
                    hint: "Postorder of the 4 × (3 + 8) tree gives 4 3 8 + *: evaluate it here.",
                  },
                  points: [
                    "Expression tree postorder = <b>postfix</b> notation",
                    "Chapter 3 stack rules evaluate it left to right",
                    "Operands push, operators pop two, compute, push",
                  ],
                  examples: ["4 3 8 + * evaluates to 44"],
                },
              },
            ],
          },
          {
            id: "trav-height",
            label: "Height, levels & cost",
            panel: {
              note: "Height counts links downward, levels count nodes on the path, and both bound the search cost.",
              points: [
                "<b>Node height</b>: path length to the most distant descendant",
                "<b>Tree height</b>: height of the root node",
                "<b>Depth</b>: path length from the node up to the root",
                "<b>Levels</b>: the number of nodes along a path",
              ],
            },
            children: [
              {
                id: "trav-height-tree",
                label: "The E-tree numbers",
                panel: {
                  note: "Root E, children B and F, then A, D, H, then C, G, I at the bottom.",
                  examples: [
                    "Height of E is 3 · height of B is 2 · height of D is 1",
                    "Depth of C is 3 · depth of F is 1",
                    "The tree has 4 levels: the longest path holds 4 nodes",
                  ],
                },
              },
              {
                id: "trav-height-cap",
                label: "2^L − 1 = N nodes",
                panel: {
                  note: "A binary tree of height H has L = H + 1 levels and at most 2^L − 1 nodes.",
                  points: [
                    "Height H means <b>L = H + 1</b> levels",
                    "Maximum nodes: <b>2^L − 1 = N</b>",
                    "Searching a target visits <b>at most L levels</b>",
                    "Completely balanced worst case: <b>log₂(N+1) = L</b>",
                  ],
                  examples: [
                    "2⁴ − 1 = 15 nodes in total, 4 levels, height 3",
                    "Levels = log₂(15+1) = 4",
                  ],
                },
              },
              {
                id: "trav-height-bal",
                label: "Balanced vs degenerate",
                panel: {
                  note: "Insert and delete need to work towards producing balanced trees.",
                  points: [
                    "Balanced 7-node tree: <b>L = log₂(7+1) = 3</b>",
                    "Degenerate chain A→B→C→D→E→F→G: <b>L = 7</b>",
                    "Random insertion order: <b>roughly balanced</b> trees",
                    "Sorted insertion order: degenerates into a <b>linked list</b>",
                    "Balanced search time ∝ <b>log₂ N</b>, linked list ∝ <b>N</b>",
                  ],
                },
              },
              {
                id: "trav-cost",
                label: "N vs log₂N table",
                panel: {
                  note: "Linked list worst-case search grows with N; a balanced binary tree only grows with log₂ N.",
                  complexity: {
                    head: ["N", "log₂ N"],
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
                      ["2048", "11"],
                      ["4096", "12"],
                      ["8192", "14 · slide typo, correct is 13"],
                      ["16384", "13 · correct is 14"],
                      ["32768", "15"],
                    ],
                    caption: "Assumes the tree is balanced",
                  },
                  mistakes: [
                    "Trusting the slide's 8192 → 14 row: log₂ 8192 = 13",
                    "The slide's 8192 and 16384 rows look transposed: correct pairs are 8192 → 13 and 16384 → 14",
                  ],
                },
                children: [
                  {
                    id: "trav-cost-search",
                    label: "Search cost",
                    panel: {
                      points: [
                        "A search visits <b>at most L levels</b>",
                        "Completely balanced worst case: <b>log₂(N+1) = L</b>",
                        "Balanced tree time is proportional to <b>log₂ N</b>",
                        "Linked list worst case is proportional to <b>N</b>",
                      ],
                      examples: ["15 nodes, 4 levels: any search visits at most 4 levels"],
                    },
                  },
                ],
              },
            ],
          },
        ],
      },
    },
    {
      type: "quiz",
      title: "Chapter 8 quiz: Tree traversals",
      count: 6,
      quizSlug: "08-tree-traversals",
    },
  ],
};

export default chapter;
