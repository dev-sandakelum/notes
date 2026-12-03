import type { ChapterData } from "@/content/types";

/**
 * DSA 2.0 · Chapter 12: Sorting algorithms (Lecture 10 · Labs 8–9).
 *
 * Mind map chapter: root > topic > subtopic > point. Only `note` fields
 * are prose (short, italic); everything else is short points, tables and
 * code. Sources: Lecture 10 slides (Algorithms and Sorting techniques,
 * Part II Merge and Quick sort) and the Lab 8 and Lab 9 sheets. Two
 * slide slips are corrected in notes: the quick sort space figure and
 * the partition algorithm's two-element edge case.
 */
const chapter: ChapterData = {
  meta: {
    slug: "12-sorting-algorithms",
    number: 12,
    title: "Sorting algorithms",
    subtitle: "Mind map · Lecture 10 · Labs 8–9",
    kind: "topic",
    words: 900,
    minutes: 7,
  },
  blocks: [
    {
      type: "paragraph",
      html: "<i>Explore the map: tap the <b>&lt;</b> buttons to fold branches, drag to pan, scroll or pinch to zoom, and tap any node to open its side panel with notes, live players, calculators and code.</i>",
    },
    {
      type: "mindmap",
      alt: "Sorting algorithms mind map: why sorting matters, bubble sort with the 5 1 4 2 8 trace and O(n squared) cost, selection sort with the 56 42 5 87 34 23 trace and fewer swaps, insertion sort with the hole method, the n squared versus n log n question, merge sort divide and conquer with the 10 5 8 2 12 6 3 4 example and workspace trace, quick sort partitioning around a pivot with the corrected space complexity, and the Lab 8 and Lab 9 drills",
      hint: "Tap a node to open its details",
      root: {
        id: "sorting",
        label: "Sorting algorithms",
        panel: {
          note: "Sorting arranges data in numerical or lexicographical order, and sorted data makes searching far faster.",
          points: [
            "<b>Sorting</b>: arranging data in a particular format",
            "Most common orders: <b>numerical</b> or <b>lexicographical</b>",
            "Sorted storage <b>optimizes searching</b> to a very high level",
            "Also represents data in <b>more readable</b> formats",
          ],
          complexity: {
            head: ["Sort", "Time", "Space", "Note"],
            rows: [
              ["Bubble", "O(n²)", "O(1)", "needs one clean pass to stop"],
              ["Selection", "O(n²)", "O(1)", "at most n−1 swaps"],
              ["Insertion", "O(n²)", "O(1)", "sorted lower part grows"],
              ["Merge", "O(n·log n) all cases", "O(n)", "extra array in memory"],
              ["Quick", "O(n·log n) expected, O(n²) worst", "O(log n) avg, O(n) worst", "slide space figure corrected"],
              ["Heap", "O(n·log n) all cases", "O(1)", "not recursive"],
            ],
            caption: "Master table",
          },
          quiz: [
            {
              q: "Bubble sort can stop only when:",
              options: [
                "the array looks sorted",
                "one whole pass makes no swaps",
                "the largest value reaches the end",
                "n − 1 passes have run",
              ],
              answer: 1,
              why: "Passes repeat until no swaps are needed; a full clean pass is the only proof the list is sorted.",
            },
            {
              q: "Which sort requires an additional array in memory?",
              options: ["Quick sort", "Insertion sort", "Selection sort", "Merge sort"],
              answer: 3,
              why: "Merging copies elements into a temp workspace array; quick, insertion and selection sort work in-place.",
            },
          ],
        },
        children: [
          {
            id: "sort-why",
            label: "Why sorting matters",
            panel: {
              note: "A sorting algorithm specifies the way to arrange data in a particular order.",
            },
            children: [
              {
                id: "sort-why-def",
                label: "what sorting is",
                panel: {
                  note: "Sorting refers to arranging data in a particular format; the most common orders are numerical or lexicographical.",
                  points: [
                    "A sorting algorithm specifies <b>the way to arrange data</b> in a particular order",
                    "Applies to whole lists, arrays and records",
                  ],
                },
              },
              {
                id: "sort-why-search",
                label: "faster searching",
                panel: {
                  points: [
                    "<b>Data searching can be optimized</b> to a very high level if data is stored in a sorted manner",
                    "Reason 1 for sorting: <b>speed of search</b>",
                  ],
                },
              },
              {
                id: "sort-why-readable",
                label: "readable formats",
                panel: {
                  points: [
                    "Sorting is also used to represent data in <b>more readable formats</b>",
                    "Reason 2 for sorting: <b>presentation</b>",
                  ],
                },
              },
              {
                id: "sort-why-list",
                label: "lecture techniques list",
                panel: {
                  points: [
                    "Selection sort",
                    "Recursive algorithms",
                    "Towers of Hanoi",
                    "Merge sort",
                    "Quick sort",
                    "Bubble sort",
                    "Insertion sort",
                    '"and many more...."',
                  ],
                  mistakes: [
                    "Recursive algorithms and Towers of Hanoi appear in the list but have no dedicated slides",
                  ],
                },
              },
            ],
          },
          {
            id: "sort-bubble",
            label: "Bubble sort",
            panel: {
              note: "Bubble sort repeatedly steps through the list, comparing adjacent pairs and swapping when the first is greater.",
              viz: { kind: "sorting", caption: "Race bubble, selection, insertion, merge and quick sort on the same bars" },
            },
            children: [
              {
                id: "sort-bubble-rule",
                label: "ascending swap rule",
                panel: {
                  points: [
                    "Starts by comparing the <b>first two elements</b>, swapping if necessary",
                    "Ascending order: swap when <b>first &gt; second</b>",
                    "Then compare the next adjacent pair, and so on",
                  ],
                },
              },
              {
                id: "sort-bubble-stop",
                label: "stop condition",
                panel: {
                  points: [
                    "A pass through the list is <b>repeated until no swaps</b> are needed",
                    "One whole pass without any swap proves the list sorted",
                  ],
                  mistakes: [
                    "Stopping as soon as the array looks sorted: the algorithm needs one whole clean pass to know it",
                  ],
                },
              },
              {
                id: "sort-bubble-trace",
                label: "bubble trace",
                panel: {
                  examples: [
                    "Array (5 1 4 2 8). Pass 1: 5 &gt; 1, swap: (1 5 4 2 8)",
                    "5 &gt; 4, swap: (1 4 5 2 8)",
                    "5 &gt; 2, swap: (1 4 2 5 8)",
                    "8 &gt; 5, no swap: (1 4 2 5 8)",
                    "Pass 2: 1 and 4 stay, then 4 &gt; 2, swap: (1 2 4 5 8), then no swaps",
                    "Now the array is sorted, but the algorithm needs one whole pass without any swap to know it",
                  ],
                },
              },
              {
                id: "sort-bubble-code",
                label: "C code",
                panel: {
                  code: {
                    title: "Bubble sort",
                    file: "bubble.c",
                    lines: [
                      "for (i = 0; i < n - 1; i++)",
                      "  for (j = 0; j < n - i - 1; j++)",
                      "    if (arr[j] > arr[j + 1]) {",
                      "      temp = arr[j];",
                      "      arr[j] = arr[j + 1];",
                      "      arr[j + 1] = temp;",
                      "    }",
                    ],
                    steps: [
                      { line: 1, note: "Up to n−1 passes through the array." },
                      { line: 2, note: "Each pass compares one pair fewer: the largest values have bubbled to the end." },
                      { line: 3, note: "Ascending rule: swap only when the earlier element is greater." },
                      { line: 4, note: "temp keeps one element so the swap loses nothing." },
                    ],
                  },
                },
              },
              {
                id: "sort-bubble-cost",
                label: "cost: O(N²)",
                panel: {
                  complexity: {
                    head: ["Elements", "Worst-case swaps or comparisons"],
                    rows: [
                      ["6", "5+4+3+2+1"],
                      ["N", "N(N+1)/2 ≈ N², so O(N²)"],
                    ],
                    caption: "Bubble sort complexity",
                  },
                  calc: { kind: "sortOps", hint: "The lecture counts 5+4+3+2+1 for 6 elements; ask for any n" },
                },
              },
            ],
          },
          {
            id: "sort-select",
            label: "Selection sort",
            panel: {
              note: "Selection sort finds the smallest remaining number and exchanges it with the next position from the left.",
            },
            children: [
              {
                id: "sort-select-method",
                label: "the method",
                panel: {
                  points: [
                    "<b>Find the smallest</b> number and exchange it with <code>Data[0]</code>",
                    "Then the smallest of the rest with <code>Data[1]</code>",
                    "Repeat for <code>Data[2]</code>, <code>Data[3]</code>, and so on",
                  ],
                },
              },
              {
                id: "sort-select-trace",
                label: "selection trace",
                panel: {
                  examples: [
                    "Data 0:56, 1:42, 2:5, 3:87, 4:34, 5:23. Smallest is 5, exchange with Data[0]: 5 42 56 87 34 23",
                    "Smallest of the rest is 23, exchange with Data[1]: 5 23 56 87 34 42",
                    "Smallest is 34, exchange with Data[2]: 5 23 34 87 56 42",
                    "Smallest is 42, exchange with Data[3]: 5 23 34 42 56 87",
                    "Data[4] holds 56, already in place. Sorted: 5 23 34 42 56 87",
                  ],
                },
              },
              {
                id: "sort-select-cost",
                label: "cost: fewer swaps",
                panel: {
                  complexity: {
                    head: ["Measure", "6 elements", "N elements"],
                    rows: [
                      ["Swaps", "5", "at most N−1"],
                      ["Comparisons", "5+4+3+2+1", "N(N+1)/2 ≈ N²"],
                    ],
                    caption: "Selection sort cost",
                  },
                  points: [
                    "Complexity: <b>O(N²)</b>",
                    "However <b>faster than bubble sort</b> because the number of swaps is smaller",
                  ],
                  mistakes: [
                    "Selection minimises swaps, not comparisons: comparisons stay N(N+1)/2",
                  ],
                },
              },
            ],
          },
          {
            id: "sort-insert",
            label: "Insertion sort",
            panel: {
              note: "Insertion sort grows a sorted lower part of the array, inserting each new element into its proper place.",
            },
            children: [
              {
                id: "sort-insert-idea",
                label: "sorted lower part",
                panel: {
                  points: [
                    "Sort an unsorted array by <b>inserting its elements</b> into the proper positions in a sorted array",
                    "The <b>lower part</b> of the array is maintained to be sorted",
                    "An element to be inserted must <b>find its appropriate place</b>, then be inserted there",
                    "Hence the name <b>insertion sort</b>",
                  ],
                },
              },
              {
                id: "sort-insert-pseudo",
                label: "hole pseudocode",
                panel: {
                  code: {
                    title: "Insertion sort (hole method)",
                    file: "insertion.txt",
                    lines: [
                      "for i ← 1 to length(A) - 1 {",
                      "  valueToInsert ← A[i]",
                      "  holePos ← i",
                      "  while holePos > 0 and valueToInsert < A[holePos-1] {",
                      "    A[holePos] ← A[holePos-1]",
                      "    holePos ← holePos - 1",
                      "  }",
                      "  A[holePos] ← valueToInsert",
                      "}",
                    ],
                    steps: [
                      { line: 2, note: "Lift the next value out of the array." },
                      { line: 4, note: "Keep moving while the hole is inside the array and the value is smaller than the element to its left." },
                      { line: 5, note: "Shift the larger element one slot right, into the hole." },
                      { line: 8, note: "Drop the lifted value into the hole." },
                    ],
                  },
                },
              },
              {
                id: "sort-insert-code",
                label: "C code",
                panel: {
                  code: {
                    title: "Insertion sort",
                    file: "insertion.c",
                    lines: [
                      "int temp;",
                      "for (k = 1; k < n; k++) {",
                      "  temp = arr[k];",
                      "  j = k - 1;",
                      "  while ((temp < arr[j]) && (j >= 0)) {",
                      "    arr[j + 1] = arr[j];",
                      "    j--;",
                      "  }",
                      "  arr[j + 1] = temp;",
                      "}",
                    ],
                    steps: [
                      { line: 3, note: "temp holds the value to insert." },
                      { line: 5, note: "Slide left while temp is smaller than arr[j]." },
                      { line: 6, note: "Shift the larger element one slot up." },
                      { line: 9, note: "temp lands just after the last shifted element." },
                    ],
                  },
                  mistakes: [
                    "The slide tests temp &lt; arr[j] before j &gt;= 0: swap the two checks to avoid reading arr[−1]",
                  ],
                },
              },
            ],
          },
          {
            id: "sort-better",
            label: "Can we do better?",
            panel: {
              note: "Selection, insertion and bubble sorts are all proportional to n², but merge and quick sort run in n log n.",
            },
            children: [
              {
                id: "sort-better-quote",
                label: "sure we can",
                panel: {
                  points: [
                    "Lecture asks: <b>can we do better than n²?</b>",
                    "Answer: <b>sure we can!</b>",
                  ],
                },
              },
              {
                id: "sort-better-nlogn",
                label: "n log n sorts",
                panel: {
                  points: [
                    "Selection, insertion, bubble: proportional to <b>n²</b>",
                    "Mergesort, Quicksort, and others: proportional to <b>n log n</b>",
                    "<b>log n is considerably smaller than n</b>, especially as n gets larger",
                  ],
                },
              },
              {
                id: "sort-better-gap",
                label: "the growing gap",
                panel: {
                  points: [
                    "As the size of the problem grows, n² runtime grows <b>much faster</b> than n log n",
                    "An n log n sort wins more and more as n increases",
                  ],
                },
              },
              {
                id: "sort-better-calc",
                label: "compare the growth",
                panel: {
                  calc: { kind: "growth", hint: "At n = 1000: about 1,000,000 units of n² work versus about 10,000 for n log n" },
                },
              },
            ],
          },
          {
            id: "sort-merge",
            label: "Merge sort",
            panel: {
              note: "Merge sort splits the array into two halves, sorts each recursively, then merges the two sorted halves.",
              points: [
                "Much more efficient than <b>bubble sort</b> and <b>selection sort</b>",
                "Involves <b>recursion</b>",
                "Requires an <b>additional array</b> in memory",
                "Divide into two halves, merge sort each half recursively, then <b>merge them</b>",
              ],
            },
            children: [
              {
                id: "sort-merge-dc",
                label: "divide and conquer",
                panel: {
                  note: "Divide, recur, conquer: the three-step template that merge sort follows.",
                  complexity: {
                    head: ["Step", "What happens"],
                    rows: [
                      ["1 Divide", "if input size is smaller than a threshold (one or two elements), solve directly; otherwise divide the input into two or more disjoint subsets"],
                      ["2 Recur", "recursively solve the subproblems"],
                      ["3 Conquer", "take the solutions and merge them into a solution of the original problem"],
                    ],
                    caption: "Divide and conquer",
                  },
                },
              },
              {
                id: "sort-merge-trace",
                label: "merge trace",
                panel: {
                  examples: [
                    "Split: 10 5 8 2 12 6 3 4 gives [10 5 8 2] and [12 6 3 4]",
                    "Split again: [10 5] [8 2] [12 6] [3 4], down to singles [10] [5] [8] [2] [12] [6] [3] [4]",
                    "Merge pairs: [5 10] [2 8] [6 12] [3 4]",
                    "Merge runs of four: [2 5 8 10] and [3 4 6 12]",
                    "Final merge: 2 3 4 5 6 8 10 12",
                    "Every split uses mid = (lowerBound + upperBound) / 2",
                  ],
                },
              },
              {
                id: "sort-merge-workspace",
                label: "workspace merge trace",
                panel: {
                  examples: [
                    "theArray = 2 5 8 10 3 9 12 13: two sorted runs, lowPtr on the first list, highPtr on the second, output into workspace j",
                    "Compare fronts: 2 vs 3 gives 2, then 5 vs 3 gives 3, then 5 vs 9 gives 5, then 8 vs 9 gives 8, then 10 vs 9 gives 9, then 10 vs 12 gives 10",
                    "Workspace grows step by step: 2 · 2 3 · 2 3 5 · 2 3 5 8 · 2 3 5 8 9 · 2 3 5 8 9 10",
                    "Copy the remaining 12 and 13: workspace ends 2 3 5 8 9 10 12 13",
                  ],
                },
              },
              {
                id: "sort-merge-code",
                label: "C code",
                panel: {
                  code: {
                    title: "Merge sort (lecture code)",
                    file: "merge.c",
                    lines: [
                      "void mergesort(int a[], int i, int j) {",
                      "  int mid;",
                      "  if (i < j) {",
                      "    mid = (i + j) / 2;",
                      "    mergesort(a, i, mid);",
                      "    mergesort(a, mid + 1, j);",
                      "    merge(a, i, mid, mid + 1, j);",
                      "  }",
                      "}",
                      "",
                      "void merge(int a[], int i1, int j1, int i2, int j2) {",
                      "  int temp[50];",
                      "  int i, j, k;",
                      "  i = i1;",
                      "  j = i2;",
                      "  k = 0;",
                      "  while (i <= j1 && j <= j2) {",
                      "    if (a[i] < a[j])",
                      "      temp[k++] = a[i++];",
                      "    else",
                      "      temp[k++] = a[j++];",
                      "  }",
                      "  while (i <= j1) temp[k++] = a[i++];",
                      "  while (j <= j2) temp[k++] = a[j++];",
                      "  for (i = i1, j = 0; i <= j2; i++, j++)",
                      "    a[i] = temp[j];",
                      "}",
                    ],
                    steps: [
                      { line: 4, note: "mid splits the range: (lowerBound + upperBound) / 2." },
                      { line: 5, note: "Recursively merge sort the left half." },
                      { line: 6, note: "Recursively merge sort the right half." },
                      { line: 7, note: "Merge the two sorted halves back into order." },
                      { line: 14, note: "i walks the first sorted run, j the second." },
                      { line: 17, note: "While both runs still have elements, compare their fronts." },
                      { line: 19, note: "Copy the smaller front element into temp first." },
                      { line: 23, note: "Leftover elements of the first run are copied." },
                      { line: 24, note: "Leftover elements of the second run are copied too." },
                      { line: 26, note: "temp is copied back over the original range." },
                    ],
                  },
                  mistakes: [
                    "temp[50] is a fixed workspace: the slide code only sorts arrays of up to 50 elements",
                  ],
                },
              },
              {
                id: "sort-merge-cost",
                label: "cost: O(N·logN)",
                panel: {
                  complexity: {
                    head: ["Property", "Value"],
                    rows: [
                      ["Efficiency of merge sort", "O(N·logN)"],
                      ["Extra space", "the additional (workspace) array"],
                    ],
                    caption: "Merge sort efficiency",
                  },
                  mistakes: [
                    "Forgetting the extra array: merging needs a workspace before copying back",
                  ],
                },
              },
            ],
          },
          {
            id: "sort-quick",
            label: "Quick sort",
            panel: {
              note: "Quick sort partitions the array around a pivot: smaller values end left, greater or equal values end right.",
              points: [
                "Sometimes called <b>partition-exchange sort</b>",
                "An efficient, systematic method for placing array elements in order",
                "A <b>comparison sort</b>: sorts any type with a less-than relation (a total order)",
                "In efficient implementations it is <b>not a stable sort</b>",
                "Can operate <b>in-place</b>, requiring small additional amounts of memory",
              ],
            },
            children: [
              {
                id: "sort-quick-idea",
                label: "basic idea: 5 steps",
                panel: {
                  points: [
                    "1 Pick some number p from the array (the <b>PIVOT</b>)",
                    "2 Move all numbers <b>less than p</b> to the beginning",
                    "3 Move all numbers <b>greater than or equal to p</b> to the end",
                    "4 Quicksort the numbers less than p",
                    "5 Quicksort the numbers greater than or equal to p",
                    "Diagram: [numbers less than p] [p] [numbers greater than or equal to p]",
                  ],
                },
              },
              {
                id: "sort-quick-partition",
                label: "partitioning the array",
                panel: {
                  points: [
                    "Choose an array value (say, the first) as the <b>pivot</b>",
                    "From the left end, find the first element <b>greater than or equal</b> to the pivot",
                    "Searching backward from the right end, find the first element <b>less than</b> the pivot",
                    "<b>Interchange</b> the two, then repeat until done",
                  ],
                },
              },
              {
                id: "sort-quick-alg",
                label: "partition algorithm",
                panel: {
                  points: [
                    "1 Set <code>pivot = a[left]</code>, <code>l = left+1</code>, <code>r = right</code>",
                    "2 While <code>l &lt; r</code>: advance l past smaller elements, drop r past pivot-or-greater elements, swap <code>a[l]</code> and <code>a[r]</code>",
                    "3 Set <code>a[left] = a[r]</code>, <code>a[r] = pivot</code>",
                  ],
                  code: {
                    title: "Partition a[left...right] (as printed)",
                    file: "partition.c",
                    lines: [
                      "pivot = a[left];",
                      "l = left + 1;",
                      "r = right;",
                      "while (l < r) {",
                      "  while (l < right && a[l] < pivot) l = l + 1;",
                      "  while (r > left && a[r] >= pivot) r = r - 1;",
                      "  if (l < r) swap(a[l], a[r]);",
                      "}",
                      "a[left] = a[r];",
                      "a[r] = pivot;",
                    ],
                    steps: [
                      { line: 1, note: "The pivot is the first element of the range." },
                      { line: 4, note: "Keep scanning until the two pointers meet." },
                      { line: 5, note: "The left pointer skips elements smaller than the pivot." },
                      { line: 6, note: "The right pointer stops on an element less than the pivot." },
                      { line: 7, note: "Swap the misplaced pair." },
                      { line: 10, note: "Step 3: the element at r moves to the front, and the pivot takes its place at r." },
                    ],
                  },
                  mistakes: [
                    "Slide erratum: on a two-element range already in order, the outer test l &lt; r never runs and step 3 swaps the ordered pair. Testing l &lt;= r (and stopping once l &gt;= r) fixes it",
                  ],
                },
              },
              {
                id: "sort-quick-steps",
                label: "recursive steps",
                panel: {
                  points: [
                    "Step 1: make the <b>right-most index value</b> the pivot",
                    "Step 2: partition the array using the pivot value",
                    "Step 3: quicksort the left partition recursively",
                    "Step 4: quicksort the right partition recursively",
                  ],
                },
              },
              {
                id: "sort-quick-cost",
                label: "cost & erratum",
                panel: {
                  complexity: {
                    head: ["Measure", "Slide", "DSA 2.0 correction"],
                    rows: [
                      ["Worst case time (Big-O)", "O(n²)", "O(n²), confirmed"],
                      ["Expected time", "O(n·log n)", "O(n·log n), confirmed"],
                      ["Space complexity", "O(n·log n)", "O(log n) average, O(n) worst"],
                    ],
                    caption: "Quick sort cost",
                  },
                  points: [
                    "The slide prints space complexity <b>O(n·log n)</b>: this is an <b>error</b>",
                    "Correct: <b>O(log n)</b> average recursion depth for balanced partitions, <b>O(n)</b> worst case at maximum depth",
                    "Partitioning itself is <b>in-place</b>",
                    "The old ICT2113 note also carries the O(n log n) figure; DSA 2.0 uses the corrected values",
                  ],
                  mistakes: [
                    "Believing the slide's O(n log n) space figure: the real cost is the recursion stack",
                    "Worst case O(n²) strikes sorted input when the pivot choice is bad",
                    "Assuming quick sort is stable: efficient implementations are not",
                  ],
                },
              },
            ],
          },
          {
            id: "sort-summary",
            label: "Summary & labs",
            panel: {
              note: "The lecture summary table picks a sort per situation, and Labs 8 and 9 drill the five algorithms in C.",
            },
            children: [
              {
                id: "sort-summary-table",
                label: "lecture summary table",
                panel: {
                  complexity: {
                    head: ["Algorithm", "Time", "Notes"],
                    rows: [
                      ["Selection Sort", "O(n²)", "in-place, slow (good for small inputs)"],
                      ["Insertion Sort", "O(n²)", "in-place, slow (good for small inputs)"],
                      ["Quicksort", "O(n·log n) (expected)", "in-place, randomized, fastest (good for large inputs)"],
                      ["Heapsort", "O(n·log n)", "in-place, fast (good for large inputs)"],
                      ["Mergesort", "O(n·log n)", "sequential data access, fast (good for huge inputs)"],
                    ],
                    caption: "Lecture summary table",
                  },
                },
              },
              {
                id: "sort-summary-heap",
                label: "heap sort row",
                panel: {
                  viz: { kind: "heap", caption: "Heap sort trace from the heap lecture: build a max heap, swap the root to the end, sift down" },
                  points: [
                    "<b>O(n·log n)</b> in all cases",
                    "<b>O(1)</b> extra space",
                    "<b>Not recursive</b>",
                    "In-place and fast: good for large inputs",
                  ],
                },
              },
              {
                id: "sort-lab8",
                label: "Lab 8 drills",
                panel: {
                  points: [
                    "Q1(I): <code>bubble_sort(arr[], num)</code> on 100, 22, 55, 12, 75, 80, 150, 10, 99, 40",
                    "Q1(II): <code>float avgmarks(arr[], num)</code>, then display values greater than the average",
                    "Q2: <code>selectionsort(arr, num)</code>: read, sort, display, then modify to descending order",
                    "Q3: <code>insertsort(arr, num)</code>: same, including descending order",
                    "Q4: sort a string alphabetically",
                    "Q5: sort five words with bubble sort",
                  ],
                },
                children: [
                  {
                    id: "sort-lab8-q4",
                    label: "Q4: string sort",
                    panel: {
                      points: [
                        'Input "programming" gives output "aggimmnoprr"',
                        "Lowercase letters only",
                      ],
                    },
                  },
                  {
                    id: "sort-lab8-q5",
                    label: "Q5: word list",
                    panel: {
                      points: [
                        "Words: information, engineering, biosystem, mobile, technology",
                        "Sort once a-z and once z-a, both with bubble sort",
                      ],
                    },
                  },
                ],
              },
              {
                id: "sort-lab9",
                label: "Lab 9 drills",
                panel: {
                  points: [
                    "Q1: merge sort with <code>void mergesort(int arr[], int min, int mid, int max)</code> and <code>void partition(int arr[], int min, int max)</code>",
                    'main reads size into <code>arr[30]</code>, prints "------- Merge sorting -------", then calls <code>partition(arr, 0, size-1)</code>',
                    "Q2: quick sort with prototype <code>void quicksort(int [15], int, int)</code>",
                  ],
                  mistakes: [
                    "The Lab 9 sheet header misprints itself as Laboratory Assignment 8",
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
      title: "Chapter 12 quiz: Sorting algorithms",
      count: 6,
      quizSlug: "12-sorting-algorithms",
    },
  ],
};

export default chapter;
