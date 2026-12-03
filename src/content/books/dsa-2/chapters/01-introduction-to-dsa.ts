import type { ChapterData } from "@/content/types";

/**
 * DSA 2.0 · Chapter 1: Introduction to DSA (Lecture 1 · Lab 1).
 *
 * Mind map chapter: root > topic > subtopic > point. Only `note` fields
 * are prose (short, italic); everything else is short points, tables and
 * code. Sources: Lecture 1 slides, Lab 1 sheet, ICT2113 course outline.
 */
const chapter: ChapterData = {
  meta: {
    slug: "01-introduction-to-dsa",
    number: 1,
    title: "Introduction to DSA",
    subtitle: "Mind map · Lecture 1 · Labs 1",
    kind: "topic",
    words: 720,
    minutes: 5,
  },
  blocks: [
    {
      type: "paragraph",
      html: "<i>Explore the map: tap the <b>&lt;</b> buttons to fold branches, drag to pan, scroll or pinch to zoom, and tap any node to open its side panel with notes, live players, calculators and code.</i>",
    },
    {
      type: "mindmap",
      alt: "Introduction to DSA mind map: what data is, definitions of algorithm, program and data structure, classification of data structures, the six operations, why DSA matters with the structure comparison table, abstract data types, ICT2113 course context and the Lab 1 C toolkit",
      hint: "Tap a node to open its details",
      root: {
        id: "intro",
        label: "Introduction to DSA",
        panel: {
          note: "Data structures organize facts so algorithms can work on them; this chapter fixes the vocabulary used in every later lecture.",
          points: [
            "<b>Algorithm</b>: step-by-step procedure applied to data to achieve a goal",
            "A <b>program</b> implements an algorithm",
            "<b>Data structure</b>: how data is represented in the computer",
            "Course language: <b>C on Linux</b>",
          ],
          quiz: [
            {
              q: "Data is best described as:",
              options: [
                "a collection of facts from which conclusions may be drawn",
                "any number stored in a program",
                "the running code of a program",
                "a kind of processor",
              ],
              answer: 0,
              why: "The lecture defines data as a collection of facts from which conclusions may be drawn, e.g. a temperature of 38°C.",
            },
            {
              q: "A program, in relation to an algorithm:",
              options: [
                "proves the algorithm wrong",
                "implements the algorithm",
                "replaces the data structure",
                "compiles the compiler",
              ],
              answer: 1,
              why: "A program implements an algorithm; the algorithm is the step-by-step procedure behind the code.",
            },
          ],
        },
        children: [
          {
            id: "intro-data",
            label: "Data basics",
            panel: {
              note: "Data is a collection of facts from which conclusions may be drawn; a temperature reading of 38°C is one such fact.",
              points: [
                "Conclusions are <b>drawn from data</b>",
                "Example: Temperature <b>38°C</b>",
                "Comes in four broad types",
              ],
              examples: [
                "Temperature 38°C: a fact that suggests illness",
                "Name Amal: textual data",
                "ID TG/2025/0001: numeric data",
              ],
            },
            children: [
              {
                id: "intro-data-text",
                label: "textual data",
                panel: {
                  points: ["Letters and words, e.g. the name <b>Amal</b>"],
                },
              },
              {
                id: "intro-data-num",
                label: "numeric data",
                panel: {
                  points: ["Numbers, e.g. ID <b>TG/2025/0001</b>"],
                },
              },
              { id: "intro-data-audio", label: "audio data" },
              { id: "intro-data-video", label: "video data" },
            ],
          },
          {
            id: "intro-definitions",
            label: "Core definitions",
            panel: {
              note: "Three words anchor the course: algorithm, program and data structure; later lectures keep returning to them.",
              points: [
                "<b>Algorithm</b>: step-by-step procedure applied to data to achieve some goal",
                "<b>Program</b>: implements an algorithm",
                "<b>Data structure</b>: how data is represented in the computer",
              ],
            },
            children: [
              {
                id: "intro-definitions-algo",
                label: "Algorithm definition",
                panel: {
                  note: "An algorithm is a step-by-step procedure which can be applied to data to achieve some goal.",
                  points: [
                    "Applied <b>to data</b>",
                    "Achieves <b>some goal</b>",
                    "Exists before any program is written",
                  ],
                },
              },
              {
                id: "intro-definitions-program",
                label: "Program definition",
                panel: {
                  points: [
                    "A program <b>implements an algorithm</b>",
                    "Written in a language such as C",
                  ],
                },
              },
              {
                id: "intro-definitions-ds",
                label: "Data structure definition",
                panel: {
                  note: "A data structure is the manner in which data is represented in the computer to facilitate its access and manipulation.",
                  points: [
                    "The <b>organization of data</b> needed to solve the problem",
                    "Stores and organizes data for <b>efficient and effective</b> use",
                    "The <b>logical or mathematical model</b> of a data organization",
                    "A group of data elements grouped <b>under one name</b>",
                  ],
                },
                children: [
                  { id: "intro-definitions-ds-access", label: "facilitates access" },
                  { id: "intro-definitions-ds-manip", label: "facilitates manipulation" },
                  { id: "intro-definitions-ds-model", label: "logical or mathematical model" },
                  { id: "intro-definitions-ds-name", label: "elements under one name" },
                ],
              },
            ],
          },
          {
            id: "intro-classification",
            label: "Classifying structures",
            panel: {
              note: "Each structure can be tagged along four characteristics; the tags decide what it is good at.",
              complexity: {
                head: ["Characteristic", "One kind", "Other kind"],
                rows: [
                  ["Linear", "Array", "Tree, Graph"],
                  ["Homogeneous", "Array", "Structures"],
                  ["Static", "Array (compile time)", "Linked List (run time)"],
                  ["Primitive", "Integer, Float, Boolean, Char", "Linked List, Tree, Graph, Stack, Queue"],
                ],
                caption: "Four classification axes",
              },
            },
            children: [
              {
                id: "intro-classification-linear",
                label: "Linear vs non-linear",
                panel: {
                  points: [
                    "<b>Linear</b>: Array, elements one after another",
                    "<b>Non-linear</b>: Tree, Graph, elements branch",
                  ],
                },
              },
              {
                id: "intro-classification-homo",
                label: "Homogeneous vs non-homogeneous",
                panel: {
                  points: [
                    "<b>Homogeneous</b>: Array, all elements the same type",
                    "<b>Non-homogeneous</b>: Structures, mixed types",
                  ],
                },
              },
              {
                id: "intro-classification-static",
                label: "Static vs dynamic",
                panel: {
                  points: [
                    "<b>Static</b>: size fixed at compile time (Array)",
                    "<b>Dynamic</b>: expands and shrinks at run time",
                    "Linked List grows and shrinks via <b>pointers</b>",
                  ],
                },
              },
              {
                id: "intro-classification-primitive",
                label: "Primitive vs abstract",
                panel: {
                  points: [
                    "<b>Primitive</b>: Integer, Float, Boolean, Char",
                    "<b>Non-primitive (abstract)</b>: Linked List, Tree, Graph, Stack, Queue",
                    "Abstract structures are built from primitive types",
                  ],
                  mistakes: [
                    "Calling Stack or Queue primitive types",
                    "Treating int or char as abstract data structures",
                  ],
                },
              },
            ],
          },
          {
            id: "intro-operations",
            label: "Six operations",
            panel: {
              note: "Every structure in this course is judged by how cheaply it performs these six operations.",
              points: [
                "<b>Traversing · Searching · Insertion</b>",
                "<b>Deletion · Sorting · Merging</b>",
              ],
            },
            children: [
              {
                id: "intro-operations-traverse",
                label: "Traversing elements",
                panel: {
                  points: ["Access each element <b>exactly once</b>"],
                },
              },
              {
                id: "intro-operations-search",
                label: "Searching by key",
                panel: {
                  points: ["Find the <b>location of the key</b>"],
                },
              },
              {
                id: "intro-operations-insert",
                label: "Inserting elements",
                panel: {
                  points: ["Add a new element into the structure"],
                },
              },
              {
                id: "intro-operations-delete",
                label: "Deleting elements",
                panel: {
                  points: ["Remove an existing element"],
                },
              },
              {
                id: "intro-operations-sort",
                label: "Sorting into order",
                panel: {
                  points: ["Arrange data in <b>ascending or descending</b> logical order"],
                  viz: { kind: "sorting", caption: "Watch an array settle into sorted logical order" },
                },
              },
              {
                id: "intro-operations-merge",
                label: "Merging structures",
                panel: {
                  points: ["Combine <b>two or more</b> structures into one"],
                },
              },
            ],
          },
          {
            id: "intro-why",
            label: "Why study DSA",
            panel: {
              note: "Data structures model the world: storage, tools and queues; the right choice keeps programs correct and efficient.",
              points: [
                "Real-world <b>data storage</b>",
                "Programmer's <b>tools</b>: stacks, queues",
                "Real-world <b>modelling</b>: graphs, queues",
                "Design goals: <b>correctness and efficiency</b>",
              ],
            },
            children: [
              { id: "intro-why-storage", label: "Data storage" },
              {
                id: "intro-why-tools",
                label: "Programmer's tools",
                panel: {
                  points: ["Stacks and queues serve as everyday programmer's tools"],
                },
              },
              {
                id: "intro-why-model",
                label: "Real-world modelling",
                panel: {
                  points: ["Graphs model networks", "Queues model waiting lines"],
                },
              },
              {
                id: "intro-why-choose",
                label: "Choosing a structure",
                panel: {
                  note: "The comparison table trades speed for flexibility; no single structure wins every row.",
                  complexity: {
                    head: ["Structure", "Strengths", "Weaknesses"],
                    rows: [
                      ["Array", "quick insertion; very fast access if index known", "slow search; slow deletion; fixed size"],
                      ["Ordered array", "quicker search than unsorted", "slow insertion and deletion; fixed size"],
                      ["Stack", "LIFO access", "slow access to other items"],
                      ["Queue", "FIFO access", "slow access to other items"],
                      ["Linked list", "quick insertion; quick deletion", "slow search"],
                      ["Binary tree", "quick search, insertion, deletion (balanced)", "deletion algorithm complex"],
                    ],
                    caption: "Structure comparison",
                  },
                },
              },
              {
                id: "intro-why-goals",
                label: "Design and implementation goals",
                panel: {
                  points: [
                    "Design: <b>correctness</b> and <b>efficiency</b>",
                    "Implementation: <b>robustness</b>",
                    "<b>Adaptability</b> and <b>reusability</b>",
                  ],
                },
              },
            ],
          },
          {
            id: "intro-adt",
            label: "Abstract data type",
            panel: {
              note: "An ADT states what the data represents and which operations exist; it stays silent about construction.",
              points: [
                "A collection of <b>data</b> plus a set of <b>operations</b> on the data",
                "A <b>mathematical model</b>",
                "The user interacts with the <b>interface</b>",
                "The implementation stays <b>hidden</b>",
              ],
              mistakes: [
                "Thinking an ADT is an implementation; it is a mathematical model",
                "Expecting the interface to reveal how the data is stored",
              ],
            },
            children: [
              {
                id: "intro-adt-def",
                label: "ADT definition",
                panel: {
                  points: [
                    "<b>A collection of data and a set of operations on the data</b>",
                    "Describes <b>what</b> the data represents, not how it is constructed",
                  ],
                },
              },
              {
                id: "intro-adt-model",
                label: "Mathematical model",
                panel: {
                  points: [
                    "Fixed before any code is written",
                    "Independent of C or any language",
                  ],
                },
              },
              {
                id: "intro-adt-interface",
                label: "Interface vs implementation",
                panel: {
                  points: [
                    "Operations are called through the interface",
                    "The implementation is hidden from the user",
                    "One ADT, many possible implementations",
                  ],
                },
              },
              {
                id: "intro-adt-ds",
                label: "From ADT to data structure",
                panel: {
                  note: "The implementation of an abstract data type is often referred to as a data structure.",
                  points: [
                    "A stack ADT can be built on an array or a linked list",
                    "The ADT stays fixed; the data structure varies",
                  ],
                },
              },
            ],
          },
          {
            id: "intro-course",
            label: "Course context",
            panel: {
              note: "ICT2113 runs on C under Linux at the University of Ruhuna's Department of ICT.",
              points: [
                "ICT2113 · Level II Semester 1",
                "University of Ruhuna · Dept of ICT",
                "<b>C language</b> on <b>Linux</b>",
              ],
            },
            children: [
              {
                id: "intro-course-assess",
                label: "Assessment scheme",
                panel: {
                  complexity: {
                    head: ["Component", "Weight"],
                    rows: [
                      ["Quizzes", "10%"],
                      ["Midterm", "20%"],
                      ["Assignment", "10%"],
                      ["Final theory", "40%"],
                      ["Practical", "20%"],
                    ],
                    caption: "Assessment",
                  },
                },
              },
              {
                id: "intro-course-outline",
                label: "Course outline",
                panel: {
                  points: [
                    "Arrays · Stacks · Queues · Linked Lists",
                    "Sorting and Searching · Binary Trees · Recursion",
                    "Graphs · Hashing and Heaps",
                  ],
                },
              },
              {
                id: "intro-course-ilo",
                label: "Intended learning outcomes",
                panel: {
                  points: [
                    "Describe common data structures",
                    "Construct algorithms",
                    "Describe sorting algorithms",
                    "Identify graph traversal algorithms",
                  ],
                },
              },
            ],
          },
          {
            id: "intro-toolkit",
            label: "C toolkit · Lab 1",
            panel: {
              note: "Lab 1 refreshes the C the course needs: pointers, arrays and structs.",
              points: [
                "Prerequisites: basic data types, control structures, functions",
                "Arrays, pointers, structures",
                "Everything runs on Linux",
              ],
            },
            children: [
              {
                id: "intro-toolkit-sizes",
                label: "C data sizes",
                panel: {
                  note: "The course fixes these sizes: int 2 bytes, float 4, char 1 and double 6 or 8.",
                  calc: { kind: "structSize", hint: "Add fields and watch the struct size add up" },
                  complexity: {
                    head: ["Type", "Course size"],
                    rows: [
                      ["int", "2 bytes"],
                      ["float", "4 bytes"],
                      ["char", "1 byte"],
                      ["double", "6 or 8 bytes"],
                    ],
                    caption: "Byte sizes",
                  },
                  examples: [
                    "student struct: char name[50] + int mark = 50 + 2 = 52 bytes",
                    "The calculator uses the 8-byte double",
                  ],
                },
              },
              {
                id: "intro-toolkit-pointers",
                label: "Pointer basics",
                panel: {
                  points: [
                    "<code>num = 154</code>, <code>fl = 78.5</code>, <code>ch = 'g'</code>",
                    "<code>numptr</code>, <code>flptr</code>, <code>chptr</code> point at them",
                    "<code>&amp;</code> = <b>address of</b>, <code>*</code> = <b>content of</b>",
                  ],
                },
              },
              {
                id: "intro-toolkit-twice",
                label: "Pass by reference",
                panel: {
                  note: "Passing an address lets the function change the caller's original variable.",
                  points: [
                    "Pass by value: the function edits a <b>copy</b>",
                    "Pass by reference: the function edits the <b>original</b>",
                  ],
                  code: {
                    title: "Double a value through a pointer",
                    file: "twice.c",
                    lines: [
                      "void twice(int *val) {",
                      "  *val = *val * 2;",
                      "}",
                      "",
                      "int main(void) {",
                      "  int num = 21;",
                      "  twice(&num);",
                      '  printf("%d", num);  // 42',
                      "  return 0;",
                      "}",
                    ],
                    steps: [
                      { line: 1, note: "The parameter is a pointer: the function receives an address, not a copy." },
                      { line: 2, note: "*val reads the original value, doubles it and writes it back through the pointer." },
                      { line: 7, note: "&num hands over the address of num, so the change survives the call." },
                      { line: 8, note: "num now prints 42; the caller's variable was updated in place." },
                    ],
                  },
                  examples: [
                    "num = 21, then twice(&num) makes num = 42",
                    "twice(num) without the & would leave num at 21",
                  ],
                  mistakes: [
                    "Passing num instead of &num leaves the original unchanged",
                  ],
                },
              },
              {
                id: "intro-toolkit-arrays",
                label: "Arrays and pointer arrays",
                panel: {
                  points: [
                    "Fill and print an array inside a <b>for loop</b>",
                    "<code>int *ptr[MAX];</code> declares an array of pointers",
                    "<code>ptr[i] = &amp;var[i];</code> stores each address",
                  ],
                },
              },
              {
                id: "intro-toolkit-structs",
                label: "Structs in C",
                panel: {
                  note: "A struct groups fields under one name; the arrow operator reaches through a pointer.",
                  code: {
                    title: "Student list with read and print",
                    file: "student.c",
                    lines: [
                      "typedef struct _student {",
                      "  char name[50];",
                      "  int mark;",
                      "} student;",
                      "",
                      "void read_list(student *s) {",
                      '  scanf("%s %d", s->name, &s->mark);',
                      "}",
                      "",
                      "void print_list(student *s) {",
                      '  printf("%s got %d\\n", s->name, s->mark);',
                      "}",
                    ],
                    steps: [
                      { line: 1, note: "typedef struct groups a name and a mark under one type." },
                      { line: 4, note: "The student tag replaces struct _student everywhere." },
                      { line: 6, note: "A pointer parameter avoids copying the whole struct." },
                      { line: 7, note: "s->name is already an address, so scanf needs no & for it." },
                      { line: 7, note: "s->mark is an int, so scanf needs &s->mark." },
                    ],
                  },
                  mistakes: [
                    "Forgetting the &amp; in scanf for struct fields such as &amp;s->mark",
                    "Writing s.mark when s is a pointer; the arrow operator s->mark is required",
                  ],
                },
                children: [
                  {
                    id: "intro-toolkit-structs-arrow",
                    label: "The arrow operator",
                    panel: {
                      points: [
                        "<code>personPtr->age</code> instead of <code>(*personPtr).age</code>",
                        "struct item: <code>i->amount = (float)i->qty * i->price;</code>",
                      ],
                      examples: [
                        "readItem fills qty and price, then computes i->amount",
                      ],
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
      title: "Chapter 1 quiz: Introduction to DSA",
      count: 6,
      quizSlug: "01-introduction-to-dsa",
    },
  ],
};

export default chapter;
