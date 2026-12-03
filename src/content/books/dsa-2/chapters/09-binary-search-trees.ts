import type { ChapterData } from "@/content/types";

/**
 * DSA 2.0 · Chapter 9: Binary search trees (Lecture 7 · Lab 7).
 *
 * Mind map chapter: root > topic > subtopic > point. Only `note` fields
 * are prose (short, italic); everything else is short points, tables and
 * code. Sources: Lecture 7 slides (Trees part 2), the Lab 7 sheet, and a
 * C search snippet adapted from DSA-in-C-Programing (MIT) where credited.
 */
const chapter: ChapterData = {
  meta: {
    slug: "09-binary-search-trees",
    number: 9,
    title: "Binary search trees",
    subtitle: "Mind map · Lecture 7 · Lab 7",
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
      alt: "Binary search trees mind map: the search order property, why BSTs are used, TreeSearch with the find 4 example, insertion with the insert 63 walk, deletion in three cases with in-order predecessor and successor, Lab 7 functions, and the balanced versus degenerate cost table",
      hint: "Tap a node to open its details",
      root: {
        id: "bsts",
        label: "Binary search trees",
        panel: {
          note: "A BST keeps every left key smaller and every right key greater, so in-order reads sorted.",
          points: [
            "A binary tree plus the <b>search order property</b>",
            "Left subtree keys are <b>less</b> than the node's key",
            "Right subtree keys are <b>greater</b> than the node's key",
            "Both subtrees must also be BSTs",
            "<b>Duplicates are not allowed</b>",
          ],
          complexity: {
            head: ["Operation", "Average (balanced)", "Worst (degenerate)"],
            rows: [
              ["Search", "O(log n)", "O(n)"],
              ["Insert", "O(log n)", "O(n)"],
              ["Delete", "O(log n)", "O(n)"],
              ["Inorder traversal", "O(n)", "O(n)"],
            ],
            caption: "BST costs",
          },
          quiz: [
            {
              q: "The in-order traversal of a BST produces:",
              options: ["A random order", "A sorted list", "A reverse sorted list", "Prefix notation"],
              answer: 1,
              why: "Left subtree (smaller keys), node, right subtree (greater keys): the output always ascends.",
            },
            {
              q: "Are duplicate keys allowed in a BST?",
              options: [
                "Yes, one copy per subtree",
                "Yes, if the tree is balanced",
                "No, never",
                "Only at the root",
              ],
              answer: 2,
              why: "The search order property needs strictly smaller left keys and strictly greater right keys.",
            },
          ],
        },
        children: [
          {
            id: "bst-prop",
            label: "Search order property",
            panel: {
              note: "One rule turns a binary tree into a search structure: smaller keys left, greater keys right.",
              points: [
                "Left subtree: only nodes with keys <b>less than</b> the node's key",
                "Right subtree: only nodes with keys <b>greater than</b> the node's key",
                "Both subtrees must <b>also be BSTs</b>",
                "The rule holds at <b>every</b> node, not just the root",
              ],
            },
            children: [
              { id: "bst-prop-left", label: "left subtree: smaller keys" },
              { id: "bst-prop-right", label: "right subtree: greater keys" },
              { id: "bst-prop-recursive", label: "subtrees are BSTs too" },
              {
                id: "bst-prop-dups",
                label: "no duplicates",
                panel: {
                  note: "The search order property needs strict inequality, so equal keys cannot be stored.",
                  points: [
                    "The definition <b>excludes duplicate keys</b>",
                    "Inserting an existing key changes nothing",
                  ],
                  mistakes: [
                    "Forgetting duplicates are rejected: a BST never stores the same key twice",
                  ],
                },
              },
              {
                id: "bst-prop-why",
                label: "why use BSTs",
                panel: {
                  note: "The lecture's trade: fast sorted output and fast search, but insert and delete are slower.",
                  points: [
                    "Traverse <b>in-order</b>: get a <b>sorted list</b>",
                    "<b>Searching becomes faster</b>",
                    "But insert and delete are <b>slow</b>",
                  ],
                  examples: ["In-order of 6(2(1,4),9(8,NULL)): 1 2 4 6 8 9"],
                },
              },
            ],
          },
          {
            id: "bst-search",
            label: "Search: TreeSearch",
            panel: {
              note: "To find key k, trace a downward path from the root, comparing k at each node.",
              points: [
                "The next node depends on comparing <b>k</b> with the current node's key",
                "Smaller: go <b>left</b> · greater: go <b>right</b> · equal: found",
                "Reaching a leaf, <b>NULL</b>: the key is not found, return null",
              ],
              code: {
                title: "TreeSearch algorithm",
                file: "treesearch.txt",
                lines: [
                  "Algorithm TreeSearch(k, v)",
                  "  if (v == NULL) return v",
                  "  if k < key(v)",
                  "    return TreeSearch(k, T.left(v))",
                  "  else if k = key(v)",
                  "    return v",
                  "  else { k > key(v) }",
                  "    return TreeSearch(k, T.right(v))",
                ],
                steps: [
                  { line: 2, note: "The path fell off the tree: v is NULL, so k is not present." },
                  { line: 3, note: "k is smaller than the current key: the answer can only be on the left." },
                  { line: 4, note: "Recurse on the left subtree." },
                  { line: 6, note: "The keys match: return the node v that holds k." },
                  { line: 8, note: "k is greater: recurse on the right subtree." },
                ],
              },
              mistakes: [
                "Searching right when the key is smaller than the current node's key: smaller always means left",
              ],
            },
            children: [
              { id: "bst-search-path", label: "downward path from root" },
              { id: "bst-search-null", label: "NULL means not found" },
              {
                id: "bst-search-find4",
                label: "find(4) worked example",
                panel: {
                  note: "On the lecture tree 6(2(1,4),9(8,NULL)), TreeSearch(4, root) finds 4 in three comparisons.",
                  examples: [
                    "4 &lt; 6: go left to 2",
                    "4 &gt; 2: go right to 4",
                    "4 = 4: found, return the node",
                  ],
                },
                children: [
                  { id: "bst-f4-6", label: "smaller than 6: left" },
                  { id: "bst-f4-2", label: "greater than 2: right" },
                  { id: "bst-f4-4", label: "equals 4: found" },
                ],
              },
              {
                id: "bst-search-try",
                label: "try it live",
                panel: {
                  note: "Build a BST from your own keys, then watch the search path and its comparison count.",
                  viz: {
                    kind: "bst",
                    caption: "BST builder: insert, search and delete with animated walks",
                  },
                  calc: {
                    kind: "bstSearch",
                    hint: "Try keys 50 25 76 65 59 with target 63: the lecture's insert walk as a search.",
                  },
                },
              },
            ],
          },
          {
            id: "bst-insert",
            label: "BST insertion",
            panel: {
              note: "Insertion is a search that fails: the new key grows at the leaf the search reached.",
              points: [
                "To insert <b>(k, o)</b>, first search for key <b>k</b> using <b>TreeSearch</b>",
                "Assume <b>k is not</b> already in the tree",
                "Let <b>w</b> be the leaf reached by the search",
                "Insert k at node w and <b>expand w into an internal node</b>",
              ],
              code: {
                title: "InsertNode (lecture code)",
                file: "bst.cpp",
                lines: [
                  "void InsertNode(node* &root, node *newnode)",
                  "{",
                  "  if (root==NULL)",
                  "        root=newnode;",
                  "  else",
                  "        if (root->data>newnode->data)",
                  "                InsertNode(root->l,newnode);",
                  "        else",
                  "                if (root->data<newnode->data)",
                  "                        InsertNode(root->r,newnode);",
                  "}",
                ],
                steps: [
                  { line: 3, note: "Empty spot reached: the failed search ends here." },
                  { line: 4, note: "Plant the new node at this empty position." },
                  { line: 6, note: "New key is smaller: descend to the left subtree." },
                  { line: 7, note: "Recurse left (the slide writes root->l)." },
                  { line: 9, note: "New key is greater: descend to the right subtree." },
                  { line: 10, note: "Recurse right (root->r); an equal key is dropped, so no duplicates." },
                ],
              },
              examples: [
                "insert 5 into 6(2(1,4),9(8,NULL)): 5 &lt; 6, 5 &gt; 2, 5 &gt; 4, so 5 lands at w under 4 and expands it into an internal node",
              ],
            },
            children: [
              { id: "bst-insert-w", label: "w: leaf reached by search" },
              { id: "bst-insert-expand", label: "expand w into internal" },
              {
                id: "bst-insert-63",
                label: "insert 63 walk",
                panel: {
                  note: "The chapter 7 preview tree: 63 walks four comparisons and lands as 59's right child.",
                  points: [
                    "Tree: 50(25(12(6,17),37(32,41)),76(65(59,72),89(83,95)))",
                    "63 becomes the <b>right child of 59</b>",
                  ],
                },
                children: [
                  { id: "bst-i63-50", label: "bigger than 50: right" },
                  { id: "bst-i63-76", label: "smaller than 76: left" },
                  { id: "bst-i63-65", label: "smaller than 65: left" },
                  { id: "bst-i63-59", label: "bigger than 59: right child" },
                ],
              },
            ],
          },
          {
            id: "bst-delete",
            label: "Deletion: 3 cases",
            panel: {
              note: "How hard a delete is depends on how many children the node has.",
              points: [
                "<b>Case 1</b>: deletion of a node with no child",
                "<b>Case 2</b>: deletion of a node with one child",
                "<b>Case 3</b>: deletion of a node with two children",
              ],
              viz: {
                kind: "bstDelete",
                caption: "Deletion playground: sample tree 50 30 70 20 40 60 80 35 65, try all three cases",
              },
            },
            children: [
              {
                id: "bst-del-1",
                label: "Case 1: no child",
                panel: {
                  points: [
                    "Set the left of <b>y</b> (the parent) to <b>NULL</b>",
                    "Dispose of the node pointed to by <b>x</b>",
                  ],
                },
              },
              {
                id: "bst-del-2",
                label: "Case 2: one child",
                panel: {
                  note: "The parent y adopts the node's only child, then the node x is disposed of.",
                  points: [
                    "Make <b>y->left = x->right</b>: the parent bypasses x",
                    "Dispose of the node pointed to by <b>x</b>",
                  ],
                },
              },
              {
                id: "bst-del-3",
                label: "Case 3: two children",
                panel: {
                  note: "A two-child node cannot simply be removed: replace its key, then delete the replacement.",
                  points: [
                    "Replace with the <b>rightmost child of the left subtree</b>",
                    "Or with the <b>leftmost child of the right subtree</b>",
                  ],
                  complexity: {
                    head: ["Replacement", "Definition", "Where to walk"],
                    rows: [
                      ["<b>In-order predecessor</b>", "Largest element of the left sub tree", "left once, then all the way right"],
                      ["<b>In-order successor</b>", "Smallest element of the right sub tree", "right once, then all the way left"],
                    ],
                    caption: "Two ways",
                  },
                  mistakes: [
                    "Deleting a two-child node by just removing it loses both subtrees",
                    "Confusing the pair: predecessor = left subtree's largest, successor = right subtree's smallest",
                  ],
                },
                children: [
                  {
                    id: "bst-del-pred",
                    label: "in-order predecessor",
                    panel: {
                      points: [
                        "<b>Largest element</b> of the left sub tree",
                        "The <b>rightmost</b> child of the left subtree",
                      ],
                    },
                  },
                  {
                    id: "bst-del-succ",
                    label: "in-order successor",
                    panel: {
                      points: [
                        "<b>Smallest element</b> of the right sub tree",
                        "The <b>leftmost</b> child of the right subtree",
                      ],
                    },
                  },
                ],
              },
              {
                id: "bst-del-formal",
                label: "formal treatment",
                panel: {
                  note: "For a node v with two internal children, the lecture removes the in-order follower instead.",
                  points: [
                    "Find the internal node <b>w</b> that follows <b>v</b> in an inorder traversal",
                    "Copy <b>key(w)</b> into node <b>v</b>",
                    "Remove node <b>w</b> and its left child <b>z</b>, which must be a leaf",
                  ],
                  examples: [
                    "remove 3 on v = 3 with children 2 and 8(6(5,NULL),9)",
                    "The inorder follower of 3 is <b>5</b>: 3's key is replaced by 5",
                  ],
                },
              },
            ],
          },
          {
            id: "bst-lab",
            label: "Lab 7: build a BST",
            panel: {
              note: "Lab 7 asks for one Tree type and five functions, including delete and search.",
              points: [
                "Type: an <b>info element</b>, a <b>left reference</b>, a <b>right reference</b>",
                "<code>void inorder(struct tree *)</code>",
                "<code>void postorder(struct tree *)</code>",
                "<code>void preorder(struct tree *)</code>",
                "<code>struct tree *delete(struct tree *, int)</code>",
                "<code>struct tree *search(struct tree *)</code>",
              ],
              code: {
                title: "Search (Lab 7 shape)",
                file: "bst.c",
                lines: [
                  "struct tree {",
                  "  int info;",
                  "  struct tree *left;",
                  "  struct tree *right;",
                  "};",
                  "",
                  "struct tree *search(struct tree *root, int key) {",
                  "  if (root == NULL || root->info == key)",
                  "    return root;",
                  "  if (key > root->info)",
                  "    return search(root->right, key);",
                  "  return search(root->left, key);",
                  "}",
                ],
                steps: [
                  { line: 8, note: "NULL root means the key is absent; a match returns the node." },
                  { line: 10, note: "Greater keys live only in the right subtree." },
                  { line: 11, note: "Recurse right, one level down." },
                  { line: 12, note: "Otherwise recurse left: smaller keys live left." },
                ],
                credit:
                  'Snippet adapted from <a href="https://github.com/mahendramahara/DSA-in-C-Programing" target="_blank" rel="noreferrer">DSA-in-C-Programing</a> (MIT Licence).',
              },
              mistakes: [
                "The lab sheet lists search(struct tree *) with one parameter; a working search also takes the key, like delete(struct tree *, int)",
              ],
            },
            children: [
              { id: "bst-lab-type", label: "info, left, right" },
              { id: "bst-lab-trav", label: "three traversal functions" },
              { id: "bst-lab-del", label: "delete + search" },
            ],
          },
          {
            id: "bst-cost",
            label: "Cost & shape",
            panel: {
              note: "Same keys, different shape: a balanced BST costs log n, a degenerate one costs n.",
              points: [
                "Average, balanced: search, insert and delete are <b>O(log n)</b>",
                "Worst, degenerate: all three collapse to <b>O(n)</b>",
                "Inorder traversal is <b>O(n)</b> in every shape",
              ],
              complexity: {
                head: ["Insertion order", "Resulting shape", "Search cost"],
                rows: [
                  ["Random", "roughly balanced", "O(log n)"],
                  ["Sorted", "degenerate chain, a linked list", "O(n)"],
                ],
                caption: "Order matters",
              },
            },
            children: [
              { id: "bst-cost-avg", label: "balanced: O(log n)" },
              { id: "bst-cost-worst", label: "degenerate: O(n)" },
              { id: "bst-cost-inorder", label: "inorder: O(n)" },
              {
                id: "bst-cost-order",
                label: "random vs sorted insertion",
                panel: {
                  note: "Insertion order decides the shape: random stays balanced, sorted degenerates.",
                  points: [
                    "Random order produces <b>roughly balanced</b> trees",
                    "Sorted order degenerates the tree into a <b>linked list</b>",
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
      title: "Chapter 9 quiz: Binary search trees",
      count: 6,
      quizSlug: "09-binary-search-trees",
    },
  ],
};

export default chapter;
