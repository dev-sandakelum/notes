import type { ChapterData } from "@/content/types";

/**
 * DSA 2.0 · Chapter 14: Graphs (Lecture 12).
 *
 * Mind map chapter: root > topic > subtopic > point. Only `note` fields
 * are prose (short, italic); everything else is short points, tables and
 * code. Sources: Lecture 12 slides (Graph 2026); the DFS snippet is
 * adapted from DSA-in-C-Programing (MIT) where credited. This is new
 * coverage: the old ICT2113 note has no graphs chapter.
 */
const chapter: ChapterData = {
  meta: {
    slug: "14-graphs",
    number: 14,
    title: "Graphs",
    subtitle: "Mind map · Lecture 12",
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
      alt: "Graphs mind map: what a graph is with the Facebook example, terminology, paths and cycles, graph types from isolated to complete, the three representations, DFS and BFS traversal with the lecture steps, spanning trees with the n^(n−2) count, and the lecture scope notes",
      hint: "Tap a node to open its details",
      root: {
        id: "graphs",
        label: "Graphs",
        panel: {
          note: "A graph is a collection of nodes that have data and are connected to other nodes.",
          points: [
            "Learning goal: what a graph is and <b>how it is used</b>",
            "Learning goal: implement the graph <b>ADT with multiple internal representations</b>",
            "Learning goal: use graphs to solve a <b>wide variety of problems</b>",
            "New coverage: the old ICT2113 note had no graphs chapter",
          ],
          complexity: {
            head: ["Formula", "Value"],
            rows: [
              ["Complete graph edges", "n(n−1)/2"],
              ["Edges per node (complete)", "n − 1"],
              ["Max spanning trees", "n^(n−2)"],
              ["Degree (directed)", "in-degree + out-degree"],
            ],
            caption: "Key graph numbers",
          },
          quiz: [
            {
              q: "How are trees and graphs related?",
              options: [
                "A graph is a special kind of tree",
                "A tree is a special kind of graph",
                "They are unrelated structures",
                "Every graph is a tree",
              ],
              answer: 1,
              why: "Graphs are the more general structure; a tree is a graph with extra restrictions.",
            },
            {
              q: "Which pair defines a graph G?",
              options: [
                "Root and leaves",
                "Key and value",
                "V and E: vertices and edges",
                "Front and rear",
              ],
              answer: 2,
              why: "G = (V, E): a collection of vertices V and a collection of edges E as ordered pairs (u,v).",
            },
          ],
        },
        children: [
          {
            id: "g-def",
            label: "What is a graph?",
            panel: {
              note: "Graphs are a more general structure than trees; a tree is a special kind of graph.",
              points: [
                "A <b>collection of nodes</b> that have data and are connected to other nodes",
                "More general than <b>trees</b>",
                "Formally: <b>G = (V, E)</b>",
              ],
            },
            children: [
              { id: "g-def-simple", label: "nodes with connections" },
              { id: "g-def-tree", label: "tree: special graph" },
              {
                id: "g-def-formal",
                label: "G = (V, E)",
                panel: {
                  note: "A graph is a data structure (V, E): a collection of vertices and a collection of edges.",
                  points: [
                    "A vertex is also called a <b>node</b>",
                    "An edge is also called an <b>arc</b>",
                    "Edges are <b>ordered pairs</b> of vertices (u, v)",
                  ],
                },
                children: [
                  { id: "g-def-vertices", label: "V: vertices (nodes)" },
                  { id: "g-def-edges", label: "E: edges (arcs)" },
                ],
              },
              {
                id: "g-def-example",
                label: "worked example",
                panel: {
                  note: "The lecture's running example: four vertices and four edges, reused in the DFS code.",
                  examples: [
                    "V = {0, 1, 2, 3}",
                    "E = {(0,1), (0,2), (0,3), (1,2)}",
                    "G = {V, E}",
                  ],
                },
              },
              {
                id: "g-def-uses",
                label: "graphs model our world",
                panel: {
                  note: "Roads, flights, the Internet and class sequences are all graphs in disguise.",
                  points: [
                    "<b>Roads</b> between our world's cities",
                    "<b>Airline flights</b> from city to city",
                    "How the <b>Internet is connected</b>",
                    "The sequence of classes to complete an <b>ICT degree</b>",
                  ],
                },
                children: [
                  { id: "g-def-roads", label: "roads & airline flights" },
                  { id: "g-def-net", label: "Internet & degree plan" },
                ],
              },
              {
                id: "g-def-facebook",
                label: "Facebook: nodes & edges",
                panel: {
                  note: "On Facebook everything is a node and every relationship is an edge.",
                  points: [
                    "On Facebook, <b>everything is a node</b>",
                    "User, Photo, Album, Event, Group, Page, Comment, Story, Video, Link, Note",
                    "Anything that has data is a <b>node</b>",
                    "Every relationship is an <b>edge</b> from one node to another",
                    "Post a photo, join a group, like a page: a <b>new edge</b> is created",
                  ],
                },
              },
              {
                id: "g-def-map",
                label: "real-world mapping",
                panel: {
                  note: "Swap the nouns and every network problem becomes a graph problem.",
                  complexity: {
                    head: ["Vertex is a", "Edge is a"],
                    rows: [
                      ["city", "road"],
                      ["computer", "cable"],
                      ["web page", "hyperlink"],
                      ["airport", "flight"],
                    ],
                    caption: "Lecture mapping",
                  },
                },
              },
            ],
          },
          {
            id: "g-term",
            label: "Terminology",
            panel: {
              note: "Eight small words make every graph question readable; learn them exactly.",
              complexity: {
                head: ["Term", "Meaning"],
                rows: [
                  ["Degree", "number of edges connected to a vertex"],
                  ["End vertices", "the two vertices joined by an edge"],
                  ["Adjacent", "endpoints of the same edge"],
                  ["Neighbors", "adjacent vertices"],
                  ["Incident on", "edge whose endpoint is the vertex"],
                ],
                caption: "Core terms",
              },
            },
            children: [
              {
                id: "g-term-degree",
                label: "degree of a vertex",
                panel: {
                  note: "Degree counts the edges connected to a vertex.",
                  points: [
                    "<b>Degree</b>: number of edges connected to a vertex",
                    "Lecture example: the purple vertex has degree <b>3</b>",
                    "The blue vertex has degree <b>1</b>",
                  ],
                },
                children: [{ id: "g-term-deg-ex", label: "purple: 3 · blue: 1" }],
              },
              {
                id: "g-term-endpoints",
                label: "end vertices (endpoints)",
                panel: {
                  points: [
                    "Two vertices joined by an edge are the <b>END VERTICES</b> or <b>ENDPOINTS</b>",
                  ],
                },
              },
              {
                id: "g-term-directed",
                label: "origin & destination",
                panel: {
                  points: [
                    "Directed edge: the <b>first endpoint</b> is the ORIGIN",
                    "The <b>other endpoint</b> is the DESTINATION",
                  ],
                },
              },
              {
                id: "g-term-adjacent",
                label: "adjacent & neighbors",
                panel: {
                  note: "Adjacent vertices are endpoints of the same edge; neighbors is the everyday word.",
                  points: [
                    "Two vertices are <b>ADJACENT</b> if they are endpoints of the same edge",
                    "Adjacent vertices are <b>NEIGHBORS</b>",
                    "Lecture example: A and B are adjacent; A and D are <b>not</b> adjacent",
                  ],
                },
              },
              {
                id: "g-term-incident",
                label: "incident on a vertex",
                panel: {
                  points: [
                    "An edge is <b>INCIDENT ON</b> a vertex if the vertex is an endpoint",
                  ],
                },
              },
              {
                id: "g-term-inout",
                label: "in-degree & out-degree",
                panel: {
                  note: "Directed graphs split the degree into edges entering and edges leaving.",
                  points: [
                    "<b>OUTGOING</b> edge: its origin is this vertex",
                    "<b>INCOMING</b> edge: its destination is this vertex",
                    "<b>IN-DEGREE</b>: number of edges entering the vertex",
                    "<b>OUT-DEGREE</b>: number of edges leaving the vertex",
                  ],
                },
                children: [
                  {
                    id: "g-term-inout-sum",
                    label: "degree = in + out",
                    panel: {
                      note: "Add the two directions to get the full degree of a directed vertex.",
                      examples: ["In-degree 3 + out-degree 2 = degree 5"],
                    },
                  },
                ],
              },
            ],
          },
          {
            id: "g-path",
            label: "Paths & cycles",
            panel: {
              note: "A path is a sequence of vertices with an edge from each vertex to its successor.",
              points: [
                "<b>Path</b>: sequence of vertices, each linked to the next by an edge",
                "<b>Simple path</b>: each vertex is distinct",
                "<b>Circuit</b>: the terminal vertex coincides with the initial vertex",
              ],
            },
            children: [
              {
                id: "g-path-simple",
                label: "simple path",
                panel: {
                  points: ["A path is <b>SIMPLE</b> if each vertex is distinct"],
                },
              },
              {
                id: "g-path-circuit",
                label: "circuit: closed path",
                panel: {
                  points: [
                    "A <b>CIRCUIT</b> is a path in which the terminal vertex coincides with the initial vertex",
                  ],
                },
              },
              {
                id: "g-path-cycle",
                label: "cycles",
                panel: {
                  note: "Cycles mean a traversal could reach the same node more than once, so visited checks matter.",
                  points: [
                    "A graph <b>can have cycles</b>",
                    "Traversing, you could get to the same node <b>more than once</b>",
                    "A graph without cycles is <b>ACYCLIC</b>",
                  ],
                  mistakes: [
                    "Forgetting visited checks in a cyclic graph: the traversal loops forever",
                  ],
                },
              },
              { id: "g-path-acyclic", label: "acyclic graph" },
            ],
          },
          {
            id: "g-type",
            label: "Types of graphs",
            panel: {
              note: "Vertices do not have to be connected: graphs range from isolated to complete.",
              points: [
                "Vertices do <b>not</b> have to be connected",
                "You might have <b>ISOLATED NODES</b> or even <b>SEPARATED SUBGRAPHS</b>",
              ],
            },
            children: [
              {
                id: "g-type-undir",
                label: "undirected graph",
                panel: {
                  points: [
                    "Edges have <b>no direction</b>",
                    "The adjacency matrix becomes <b>symmetric</b>",
                  ],
                },
              },
              {
                id: "g-type-dir",
                label: "directed graph",
                panel: {
                  points: [
                    "Edges are <b>ordered pairs</b> (u, v)",
                    "Each edge has an <b>origin</b> and a <b>destination</b>",
                    "In-degree and out-degree apply",
                  ],
                },
              },
              {
                id: "g-type-parallel",
                label: "parallel edges",
                panel: {
                  points: [
                    "Multiple edges can join the <b>same pair</b> of vertices",
                  ],
                },
              },
              {
                id: "g-type-iso",
                label: "isolated & subgraphs",
                panel: {
                  points: [
                    "A vertex with <b>no edges</b> is isolated",
                    "The graph can split into <b>separated subgraphs</b>",
                  ],
                },
              },
              {
                id: "g-type-conn",
                label: "connected graph",
                panel: {
                  points: [
                    "If all nodes have <b>at least one edge</b>, it is a CONNECTED graph",
                  ],
                },
              },
              {
                id: "g-type-complete",
                label: "complete graph",
                panel: {
                  note: "When all nodes are connected to all other nodes, each node needs #nodes − 1 edges.",
                  points: [
                    "All nodes connect to <b>all other nodes</b>",
                    "Each node has <b>#nodes − 1</b> edges",
                    "Total edges: <b>n(n−1)/2</b>",
                  ],
                  examples: [
                    "n = 4: each node has 4 − 1 = 3 edges",
                    "n = 4: 4×3/2 = 6 edges in total",
                  ],
                },
                children: [{ id: "g-type-comp-n", label: "n − 1 edges each" }],
              },
            ],
          },
          {
            id: "g-rep",
            label: "Representations",
            panel: {
              note: "Three internal representations for one ADT; the choice trades space against lookup speed.",
              complexity: {
                head: ["Representation", "Size", "Space"],
                rows: [
                  ["Adjacency matrix", "V×V", "O(V²)"],
                  ["Incidence matrix", "V×E", "O(V·E)"],
                  ["Adjacency list", "V lists", "O(V+E)"],
                ],
                caption: "Space (standard facts)",
              },
            },
            children: [
              {
                id: "g-rep-adjmat",
                label: "adjacency matrix",
                panel: {
                  note: "A V×V grid where 1 marks an edge from the row vertex to the column vertex.",
                  points: [
                    "Matrix of size <b>V×V</b>",
                    "<b>Rows and columns are vertices</b>",
                    "1 = edge from row vertex to column vertex",
                    "0 = no edge",
                  ],
                },
                children: [
                  { id: "g-rep-am-fill", label: "1 = edge, 0 = none" },
                  {
                    id: "g-rep-am-sym",
                    label: "symmetric if undirected",
                    panel: {
                      points: [
                        "Undirected graph: the matrix is <b>symmetric</b>",
                        "Directed graph: rows can differ from columns",
                      ],
                    },
                  },
                  {
                    id: "g-rep-am-ex",
                    label: "slide exercise",
                    panel: {
                      note: "The lecture asks you to write the adjacency matrix for a given graph, with answer slides.",
                      examples: [
                        "Exercise: write the adjacency matrix for the following graph",
                        "Answer slides follow in the deck",
                      ],
                    },
                  },
                ],
              },
              {
                id: "g-rep-incmat",
                label: "incidence matrix",
                panel: {
                  note: "Rows are vertices, columns are edges; the sign records the edge's direction.",
                  points: [
                    "Matrix of size <b>V×E</b>",
                    "4 vertices and 6 edges give a <b>4×6</b> matrix",
                    "<b>Rows</b> = vertices, <b>columns</b> = edges",
                  ],
                },
                children: [
                  { id: "g-rep-im-size", label: "V×E, like 4×6" },
                  {
                    id: "g-rep-im-fill",
                    label: "0, 1 or −1",
                    panel: {
                      points: [
                        "<b>0</b>: edge not connected to the vertex",
                        "<b>1</b>: edge connected as OUTGOING edge to the vertex",
                        "<b>−1</b>: edge connected as INCOMING edge",
                      ],
                    },
                  },
                ],
              },
              {
                id: "g-rep-adjlist",
                label: "adjacency list",
                panel: {
                  note: "Every vertex of the graph contains a list of its adjacent vertices.",
                  points: [
                    "Every vertex stores a <b>list of its adjacent vertices</b>",
                    "Implement with a <b>linked list</b>",
                    "Or implement with an <b>array</b>",
                    "Space: <b>O(V+E)</b>",
                  ],
                },
                children: [{ id: "g-rep-al-impl", label: "linked list or array" }],
              },
            ],
          },
          {
            id: "g-trav",
            label: "Graph traversal",
            panel: {
              note: "Traversal searches a vertex, fixes the visit order and never creates loops.",
              points: [
                "Technique used for <b>searching a vertex</b> in a graph",
                "Decides the <b>order of vertices</b> to visit in the search process",
                "Finds edges to use <b>without creating loops</b>",
                "Visits all vertices <b>without getting into a looping path</b>",
                "Two techniques: <b>DFS</b> and <b>BFS</b>",
              ],
              complexity: {
                head: ["Technique", "Structure", "Time", "Result"],
                rows: [
                  ["BFS", "queue", "O(V+E)", "spanning tree"],
                  ["DFS", "stack", "O(V+E)", "spanning tree"],
                ],
                caption: "Traversal costs (standard facts)",
              },
            },
            children: [
              {
                id: "g-dfs",
                label: "DFS (depth first)",
                panel: {
                  note: "Depth First Search dives along one path and backtracks, ending with a spanning tree.",
                  points: [
                    "DFS produces a <b>spanning tree</b> as final result",
                    "A spanning tree is a graph <b>without any loops</b>",
                    "Uses a <b>STACK</b> with maximum size = total vertices",
                  ],
                  viz: {
                    kind: "graphTraversal",
                    caption: "Play DFS on the sample graph: deep dives, then backtracking",
                  },
                },
                children: [
                  { id: "g-dfs-stack", label: "stack of V vertices" },
                  {
                    id: "g-dfs-steps",
                    label: "DFS in 7 steps",
                    panel: {
                      note: "Seven steps: push, go deeper, backtrack when stuck, then remove unused edges.",
                      examples: [
                        "1: define a Stack of size = total number of vertices",
                        "2: select any vertex as starting point; visit it and push it onto the Stack",
                        "3: visit any one adjacent unvisited vertex of the vertex on top of the stack, push it",
                        "4: repeat step 3 until there is no new vertex to visit from the top",
                        "5: no new vertex: use BACK TRACKING, pop one vertex from the stack",
                        "6: repeat steps 3, 4 and 5 until the stack becomes Empty",
                        "7: stack Empty: produce the final spanning tree by removing unused edges",
                      ],
                    },
                  },
                  {
                    id: "g-dfs-code",
                    label: "DFS in C",
                    panel: {
                      note: "The lecture's stack DFS on the example graph, stored as an adjacency matrix.",
                      code: {
                        title: "Iterative DFS (adjacency matrix)",
                        file: "graph.c",
                        lines: [
                          "int adj[4][4] = {",
                          "  {0, 1, 1, 1},",
                          "  {1, 0, 1, 0},",
                          "  {1, 1, 0, 0},",
                          "  {1, 0, 0, 0}};",
                          "int visited[4] = {0, 0, 0, 0};",
                          "",
                          "void dfs(int start) {",
                          "  int stack[4], top = -1, v, u;",
                          "  stack[++top] = start;",
                          "  visited[start] = 1;",
                          '  printf("%d ", start);',
                          "  while (top > -1) {",
                          "    v = stack[top];",
                          "    for (u = 0; u < 4 && (adj[v][u] == 0 || visited[u]); u++)",
                          "      ;",
                          "    if (u < 4) {",
                          "      visited[u] = 1;",
                          "      stack[++top] = u;",
                          '      printf("%d ", u);',
                          "    } else {",
                          "      top--;",
                          "    }",
                          "  }",
                          "}",
                        ],
                        steps: [
                          { line: 1, note: "The lecture graph V={0,1,2,3}, E={(0,1),(0,2),(0,3),(1,2)} as a V×V matrix." },
                          { line: 10, note: "Step 2: pick a start vertex, visit it, push it onto the stack." },
                          { line: 11, note: "Mark it visited so it can never be pushed twice." },
                          { line: 14, note: "Peek at the top vertex; do not pop it yet." },
                          { line: 15, note: "Steps 3 and 4: find one adjacent vertex that is not visited." },
                          { line: 19, note: "Visit it and push it: this is the deepest-first move." },
                          { line: 22, note: "Step 5: no new vertex here, so backtrack by popping." },
                        ],
                        credit:
                          'Snippet adapted from <a href="https://github.com/mahendramahara/DSA-in-C-Programing" target="_blank" rel="noreferrer">DSA-in-C-Programing</a> (MIT Licence).',
                      },
                      examples: [
                        "DFS from 0 on the example graph: 0 → 1 → 2, backtrack twice, then 3",
                        "Printed order: 0 1 2 3",
                      ],
                      mistakes: [
                        "Skipping the visited mark: a cyclic graph pushes the same vertex forever",
                        "Popping before checking for unvisited neighbors breaks the backtracking logic",
                      ],
                    },
                  },
                ],
              },
              {
                id: "g-bfs",
                label: "BFS (breadth first)",
                panel: {
                  note: "Breadth First Search sweeps level by level with a queue, ending with a spanning tree.",
                  points: [
                    "BFS produces a <b>spanning tree</b> as final result",
                    "Uses a <b>QUEUE</b> with maximum size = total vertices",
                    "Visits <b>ALL</b> adjacent vertices of the vertex at FRONT",
                  ],
                  viz: {
                    kind: "graphTraversal",
                    caption: "Play BFS on the sample graph: level by level from the start",
                  },
                },
                children: [
                  { id: "g-bfs-queue", label: "queue of V vertices" },
                  {
                    id: "g-bfs-steps",
                    label: "BFS in 6 steps",
                    panel: {
                      note: "Six steps: queue the start, visit all neighbors of the front, then dequeue.",
                      examples: [
                        "1: define a Queue of size = total number of vertices",
                        "2: select any vertex as starting point; visit it and insert it into the Queue",
                        "3: visit ALL adjacent unvisited vertices of the vertex at FRONT, insert them",
                        "4: no new vertex to visit from the front: delete that vertex from the Queue",
                        "5: repeat steps 3 and 4 until the queue becomes empty",
                        "6: queue empty: produce the final spanning tree by removing unused edges",
                      ],
                    },
                  },
                ],
              },
              {
                id: "g-diff",
                label: "BFS vs DFS",
                panel: {
                  note: "Same goal, two personalities: level by level versus depth wise.",
                  complexity: {
                    head: ["BFS", "DFS"],
                    rows: [
                      ["visits nodes level by level", "visits depth wise until a leaf or a node with no non-visited nodes"],
                      ["a node is fully explored before any other can begin", "exploration is suspended as soon as another unexplored node is found"],
                      ["uses queue", "uses stack"],
                      ["slower and requires more memory", "faster and requires less memory"],
                    ],
                    caption: "Lecture difference table",
                  },
                  mistakes: [
                    "Swapping the two structures: BFS runs on a queue, DFS on a stack",
                  ],
                },
              },
            ],
          },
          {
            id: "g-span",
            label: "Spanning trees",
            panel: {
              note: "A spanning tree covers all vertices with the minimum possible number of edges.",
              points: [
                "Subset of Graph G with <b>all the vertices</b> covered",
                "<b>Minimum possible number</b> of edges",
                "No cycles and it cannot be disconnected",
                "A <b>disconnected graph</b> has no spanning tree",
              ],
            },
            children: [
              {
                id: "g-span-count",
                label: "counting: n^(n−2)",
                panel: {
                  note: "A complete undirected graph can have a maximum of n^(n−2) spanning trees.",
                  points: [
                    "Maximum spanning trees: <b>n^(n−2)</b>, where n = number of nodes",
                    "Lecture example: n = 3, so 3^(3−2) = <b>3</b> spanning trees",
                  ],
                  examples: [
                    "n = 3 → 3 spanning trees",
                    "n = 4 → 4² = 16 spanning trees",
                    "n = 5 → 5³ = 125 spanning trees",
                  ],
                  calc: {
                    kind: "graphStats",
                    hint: "Try n = 3 for the lecture example; n = 5 gives 125 spanning trees.",
                  },
                },
              },
              {
                id: "g-span-props",
                label: "5 properties",
                panel: {
                  note: "Five properties every spanning tree of a connected graph shares.",
                  points: [
                    "1: a connected graph G can have <b>more than one</b> spanning tree",
                    "2: all spanning trees of G have the <b>same number of edges and vertices</b>",
                    "3: a spanning tree has <b>no cycle</b> (loops)",
                    "4: removing one edge disconnects it: <b>MINIMALLY CONNECTED</b>",
                    "5: adding one edge creates a circuit: <b>MAXIMALLY ACYCLIC</b>",
                  ],
                },
                children: [
                  { id: "g-span-min", label: "minimally connected" },
                  { id: "g-span-max", label: "maximally acyclic" },
                ],
              },
              {
                id: "g-span-apps",
                label: "applications",
                panel: {
                  note: "Three lecture applications, from roadworks to routing to clusters.",
                  points: [
                    "Civil <b>network planning</b>",
                    "Computer network <b>routing protocol</b>",
                    "<b>Cluster analysis</b>",
                  ],
                },
              },
            ],
          },
          {
            id: "g-not",
            label: "Scope & traps",
            panel: {
              note: "The lecture ends at spanning trees; the weighted classics are out of scope.",
              points: [
                "The lecture ends with <b>END</b> after spanning trees",
                "Entirely new coverage for DSA 2.0",
              ],
            },
            children: [
              {
                id: "g-not-out",
                label: "not in this lecture",
                panel: {
                  points: [
                    "<b>Not covered</b>: Dijkstra's algorithm",
                    "<b>Not covered</b>: Prim and Kruskal",
                    "<b>Not covered</b>: weighted graphs and shortest path",
                  ],
                  mistakes: [
                    "Assuming Dijkstra, Prim or Kruskal are examinable from this lecture: they are not in it",
                  ],
                },
              },
              {
                id: "g-not-mistakes",
                label: "top mistakes",
                panel: {
                  mistakes: [
                    "Confusing the structures: BFS uses a queue, DFS uses a stack",
                    "Forgetting visited checks: cyclic graphs trap you in an infinite loop",
                    "Thinking a tree is not a graph: a tree IS a special graph",
                    "Mixing up in-degree (edges entering) and out-degree (edges leaving)",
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
      title: "Chapter 14 quiz: Graphs",
      count: 6,
      quizSlug: "14-graphs",
    },
  ],
};

export default chapter;
