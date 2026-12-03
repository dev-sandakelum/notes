import type { ChapterData } from "@/content/types";

/**
 * DSA 2.0 · Chapter 2: Algorithms & complexity (Lecture 10 Part I).
 *
 * Mind map chapter: root > topic > subtopic > point. Only `note` fields
 * are prose (short, italic); everything else is short points, tables and
 * code. Sources: Lecture 10 Part I slides (algorithm properties, space
 * and time analysis, asymptotic notation, Big-O table, selection problem).
 */
const chapter: ChapterData = {
  meta: {
    slug: "02-algorithms-and-complexity",
    number: 2,
    title: "Algorithms & complexity",
    subtitle: "Mind map · Lecture 10 Part I",
    kind: "topic",
    words: 690,
    minutes: 5,
  },
  blocks: [
    {
      type: "paragraph",
      html: "<i>Explore the map: tap the <b>&lt;</b> buttons to fold branches, drag to pan, scroll or pinch to zoom, and tap any node to open its side panel with notes, live players, calculators and code.</i>",
    },
    {
      type: "mindmap",
      alt: "Algorithms and complexity mind map: what an algorithm is and its five properties, performance analysis of space and time, asymptotic notation with Big-Oh, Big-Omega and Big-Theta, the Big-O look-up table, code patterns from O(1) to O(n squared), the 6N+4 worked example, the selection problem and worst, average and best cases",
      hint: "Tap a node to open its details",
      root: {
        id: "algo",
        label: "Algorithms & complexity",
        panel: {
          note: "An algorithm is a finite step-by-step procedure; analysis asks how much space and time it needs as input grows.",
          points: [
            "A <b>program</b> implements an algorithm",
            "Space complexity: <b>program space + data space</b>",
            "Time complexity: usually the <b>worst case</b>",
            "Big-Oh keeps the <b>most significant term</b>",
          ],
          quiz: [
            {
              q: "An algorithm is best described as:",
              options: [
                "a step-by-step procedure to solve a problem",
                "a running program",
                "a data storage format",
                "a compiler flag",
              ],
              answer: 0,
              why: "An algorithm is a sequence of statements, a step-by-step procedure that solves a problem; a program implements it.",
            },
            {
              q: "Which running time is usually analysed?",
              options: [
                "Best case",
                "Average case",
                "Worst case",
                "Compile time",
              ],
              answer: 2,
              why: "The worst case gives a guarantee for any input of size n, so it is the usual target of analysis.",
            },
          ],
        },
        children: [
          {
            id: "algo-def",
            label: "What is an algorithm",
            panel: {
              note: "A step-by-step procedure, or sequence of statements, designed to solve a problem; the program comes later.",
              points: [
                "A <b>step-by-step procedure</b>",
                "A <b>sequence of statements</b>",
                "Solves a <b>problem</b>",
                "A program implements it",
              ],
            },
            children: [
              {
                id: "algo-def-chain",
                label: "From problem to program",
                panel: {
                  points: [
                    "A <b>problem</b> states the task",
                    "An <b>algorithm</b> solves it step by step",
                    "A <b>program</b> implements the algorithm",
                  ],
                  mistakes: [
                    "Analysing an incorrect algorithm; only correct algorithms are worth analysing",
                  ],
                },
              },
              {
                id: "algo-def-props",
                label: "Five properties",
                panel: {
                  note: "Every algorithm must satisfy all five properties before it deserves the name.",
                  points: [
                    "<b>Input · Output · Definiteness</b>",
                    "<b>Finiteness · Correctness</b>",
                  ],
                },
                children: [
                  {
                    id: "algo-def-props-input",
                    label: "Property: input",
                    panel: {
                      points: [
                        "<b>0 or more</b> quantities",
                        "Supplied from <b>outside</b>",
                      ],
                    },
                  },
                  {
                    id: "algo-def-props-output",
                    label: "Property: output",
                    panel: {
                      points: [
                        "<b>At least 1</b> quantity",
                        "Produced as the result",
                      ],
                    },
                  },
                  {
                    id: "algo-def-props-definite",
                    label: "Property: definiteness",
                    panel: {
                      points: ["Every step is <b>clear and well defined</b>"],
                    },
                  },
                  {
                    id: "algo-def-props-finite",
                    label: "Property: finiteness",
                    panel: {
                      points: ["Terminates after a <b>finite</b> number of steps"],
                    },
                  },
                  {
                    id: "algo-def-props-correct",
                    label: "Property: correctness",
                    panel: {
                      points: ["Every step generates <b>correct output</b>"],
                    },
                  },
                ],
              },
              {
                id: "algo-def-machine",
                label: "Machine model",
                panel: {
                  points: [
                    "One instruction after another",
                    "No concurrent operations",
                  ],
                },
              },
              {
                id: "algo-def-factors",
                label: "Running time factors",
                panel: {
                  points: [
                    "The <b>computer</b>",
                    "The <b>compiler</b>",
                    "The <b>algorithm</b>",
                    "The <b>input</b> data",
                  ],
                },
              },
            ],
          },
          {
            id: "algo-analysis",
            label: "Performance analysis",
            panel: {
              note: "Analysis predicts cost before running anything: how much space the program and its data need, and how long it takes.",
              points: [
                "<b>Space complexity</b>: program space + data space",
                "<b>Time complexity</b>: operations as input grows",
                "Usually the <b>worst-case</b> time",
              ],
            },
            children: [
              {
                id: "algo-analysis-space",
                label: "Space complexity",
                panel: {
                  note: "Fixed space for any input means constant space complexity, like the 4-byte cal function.",
                  points: [
                    "Program space + <b>data space</b>",
                    "C sizes: int 2 bytes, float 4, char 1, double 6 or 8",
                  ],
                  calc: { kind: "structSize", hint: "The byte sizes behind space analysis" },
                  code: {
                    title: "A constant-space function",
                    file: "cal.c",
                    lines: [
                      "int cal(int b) {",
                      "  return b * b;",
                      "}",
                    ],
                    steps: [
                      { line: 1, note: "The parameter b costs 2 bytes of data space." },
                      { line: 2, note: "The return value costs another 2 bytes." },
                      { line: 2, note: "2 + 2 = 4 bytes for any input: constant space complexity." },
                    ],
                  },
                  examples: [
                    "b = 3 needs 4 bytes",
                    "b = 3000 still needs 4 bytes",
                  ],
                },
              },
              {
                id: "algo-analysis-time",
                label: "Time complexity",
                panel: {
                  note: "Wall-clock time depends on the machine, so the course counts operations instead.",
                  points: [
                    "Single vs <b>multi processor</b>",
                    "<b>32 or 64 bit</b> machine",
                    "<b>Read and write</b> speed",
                    "Time of <b>arithmetic, logical, return, assignment</b> operations",
                    "The <b>input data</b> itself",
                  ],
                },
              },
              {
                id: "algo-analysis-metrics",
                label: "Program metrics",
                panel: {
                  points: [
                    "Program length",
                    "Ease of programming",
                    "Memory used",
                    "<b>Running time</b>: the dominant standard",
                  ],
                },
              },
            ],
          },
          {
            id: "algo-notation",
            label: "Asymptotic notation",
            panel: {
              note: "Drop the small terms: 5n²+2n+1 and 10n²+8n+3 are both just O(n²).",
              points: [
                "Keep the <b>most significant</b> terms",
                "Constants and lower-order terms vanish",
                "Compare algorithms as n grows",
              ],
              examples: [
                "Algorithm 1: 5n² + 2n + 1 becomes O(n²)",
                "Algorithm 2: 10n² + 8n + 3 becomes O(n²)",
              ],
            },
            children: [
              {
                id: "algo-notation-bigoh",
                label: "Big-Oh (O)",
                panel: {
                  note: "Big-Oh bounds growth from above, which is why it matches the worst case.",
                  points: [
                    "The <b>upper bound</b>",
                    "The <b>worst case</b> view",
                    "f(n) ≤ C·g(n) for n ≥ n₀",
                  ],
                  calc: { kind: "growth", hint: "Compare O(1) to O(2ⁿ) at n = 1000" },
                  mistakes: [
                    "Thinking O(2n²) differs from O(n²); the constant 2 is dropped",
                  ],
                },
              },
              {
                id: "algo-notation-omega",
                label: "Big-Omega (Ω)",
                panel: {
                  points: [
                    "The <b>lower bound</b>",
                    "The best case view",
                  ],
                },
              },
              {
                id: "algo-notation-theta",
                label: "Big-Theta (Θ)",
                panel: {
                  points: [
                    "Upper <b>and</b> lower bound together",
                    "A <b>tight</b> bound",
                  ],
                },
              },
              {
                id: "algo-notation-common",
                label: "Common complexities",
                panel: {
                  complexity: {
                    head: ["Complexity", "Name", "Example"],
                    rows: [
                      ["O(1)", "constant", "print the first element"],
                      ["O(log n)", "logarithmic", "binary search"],
                      ["O(n)", "linear", "linear search"],
                      ["O(n log n)", "linearithmic", "merge sort"],
                      ["O(n²)", "quadratic", "nested loops"],
                      ["O(2ⁿ)", "exponential", "hopeless for large n"],
                    ],
                    caption: "Growth ladder",
                  },
                },
              },
            ],
          },
          {
            id: "algo-costs",
            label: "Operation costs",
            panel: {
              note: "The lecture's look-up table for array operations; ordered versus unordered matters.",
              complexity: {
                head: ["Operation", "Big-O"],
                rows: [
                  ["Linear Search", "O(N)"],
                  ["Binary Search", "O(log N)"],
                  ["Insertion in unordered array", "O(1)"],
                  ["Insertion in ordered array", "O(N)"],
                  ["Deletion in unordered array", "O(N)"],
                  ["Deletion in ordered array", "O(N)"],
                ],
                caption: "Big-O table",
              },
            },
            children: [
              {
                id: "algo-costs-search",
                label: "Searching costs",
                panel: {
                  points: [
                    "Linear Search: <b>O(N)</b>",
                    "Binary Search: <b>O(log N)</b>",
                  ],
                },
              },
              {
                id: "algo-costs-insert",
                label: "Insertion costs",
                panel: {
                  points: [
                    "Unordered array: <b>O(1)</b>, append at the end",
                    "Ordered array: <b>O(N)</b>, shifting keeps the order",
                  ],
                },
              },
              {
                id: "algo-costs-delete",
                label: "Deletion costs",
                panel: {
                  points: [
                    "Unordered array: <b>O(N)</b>",
                    "Ordered array: <b>O(N)</b>",
                  ],
                },
              },
            ],
          },
          {
            id: "algo-patterns",
            label: "Code patterns",
            panel: {
              note: "Recognize the shape of the code and the Big-Oh follows: flat, single loop or nested loops.",
              complexity: {
                head: ["Pattern", "Cost"],
                rows: [
                  ["Sequence of statements", "O(1)"],
                  ["Simple loop", "O(n)"],
                  ["Nested loops", "O(n²)"],
                  ["Dependent inner loop (triangular)", "O(n²)"],
                ],
                caption: "Rules of thumb",
              },
            },
            children: [
              {
                id: "algo-patterns-o1",
                label: "Constant: first element",
                panel: {
                  points: [
                    "printFirstElementOfArray prints once",
                    "No loop, no growth: <b>O(1)</b>",
                  ],
                },
              },
              {
                id: "algo-patterns-on",
                label: "Linear: all elements",
                panel: {
                  points: [
                    "printAllElementOfArray loops once",
                    "10 items give <b>10 prints</b>",
                    "1000 items give <b>1000 prints</b>",
                    "100 items vs 10 items: about <b>10× longer</b>",
                  ],
                  code: {
                    title: "Print every element",
                    file: "all.c",
                    lines: [
                      "void printAllElementOfArray(int arr[], int n) {",
                      "  for (int i = 0; i < n; i++)",
                      '    printf("%d ", arr[i]);',
                      "}",
                    ],
                    steps: [
                      { line: 2, note: "The loop body runs n times, once per element." },
                      { line: 3, note: "Each print costs the same, so the total grows linearly: O(n)." },
                    ],
                  },
                },
              },
              {
                id: "algo-patterns-on2",
                label: "Quadratic: all pairs",
                panel: {
                  points: [
                    "printAllPossibleOrderedPairs nests two loops",
                    "10 items give <b>100 pairs</b>",
                    "1000 items give <b>1,000,000 pairs</b>",
                    "100 items vs 10 items: about <b>100× longer</b>",
                  ],
                  code: {
                    title: "Print all possible ordered pairs",
                    file: "pairs.c",
                    lines: [
                      "void printAllPossibleOrderedPairs(int arr[], int n) {",
                      "  for (int i = 0; i < n; i++) {",
                      "    for (int j = 0; j < n; j++) {",
                      '      printf("%d %d\\n", arr[i], arr[j]);',
                      "    }",
                      "  }",
                      "}",
                    ],
                    steps: [
                      { line: 2, note: "The outer loop picks the first element of the pair: n choices." },
                      { line: 3, note: "The inner loop picks the second element: n choices again." },
                      { line: 4, note: "n × n pairs: 10 items print 100 pairs, 1000 items print 1,000,000." },
                      { line: 4, note: "Nested loops multiply, so the cost is O(n²)." },
                    ],
                  },
                },
              },
              {
                id: "algo-patterns-tri",
                label: "Triangular inner loop",
                panel: {
                  points: [
                    "Inner loop bound depends on the outer index",
                    "Runs n, then n−1, then n−2 times",
                    "1 + 2 + ... + n = n(n+1)/2, still <b>O(n²)</b>",
                  ],
                },
              },
            ],
          },
          {
            id: "algo-worked",
            label: "Worked example: Σi³",
            panel: {
              note: "The lecture counts units line by line for a cube-sum loop and lands on 6N + 4.",
              code: {
                title: "Sum of cubes, unit counting",
                file: "sum.c",
                lines: [
                  "int sum = 0;",
                  "for (int i = 1; i <= N; i++)",
                  "  sum = sum + i * i * i;",
                  'printf("%d", sum);',
                ],
                steps: [
                  { line: 1, note: "A single assignment: 1 unit." },
                  { line: 2, note: "1 init + (N+1) tests + N increments = 2N + 2 units." },
                  { line: 3, note: "Two multiplies, one add, one assign: 4 units per pass, N passes: 4N." },
                  { line: 4, note: "A single print: 1 unit." },
                ],
              },
            },
            children: [
              {
                id: "algo-worked-table",
                label: "Per-line costs",
                panel: {
                  complexity: {
                    head: ["Line", "Units", "Why"],
                    rows: [
                      ["1", "1", "single assignment"],
                      ["2", "2N + 2", "1 init + (N+1) tests + N increments"],
                      ["3", "4N", "N passes × 4 units"],
                      ["4", "1", "single print"],
                      ["Total", "6N + 4", "1 + 2N + 2 + 4N + 1"],
                    ],
                    caption: "Unit count",
                  },
                },
              },
              {
                id: "algo-worked-drop",
                label: "Drop to O(N)",
                panel: {
                  points: [
                    "6N + 4: drop the constant 4",
                    "Drop the coefficient 6",
                    "The dominant term N remains: <b>O(N)</b>",
                  ],
                  mistakes: [
                    "Quoting 6N + 4 as the complexity; Big-Oh keeps only the dominant term",
                  ],
                },
              },
            ],
          },
          {
            id: "algo-selection",
            label: "Selection problem",
            panel: {
              note: "Given N numbers, find the kth largest; two honest algorithms already behave very differently.",
              points: [
                "Input: <b>N numbers</b> and a rank <b>k</b>",
                "Output: the <b>kth largest</b> number",
              ],
            },
            children: [
              {
                id: "algo-selection-a1",
                label: "Algorithm 1: sort all",
                panel: {
                  points: [
                    "Read the N numbers into an array",
                    "Sort in <b>decreasing</b> order",
                    "Return the element at <b>position k</b>",
                  ],
                  viz: { kind: "sorting", caption: "Sorting the array decreasing, then reading position k" },
                },
              },
              {
                id: "algo-selection-a2",
                label: "Algorithm 2: keep k",
                panel: {
                  points: [
                    "Read the first <b>k</b> numbers and sort them",
                    "Element smaller than the kth: <b>ignore it</b>",
                    "Otherwise insert it in the correct spot",
                    "Each insertion <b>bumps one out</b>",
                  ],
                },
              },
              {
                id: "algo-selection-qs",
                label: "Which is better?",
                panel: {
                  points: [
                    "N = 100, k = 100: which wins?",
                    "N = 100, k = 1: which wins?",
                    "N = 1,000,000, k = 500,000: which wins?",
                    "The answer depends on N and k",
                    "<b>There exist better algorithms</b>",
                  ],
                },
              },
            ],
          },
          {
            id: "algo-cases",
            label: "Worst · average · best",
            panel: {
              note: "The same algorithm runs at different speeds on different inputs, so analysis names the case.",
              points: [
                "<b>Worst</b>: longest time for any input of size n",
                "<b>Best</b>: e.g. data already sorted",
                "<b>Average</b>: may be difficult to define",
              ],
              mistakes: [
                "Mixing up best, average and worst case when reading a Big-Oh claim",
                "Assuming the worst case is rare; searching a database hits it fairly often",
              ],
            },
            children: [
              {
                id: "algo-cases-worst",
                label: "Worst case",
                panel: {
                  points: [
                    "Longest time for <b>any</b> input of size n",
                    "A <b>guarantee</b>",
                    "Can occur fairly often, e.g. searching a database",
                  ],
                },
              },
              {
                id: "algo-cases-best",
                label: "Best case",
                panel: {
                  points: [
                    "The shortest running time",
                    "Example: data <b>already sorted</b>",
                  ],
                },
              },
              {
                id: "algo-cases-avg",
                label: "Average case",
                panel: {
                  points: [
                    "The mean over inputs",
                    "May be <b>difficult to define</b>",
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
      title: "Chapter 2 quiz: Algorithms & complexity",
      count: 6,
      quizSlug: "02-algorithms-and-complexity",
    },
  ],
};

export default chapter;
