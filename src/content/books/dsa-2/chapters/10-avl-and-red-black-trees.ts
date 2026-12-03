import type { ChapterData } from "@/content/types";

/**
 * DSA 2.0 · Chapter 10: AVL & red-black trees (Lectures 8–9).
 *
 * Mind map chapter: root > topic > subtopic > point. Only `note` fields
 * are prose (short, italic); everything else is short points, tables and
 * code. Sources: the AVL trees 2026 lecture slides and C helpers adapted
 * from DSA-in-C-Programing (MIT) where credited.
 */
const chapter: ChapterData = {
  meta: {
    slug: "10-avl-and-red-black-trees",
    number: 10,
    title: "AVL & red-black trees",
    subtitle: "Mind map · Lectures 8–9",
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
      alt: "AVL and red-black trees mind map: the balanced search tree family, the balance factor rule with AVL verdict drills, maintaining balance after inserts and deletes, the search, insertion and deletion operations, the four rotations LL RR LR RL with the case to cure map and rebalance code, the insert 1 to 8 worked example and balance check drill, AVL versus plain BST costs, and the six red-black colour rules with insertion steps",
      hint: "Tap a node to open its details",
      root: {
        id: "avlrb",
        label: "AVL &amp; red-black trees",
        panel: {
          note: "Balanced search trees repair their own shape after every change, so search, insert and delete all stay logarithmic.",
          points: [
            "AVL tree: a <b>self-balanced</b> binary search tree",
            "Balance factor of every node is <b>no more than 1</b>",
            "Red-black tree: a BST plus <b>colour rules</b>",
            "Cures for imbalance: <b>rotations</b> and <b>recoloring</b>",
          ],
          complexity: {
            head: ["Operation", "AVL", "Red-black"],
            rows: [
              ["Search", "O(log n)", "O(log n)"],
              ["Insertion", "O(log n)", "O(log n)"],
              ["Deletion", "O(log n)", "O(log n)"],
            ],
            caption: "Balanced tree costs",
          },
          quiz: [
            {
              q: "The balance factor of a node equals:",
              options: [
                "height(left subtree) − height(right subtree)",
                "height(right subtree) − height(left subtree)",
                "nodes(left subtree) − nodes(right subtree)",
                "height of the tree − depth of the node",
              ],
              answer: 0,
              why: "BF = hL − hR, and every node must keep it at −1, 0 or +1.",
            },
            {
              q: "Every newly inserted red-black tree node starts out:",
              options: ["Black", "Red", "The root colour", "Either colour"],
              answer: 1,
              why: "Rule 5: every new node is inserted RED; only the root must end up BLACK.",
            },
          ],
        },
        children: [
          {
            id: "avl-family",
            label: "Balanced tree family",
            panel: {
              note: "Plain BSTs can degenerate into chains, so the course shows a whole family of self-balancing trees.",
              points: [
                "Family: AVL trees, 2-3 trees, 2-3-4 trees, B-trees, red-black trees",
                "All of them keep the height close to <b>log n</b>",
                "Sorted input is exactly what breaks a plain BST",
              ],
            },
            children: [
              {
                id: "avl-fam-degenerate",
                label: "why balance matters",
                panel: {
                  points: [
                    "Worst case in a plain BST: a <b>degenerate</b> chain, search O(n)",
                    "Balanced trees guarantee <b>O(log n)</b> search",
                  ],
                },
              },
              {
                id: "avl-fam-members",
                label: "the five members",
                panel: {
                  points: [
                    "<b>AVL trees</b> (this chapter)",
                    "<b>2-3 trees</b> and <b>2-3-4 trees</b>",
                    "<b>B-trees</b>",
                    "<b>Red-Black trees</b> (this chapter)",
                  ],
                },
              },
            ],
          },
          {
            id: "avl-def",
            label: "AVL tree &amp; balance factor",
            panel: {
              note: "An AVL tree is a self-balanced BST where every node keeps its balance factor within −1, 0 or +1.",
              points: [
                "AVL = <b>self-balanced</b> binary search tree",
                "<b>BF = height of left subtree − height of right subtree</b>",
                "BF of every node ∈ {−1, 0, +1}",
                "Balanced = left and right subtree heights differ by at most 1 at every node",
                "Every AVL tree is a BST, but not all BSTs are AVL trees",
              ],
              calc: {
                kind: "balanceFactor",
                hint: "Try hL = 3, hR = 1 on a left-left insert: BF = +2, so a single right rotation is due.",
              },
            },
            children: [
              {
                id: "avl-def-bf",
                label: "reading the BF",
                panel: {
                  points: [
                    "BF &gt; 0: the <b>left</b> subtree is taller",
                    "BF &lt; 0: the <b>right</b> subtree is taller",
                    "BF = 0: both subtrees have equal height",
                  ],
                  mistakes: [
                    "Computing BF as right − left flips every sign: the formula is left − right",
                  ],
                },
              },
              {
                id: "avl-def-values",
                label: "allowed BF values",
                panel: {
                  points: [
                    "Only <b>−1, 0 and +1</b> are allowed",
                    "BF = 2 or −2 means the tree is imbalanced",
                    "A leaf always has BF = 0",
                  ],
                },
              },
              {
                id: "avl-def-verdicts",
                label: "AVL or not?",
                panel: {
                  note: "Exam drill: compute BF at every node; one value of ±2 disqualifies the whole tree.",
                  examples: [
                    "Every left subtree exactly 1 taller than the right → still an <b>AVL</b> tree",
                    "Subtree rooted at 8 has height 3, subtree rooted at 18 has height 1 → BF = 3 − 1 = +2 → <b>not AVL</b>",
                  ],
                  mistakes: [
                    "Thinking any BST is automatically an AVL tree",
                  ],
                },
              },
              {
                id: "avl-def-viz",
                label: "explore a valid AVL",
                panel: {
                  note: "Every node wears its balance factor badge, and all of them stay inside −1 to +1.",
                  viz: {
                    kind: "avlTree",
                    caption: "A valid AVL tree: BF badges at every node",
                  },
                },
              },
              {
                id: "avl-def-code",
                label: "height &amp; BF in C",
                panel: {
                  note: "Heights are cached inside each node, so the balance factor costs one subtraction.",
                  code: {
                    title: "Balance factor helpers",
                    file: "avl.c",
                    lines: [
                      "int height(node *n) {",
                      "  if (n == NULL)",
                      "    return 0;",
                      "  return n->height;  /* a leaf stores 1 */",
                      "}",
                      "",
                      "int getBF(node *n) {",
                      "  if (n == NULL)",
                      "    return 0;",
                      "  return height(n->left) - height(n->right);",
                      "}",
                    ],
                    steps: [
                      { line: 3, note: "An empty subtree contributes height 0." },
                      { line: 4, note: "Real nodes carry a cached height; a fresh leaf stores 1." },
                      { line: 10, note: "BF = left subtree height minus right subtree height." },
                    ],
                    credit:
                      'Snippet adapted from <a href="https://github.com/mahendramahara/DSA-in-C-Programing" target="_blank" rel="noreferrer">DSA-in-C-Programing</a> (MIT Licence).',
                  },
                  points: [
                    "Leaf = 0 or leaf = 1 height counting gives the <b>same BF</b>",
                  ],
                },
              },
            ],
          },
          {
            id: "avl-bal",
            label: "Maintaining balance",
            panel: {
              note: "Only nodes on the path to the root can change, so the repair walks that path upward.",
              points: [
                "Inserting can increase a tree's height by <b>at most 1</b>",
                "Removing can decrease it by <b>at most 1</b>",
                "Only nodes on the path from the insertion point to the root can change height",
                "After insertion, go back up to the root node by node, updating heights",
                "A new BF of 2 or −2 → adjust by a <b>rotation</b> around that node",
              ],
            },
            children: [
              {
                id: "avl-bal-insert",
                label: "insert: +1 height max",
                panel: {
                  points: [
                    "One new leaf extends a path by one level at most",
                    "The insert may push a node's BF to 2 or −2",
                  ],
                },
              },
              {
                id: "avl-bal-remove",
                label: "remove: −1 height max",
                panel: {
                  points: [
                    "A deletion shortens a path by one level at most",
                    "Deletions can also break the BF condition",
                  ],
                },
              },
              {
                id: "avl-bal-walkup",
                label: "walk up to the root",
                panel: {
                  points: [
                    "Update heights node by node on the way up",
                    "Check the BF of every ancestor you pass",
                  ],
                  mistakes: [
                    "Stopping the BF recheck too early: heights above may still be stale",
                  ],
                },
              },
              {
                id: "avl-bal-trigger",
                label: "BF ±2 → rotate",
                panel: {
                  points: [
                    "BF = +2: left-heavy",
                    "BF = −2: right-heavy",
                    "One suitable rotation restores every BF to −1, 0 or +1",
                  ],
                },
              },
            ],
          },
          {
            id: "avl-ops",
            label: "AVL operations",
            panel: {
              note: "The same three operations as any BST, each followed by a balance check on the way back up.",
              points: ["<b>Search</b>", "<b>Insertion</b>", "<b>Deletion</b>"],
            },
            children: [
              {
                id: "avl-ops-search",
                label: "search in 9 steps",
                panel: {
                  note: "Search never changes the tree, so no balance check is needed afterwards.",
                  points: [
                    "1 · read the search element",
                    "2 · compare it with the root value",
                    "3 · match → <b>Given node found!!!</b> terminate",
                    "4 · no match: check smaller or larger",
                    "5 · smaller → continue in the <b>left</b> subtree",
                    "6 · larger → continue in the <b>right</b> subtree",
                    "7 · repeat until the element is found or a leaf is completed",
                    "8 · node with the search value reached → <b>Element is found</b>, terminate",
                    "9 · leaf reached without a match → <b>Element not found</b>, terminate",
                  ],
                },
              },
              {
                id: "avl-ops-insert",
                label: "insertion as a leaf",
                panel: {
                  note: "Insertion runs in O(log n), and the new node always lands as a leaf.",
                  points: [
                    "Performed with <b>O(log n)</b> time complexity",
                    "The new node is always inserted as a <b>leaf node</b>",
                    "Step 1: insert using <b>BST insertion logic</b>",
                    "Step 2: check the Balance Factor of every node",
                    "Step 3: every BF is 0, 1 or −1 → go to the next operation",
                    "Step 4: any other BF → imbalanced → perform the <b>suitable rotation</b>, then continue",
                  ],
                  viz: {
                    kind: "avlInsert",
                    caption: "AVL rebalance playground: insert keys and watch the rotations fire",
                  },
                  mistakes: [
                    "Inserting an AVL node anywhere other than as a leaf",
                  ],
                },
              },
              {
                id: "avl-ops-delete",
                label: "deletion + recheck",
                panel: {
                  points: [
                    "Deletion follows the <b>BST deletion</b> logic",
                    "After <b>every</b> deletion, check the Balance Factor condition",
                    "Balanced → continue to the next operation",
                    "Imbalanced → perform the suitable rotation",
                  ],
                  mistakes: [
                    "Skipping the BF recheck after a deletion: removals can unbalance the tree too",
                  ],
                },
              },
            ],
          },
          {
            id: "avl-rot",
            label: "The four rotations",
            panel: {
              note: "Rotation moves nodes left or right to rebalance; the four rotations split into single and double types.",
              points: [
                "Four rotations classified into <b>two types</b>: single and double",
                "Single Left (LL) · Single Right (RR) · Left Right (LR) · Right Left (RL)",
              ],
              viz: {
                kind: "avlRotations",
                caption: "Rotation case player: LL, RR, LR and RL step by step",
              },
            },
            children: [
              {
                id: "avl-rot-def",
                label: "what rotation means",
                panel: {
                  note: "Lecture wording: rotation is the process of moving the nodes to either left or right to make tree balanced.",
                  points: [
                    "Only three nodes change position in a single rotation",
                    "The BST ordering survives every rotation",
                  ],
                },
              },
              {
                id: "avl-rot-single",
                label: "single rotations",
                panel: {
                  points: [
                    "<b>Single Left Rotation</b> (LL Rotation): every node moves one position to the left from the current position",
                    "<b>Single Right Rotation</b> (RR Rotation): every node moves one position to the right",
                    "One rotation repairs a straight three-node line",
                  ],
                },
              },
              {
                id: "avl-rot-double",
                label: "double rotations",
                panel: {
                  points: [
                    "<b>Left Right (LR)</b>: a single left followed by a single right",
                    "<b>Right Left (RL)</b>: a single right then a single left",
                    "Two rotations repair a zig-zag path",
                  ],
                },
              },
              {
                id: "avl-rot-names",
                label: "naming the cases",
                panel: {
                  note: "The standard convention names the case after the insertion path, then applies the opposite-direction single rotation.",
                  points: [
                    "LL case: inserted into the left child of the left subtree → single <b>right</b> rotation",
                    "RR case: inserted right of right → single <b>left</b> rotation",
                    "LR case: <b>left</b> rotation on the child, then <b>right</b> on the node",
                    "RL case: <b>right</b> rotation on the child, then <b>left</b> on the node",
                  ],
                  mistakes: [
                    "Reading the slide names LL/RR Rotation as case names: they describe node movement, so learn the case → cure mapping instead",
                  ],
                },
              },
              {
                id: "avl-rot-cases",
                label: "case → cure map",
                panel: {
                  complexity: {
                    head: ["Case", "Insertion path", "Cure"],
                    rows: [
                      ["<b>LL</b>", "left subtree of the left child", "single RIGHT rotation"],
                      ["<b>RR</b>", "right subtree of the right child", "single LEFT rotation"],
                      ["<b>LR</b>", "right subtree of the left child", "LEFT on child, then RIGHT on node"],
                      ["<b>RL</b>", "left subtree of the right child", "RIGHT on child, then LEFT on node"],
                    ],
                    caption: "Case → cure",
                  },
                  viz: {
                    kind: "avlCases",
                    caption: "The four cases as before → after cards, each loadable into the rotation player",
                  },
                  examples: [
                    "Insert 1, 2, 3 into an empty AVL: BF(1) = −2, RR case → one single left rotation → <b>2(1, 3)</b>",
                  ],
                },
              },
              {
                id: "avl-rot-code",
                label: "rebalance code (C)",
                panel: {
                  note: "After every insert, refresh the height, read the BF and dispatch to the matching rotation case.",
                  code: {
                    title: "Insert rebalance, four cases",
                    file: "avl.c",
                    lines: [
                      "node *rebalance(node *n, int key) {",
                      "  n->height = 1 + max(height(n->left), height(n->right));",
                      "  int bf = getBF(n);",
                      "  if (bf > 1 && key < n->left->key)      /* LL */",
                      "    return rightRotate(n);",
                      "  if (bf < -1 && key > n->right->key)    /* RR */",
                      "    return leftRotate(n);",
                      "  if (bf > 1 && key > n->left->key) {    /* LR */",
                      "    n->left = leftRotate(n->left);",
                      "    return rightRotate(n);",
                      "  }",
                      "  if (bf < -1 && key < n->right->key) {  /* RL */",
                      "    n->right = rightRotate(n->right);",
                      "    return leftRotate(n);",
                      "  }",
                      "  return n;                             /* balanced */",
                      "}",
                    ],
                    steps: [
                      { line: 2, note: "Refresh this node's height from its two children." },
                      { line: 3, note: "BF = hL − hR; a value of ±2 means this node is unbalanced." },
                      { line: 4, note: "BF = +2 and the key sits left of left: LL case." },
                      { line: 5, note: "Cure: a single right rotation at this node." },
                      { line: 7, note: "RR case: key right of right, BF = −2 → single left rotation." },
                      { line: 9, note: "LR case part 1: a left rotation on the child straightens the zig-zag." },
                      { line: 10, note: "Part 2: a right rotation on the node finishes the fix." },
                      { line: 13, note: "RL case part 1: a right rotation on the child." },
                      { line: 14, note: "Part 2: a left rotation on the node." },
                      { line: 16, note: "No case matched: the subtree is already balanced." },
                    ],
                    credit:
                      'Snippet adapted from <a href="https://github.com/mahendramahara/DSA-in-C-Programing" target="_blank" rel="noreferrer">DSA-in-C-Programing</a> (MIT Licence).',
                  },
                },
              },
            ],
          },
          {
            id: "avl-ex",
            label: "Worked examples",
            panel: {
              note: "The lecture builds an AVL tree from the numbers 1 to 8, then checks a 13-value insertion sequence.",
              points: [
                "Worked example: insert the numbers <b>1 to 8</b> one by one",
                "Exercise: check the balance of a 13-key insertion sequence",
              ],
            },
            children: [
              {
                id: "avl-ex-1to8",
                label: "insert 1 to 8",
                panel: {
                  note: "Construct an AVL tree by inserting numbers from 1 to 8: the lecture walks the whole sequence slide by slide.",
                  points: [
                    "Sorted input 1, 2, 3, … is the degenerate case for plain BSTs",
                    "Each imbalance is fixed the moment it appears",
                  ],
                  examples: [
                    "Insert 1, 2, 3: BF(1) = −2 → single left rotation → <b>2(1, 3)</b>",
                    "Insert 4: lands right of 3, every BF stays fine",
                    "Insert 5: BF(3) = −2 → rotation → 2(1, 4(3, 5))",
                    "Insert 6: BF(2) = −2 → left rotation at the root → <b>4 becomes the new root</b>",
                    "Inserts 7 and 8: one more single left rotation each",
                    "Final tree: 4(2(1, 3), 6(5, 8(7, ·)))",
                  ],
                },
                children: [
                  {
                    id: "avl-ex-123",
                    label: "the first rotation",
                    panel: {
                      points: [
                        "After 3: root 1 has an empty left subtree and the right chain 2 → 3",
                        "BF(1) = −2, inserted right of right: RR case",
                        "A single left rotation lifts 2 to the root",
                        "Result: <b>2 with children 1 and 3</b>",
                      ],
                    },
                  },
                  {
                    id: "avl-ex-why",
                    label: "why rotations win",
                    panel: {
                      points: [
                        "The same eight sorted keys degenerate a plain BST into a chain of height 7",
                        "The AVL tree ends at height 3, the minimum possible for 8 nodes",
                      ],
                    },
                  },
                ],
              },
              {
                id: "avl-ex-check",
                label: "balance check drill",
                panel: {
                  note: "Insert the sequence, then verify the balance factor of every single node.",
                  examples: [
                    "Sequence: 14, 17, 11, 7, 53, 4, 13, 12, 8, 60, 19, 16, 20",
                    "Lecture answer: <b>This is a balance tree</b>",
                  ],
                },
              },
            ],
          },
          {
            id: "avl-vs",
            label: "AVL vs plain BST",
            panel: {
              note: "One extra rule separates them: AVL enforces the balance factor at every node.",
              complexity: {
                head: ["Aspect", "Plain BST", "AVL"],
                rows: [
                  ["BST property", "yes", "yes"],
                  ["BF within 1", "not enforced", "enforced by rotations"],
                  ["Search worst case", "O(n)", "O(log n)"],
                  ["Insert extra work", "none", "height updates + rotation"],
                ],
                caption: "AVL vs BST",
              },
              viz: {
                kind: "avlCompare",
                caption: "Spot the difference: a valid AVL tree beside a broken one, BF badges everywhere",
              },
            },
            children: [
              {
                id: "avl-vs-rule",
                label: "one rule apart",
                panel: {
                  points: [
                    "AVL adds the balance factor rule on top of the BST rule",
                    "Every AVL tree is a BST; most BSTs are not AVL trees",
                  ],
                },
              },
              {
                id: "avl-vs-shapes",
                label: "worst-case shapes",
                panel: {
                  points: [
                    "Sorted inserts degenerate a plain BST into a chain",
                    "The AVL tree rotates and stays logarithmic",
                  ],
                },
              },
            ],
          },
          {
            id: "rb",
            label: "Red-black trees",
            panel: {
              note: "A red-black tree is another variant of Binary Search Tree in which every node is coloured either red or black.",
              points: [
                "Every node is coloured either <b>RED</b> or <b>BLACK</b>",
                "AVL restricts the height difference to at most one",
                "Red-black balances with a different set of rules about node colours",
              ],
            },
            children: [
              {
                id: "rb-props",
                label: "six colour rules",
                panel: {
                  points: [
                    "#1 must be a <b>Binary Search Tree</b>",
                    "#2 the <b>root</b> node must be coloured <b>BLACK</b>",
                    "#3 children of a <b>RED</b> node must be BLACK (no two consecutive red nodes)",
                    "#4 all paths of the tree must hold the <b>same number of BLACK</b> nodes",
                    "#5 every <b>new node</b> must be inserted with <b>RED</b> colour",
                    "#6 every leaf, the NULL node, must be coloured <b>BLACK</b>",
                  ],
                  mistakes: [
                    "Two consecutive red nodes: rule 3 broken",
                    "Leaving the root red: rule 2 broken",
                  ],
                },
              },
              {
                id: "rb-insert",
                label: "insertion repairs",
                panel: {
                  note: "Insert like a BST, then recheck all properties; fix violations with recolouring or rotation plus recolouring.",
                  points: [
                    "Every new node is inserted <b>RED</b>",
                    "Insertion is similar to BST insertion but adds the colour property",
                    "After every insertion, check all the properties",
                    "Not satisfied → <b>RECOLOR</b>, or <b>ROTATION followed by RECOLOR</b>",
                  ],
                },
              },
              {
                id: "rb-steps",
                label: "insertion steps",
                panel: {
                  points: [
                    "1 · check whether the tree is <b>Empty</b>",
                    "2 · empty → insert newNode as <b>Root</b> with colour <b>Black</b>, exit",
                    "3 · not empty → insert newNode as a <b>leaf</b> with <b>Red</b> colour",
                    "4 · the parent is <b>Black</b> → exit",
                    "5 · the parent is <b>Red</b> → check the colour of the parent's <b>sibling</b>",
                    "6 · sibling Black or NULL → make a suitable <b>Rotation and Recolor</b>",
                    "7 · sibling Red → <b>Recolor and Recheck</b>; repeat until it becomes a red-black tree",
                  ],
                },
              },
              {
                id: "rb-vs-avl",
                label: "AVL vs red-black",
                panel: {
                  complexity: {
                    head: ["Aspect", "AVL", "Red-black"],
                    rows: [
                      ["Balance rule", "BF ∈ {−1, 0, +1}", "six colour rules"],
                      ["Balance strictness", "stricter, flatter trees", "looser"],
                      ["Rotations on insert", "more", "fewer"],
                      ["Typical use", "search-heavy data", "used in libraries"],
                    ],
                    caption: "Two balancing philosophies",
                  },
                },
              },
            ],
          },
        ],
      },
    },
    {
      type: "quiz",
      title: "Chapter 10 quiz: AVL & red-black trees",
      count: 6,
      quizSlug: "10-avl-and-red-black-trees",
    },
  ],
};

export default chapter;
