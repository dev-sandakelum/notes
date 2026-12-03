import type { ChapterData } from "@/content/types";

/**
 * DSA 2.0 · Chapter 13: Hashing (Hash lecture · Hash_Function 2026).
 *
 * Mind map chapter: root > topic > subtopic > point. Only `note` fields
 * are prose (short, italic); everything else is short points, tables and
 * code. Sources: the Hash lecture slides (Hash_Function 2026). The
 * size-125 exercise is reproduced as printed, with its printing slips
 * flagged; the C snippet is written for DSA 2.0 following the 701-slot
 * table example (modulo hash plus forward walk).
 */
const chapter: ChapterData = {
  meta: {
    slug: "13-hashing",
    number: 13,
    title: "Hashing",
    subtitle: "Mind map · Hash lecture",
    kind: "topic",
    words: 740,
    minutes: 6,
  },
  blocks: [
    {
      type: "paragraph",
      html: "<i>Explore the map: tap the <b>&lt;</b> buttons to fold branches, drag to pan, scroll or pinch to zoom, and tap any node to open its side panel with notes, live players, calculators and code.</i>",
    },
    {
      type: "mindmap",
      alt: "Hashing mind map: the one-probe motivation for O(1) search, the hash table structure of array plus mapping, randomizing keys with the SSAN mod 47 example and words to numbers, the division-remainder method with the size 125 exercise, collisions and synonyms, the 701-slot table with insert, forward-walk collision handling, search and delete, and hash function properties such as fixed length output and message digest",
      hint: "Tap a node to open its details",
      root: {
        id: "hashing",
        label: "Hashing",
        panel: {
          note: "Hashing maps a key straight to a table position, so searching needs just one probe: O(1).",
          points: [
            "<b>Hashing</b>: mapping a key value to a position in a table",
            "<b>Hash function</b>: maps key values to positions",
            "<b>Hash table</b>: the array that holds the records",
            "Searching runs in <b>O(1)</b> regardless of the table size",
          ],
          complexity: {
            head: ["Operation", "Average", "Worst (all synonyms)"],
            rows: [
              ["Search", "O(1)", "O(n)"],
              ["Insert", "O(1)", "O(n)"],
              ["Delete", "O(1)", "O(n)"],
              ["Same ops in trees", "O(log₂n)", "O(log₂n)"],
            ],
            caption: "Hash vs trees",
          },
          quiz: [
            {
              q: "A hash function is a function which, when given a key:",
              options: [
                "sorts the key",
                "generates an address in the table",
                "deletes the key",
                "duplicates the key",
              ],
              answer: 1,
              why: "The generated hash value is used as the index into the hash table for that item.",
            },
            {
              q: "Keys that hash to the same table location are called:",
              options: ["duplicates", "clones", "synonyms", "digests"],
              answer: 2,
              why: "The situation is a collision; the elements hashing to that location are synonyms.",
            },
          ],
        },
        children: [
          {
            id: "hash-why",
            label: "Why hash",
            panel: {
              note: "Searching an unsorted array may mean examining every element; knowing the index in advance means one probe.",
            },
            children: [
              {
                id: "hash-why-problem",
                label: "the search problem",
                panel: {
                  points: [
                    "The problem at hand is to <b>speed up searching</b>",
                    "If the array is <b>not sorted</b>, the search might require examining <b>each and all elements</b>",
                  ],
                },
              },
              {
                id: "hash-why-index",
                label: "know the index",
                panel: {
                  points: [
                    "Search even faster if we know <b>in advance the index</b> at which the value is located",
                    "Search reduces to just <b>ONE PROBE</b>: constant runtime <b>O(1)</b>",
                  ],
                },
              },
              {
                id: "hash-why-fn",
                label: "the magic function",
                panel: {
                  points: [
                    "With this magic function, the search is done in <b>one probe</b>",
                    "Such a function is called a <b>hash function</b>",
                    "Given a key, it <b>generates an address</b> in the table",
                  ],
                },
              },
              {
                id: "hash-why-fast",
                label: "very very fast",
                panel: {
                  points: [
                    "Very VERY fast way to <b>build and access tables</b>",
                    "Provides nearly <b>O(1)</b> performance",
                    "Significantly faster than trees, which are <b>O(log₂n)</b>",
                  ],
                },
              },
            ],
          },
          {
            id: "hash-structure",
            label: "Table & function",
            panel: {
              note: "A hash table has two parts: the array of records and the hash function mapping keys into it.",
            },
            children: [
              {
                id: "hash-structure-parts",
                label: "two parts",
                panel: {
                  points: [
                    "<b>An array</b>: the hash table itself",
                    "<b>A mapping</b>: the hash function",
                    "The hash function maps keys into <b>hash values</b>",
                  ],
                },
              },
              {
                id: "hash-structure-keys",
                label: "items need keys",
                panel: {
                  points: [
                    "Items stored in a hash table <b>must have keys</b>",
                    "The hash function maps the key of an item to a hash value",
                    "That hash value is used as the <b>index</b> into the hash table for that item",
                  ],
                },
              },
              {
                id: "hash-structure-def",
                label: "the three definitions",
                panel: {
                  points: [
                    "<b>Hashing</b>: the process of mapping a key value to a position in a table",
                    "<b>Hash function</b>: maps key values to positions",
                    "<b>Hash table</b>: the array that holds the records",
                  ],
                },
              },
              {
                id: "hash-structure-trade",
                label: "the trade-offs",
                panel: {
                  points: [
                    "Similar to arrays: <b>a disadvantage</b>",
                    "Need some idea <b>how many items</b> will populate the table, so the table size can be determined",
                    "Quite difficult (makes no sense) to <b>access sequentially</b>",
                    "But you know the size of the table, and hence the size of your database",
                  ],
                },
                children: [
                  { id: "hash-structure-trade-size", label: "estimate the size first" },
                  { id: "hash-structure-trade-seq", label: "no sequential access" },
                ],
              },
            ],
          },
          {
            id: "hash-random",
            label: "Randomizing keys",
            panel: {
              note: "Hashing is often called randomizing: a wide range of input values is mapped into the range of array values.",
            },
            children: [
              {
                id: "hash-random-range",
                label: "range into range",
                panel: {
                  points: [
                    "A range of <b>input values</b>: state names, account numbers, String values, and so on",
                    "Mapped into a <b>range of array values</b>",
                  ],
                },
              },
              {
                id: "hash-random-ssan",
                label: "SSAN example",
                panel: {
                  points: [
                    "Person objects with an <b>SSAN</b> attribute",
                    "Take the <b>last four digits</b>, like 1234",
                    "Divide (mod) by a prime number, say <b>47</b>",
                    "ALL objects hash to values <b>between 0 and 46</b>",
                  ],
                  calc: { kind: "hashMod", hint: "1234 mod 47 = 12. Try table size 47 (prime) versus 46 and watch synonyms appear" },
                },
              },
              {
                id: "hash-random-existing",
                label: "ExistingKey exception",
                panel: {
                  points: [
                    "Sometimes an attribute can be used <b>directly as an index</b>, without invoking a hashing function",
                    "Examples: an <b>employee number</b> in a record, or an experiment number in a laboratory",
                    "The index equals the key value: we do not actually hash",
                  ],
                },
              },
              {
                id: "hash-random-words",
                label: "words to numbers",
                panel: {
                  points: [
                    "Translate letters to numbers: a=1, b=2, and so on up to s=19, t=20",
                    "Add the total for the word, then store at that location",
                  ],
                  examples: [
                    '"cats" = 3+1+20+19 = 43, so "cats" is stored in location 43',
                    "Unfortunately many other words might also hash to 43: they are called synonyms",
                  ],
                },
              },
            ],
          },
          {
            id: "hash-division",
            label: "Division-remainder method",
            panel: {
              note: "The classic hashing function divides the key by the array size and keeps the remainder as the index.",
              mistakes: [
                "Not choosing the table size wisely: prime sizes like 47 or 701 spread keys and avoid synonym clusters",
              ],
            },
            children: [
              {
                id: "hash-division-formula",
                label: "the formula",
                panel: {
                  points: [
                    "<code>Arrayindex = someNumber % arraySize</code>",
                    "The <b>classic example</b> of a hashing function",
                    "Called the <b>Division-Remainder Method</b>",
                  ],
                },
              },
              {
                id: "hash-division-range",
                label: "result range",
                panel: {
                  points: [
                    "Any integer mod arraySize gives an <b>Arrayindex range of 0 to arraySize−1</b>",
                    "5280 (the number of feet in a mile) mod 51 yields a number between 0 and 50",
                    "Any number mod 51 yields a number between 0 and 50. Period!",
                    "Donald Knuth: a very large number of hashing functions are available",
                  ],
                  complexity: {
                    head: ["Table size m", "Index range"],
                    rows: [
                      ["47", "0 to 46"],
                      ["51", "0 to 50"],
                      ["125", "0 to 124"],
                      ["701", "0 to 700"],
                    ],
                    caption: "mod m always lands in range",
                  },
                },
              },
              {
                id: "hash-division-125",
                label: "size 125 exercise",
                panel: {
                  examples: [
                    "42000: QUOT 16, REM 0, index 0",
                    "42200: QUOT 17, REM 75, index 75",
                    "42220 (printed 42200 again): QUOT 17, REM 95, index 95",
                    "42249: QUOT 17, REM 124, index 124",
                    "ALL KEY-TO-ADDRESS TRANSFORMATIONS SEEM TO HASH TO ADDRESSES BETWEEN 1 AND 125",
                  ],
                  mistakes: [
                    "The printed QUOT figures (16, 17) do not match division by 125 (336, 337); the remainders and indices are the correct ones",
                  ],
                },
              },
              {
                id: "hash-division-punch",
                label: "the collision punchline",
                panel: {
                  points: [
                    "BUT: consider the keys <b>42125, 42250, 42375, ...</b>: ALL HASH TO THE SAME ADDRESS (index 0)",
                    "And 40001, 42126, 42151 (as printed) ALL HASH TO 1",
                    "We may have <b>MANY keys</b> that hash to the same address: those inputs are synonyms",
                    "Why: a <b>large range of input numbers</b> mapping into much <b>smaller target array sizes</b>",
                    "This is the <b>price we pay to save space</b>",
                  ],
                  mistakes: [
                    "As printed, 42151 mod 125 is 26: the synonym that hashes to 1 is 42251 (42126 + 125)",
                  ],
                },
              },
            ],
          },
          {
            id: "hash-coll",
            label: "Collisions & synonyms",
            panel: {
              note: "A collision happens when keys hash to the same location, and only one object can occupy a spot.",
              mistakes: [
                "Thinking collisions mean a broken hash function: with a huge key range and a small table they are unavoidable",
              ],
            },
            children: [
              {
                id: "hash-coll-def",
                label: "collision defined",
                panel: {
                  points: [
                    "<b>Collision</b>: when one or more keys hash to the <b>same hash table location</b>",
                    "The elements (objects, records, ...) that hash to this location are called <b>synonyms</b>",
                  ],
                },
              },
              {
                id: "hash-coll-notone",
                label: "not one-to-one",
                panel: {
                  points: [
                    "Practical considerations require mapping key values, <b>including synonyms</b>, into locations that may <b>NOT be one-to-one</b>",
                  ],
                },
              },
              {
                id: "hash-coll-one",
                label: "one object per spot",
                panel: {
                  points: [
                    "Only <b>one object</b> can occupy a single location",
                  ],
                },
                children: [
                  {
                    id: "hash-coll-price",
                    label: "price of saving space",
                    panel: {
                      points: [
                        "A large input range squeezed into a small table guarantees collisions",
                        "Saving space costs us synonyms",
                      ],
                    },
                  },
                ],
              },
            ],
          },
          {
            id: "hash-ops",
            label: "Table operations",
            panel: {
              note: "The 701-slot example table shows insert, search and delete, each walking forward when collisions happen.",
            },
            children: [
              {
                id: "hash-ops-table",
                label: "the 701 example",
                panel: {
                  points: [
                    "Simplest hash table: an <b>array of records</b>, 701 records",
                    "Each record has a key field <code>Number</code>, a long integer",
                    "Occupied slots: [1] 281942902, [2] 233667136, [4] 506643548, [5] 155778322",
                  ],
                },
              },
              {
                id: "hash-ops-insert",
                label: "insert a record",
                panel: {
                  points: [
                    "Compute the <b>index = hash value of the key</b>",
                    "Typical way: <code>(Number mod 701)</code>",
                  ],
                  examples: ["What is (580625685 mod 701)? It is 3, so record 580625685 is placed at [3]"],
                },
              },
              {
                id: "hash-ops-walk",
                label: "collision walk",
                panel: {
                  points: [
                    "New record 701466868 has hash value <b>2</b>: a collision, there is already another valid record at [2]",
                    "<b>Move forward</b> until you find an empty spot",
                    "The new record goes in the empty spot",
                  ],
                },
                children: [
                  {
                    id: "hash-ops-walk-name",
                    label: "aka linear probing",
                    panel: {
                      points: [
                        "Other texts call this forward walk <b>linear probing</b> (the name is beyond the slide wording)",
                      ],
                    },
                  },
                ],
              },
              {
                id: "hash-ops-search",
                label: "search the table",
                panel: {
                  points: [
                    "Calculate the <b>hash value</b>",
                    "Check that location of the array for the key",
                    "Keep moving forward until you <b>find the key</b>, or you <b>reach an empty spot</b>",
                    "When the item is found, the information can be copied to the necessary location",
                  ],
                  examples: [
                    "[2] is 233667136: Not me",
                    "[3]: Not me. The next slot: Yes!",
                    "Quiz slide: where would you be placed in this table, if there is no collision? Use your favourite number",
                  ],
                },
              },
              {
                id: "hash-ops-delete",
                label: "delete a record",
                panel: {
                  points: [
                    "Records may also be deleted from a hash table",
                    "The location must <b>not</b> be left as an ordinary empty spot: that could interfere with searches",
                    "Mark it in some <b>special way</b>, so a search can tell the spot used to have something in it",
                  ],
                  mistakes: [
                    "Forgetting the delete marker: a plain empty slot stops searches for synonyms placed beyond it",
                  ],
                },
              },
              {
                id: "hash-ops-code",
                label: "C code",
                panel: {
                  code: {
                    title: "Hash table with forward walk (701 example)",
                    file: "hashtable.c",
                    lines: [
                      "#define EMPTY -1",
                      "#define DELETED -2",
                      "#define SIZE 701",
                      "",
                      "int table[SIZE];",
                      "",
                      "void initTable(void) {",
                      "  int i;",
                      "  for (i = 0; i < SIZE; i++)",
                      "    table[i] = EMPTY;",
                      "}",
                      "",
                      "int hash(int key) {",
                      "  return key % SIZE;",
                      "}",
                      "",
                      "void insert(int key) {",
                      "  int idx = hash(key);",
                      "  while (table[idx] != EMPTY && table[idx] != DELETED)",
                      "    idx = (idx + 1) % SIZE;",
                      "  table[idx] = key;",
                      "}",
                      "",
                      "int search(int key) {",
                      "  int idx = hash(key);",
                      "  while (table[idx] != EMPTY) {",
                      "    if (table[idx] == key)",
                      "      return idx;",
                      "    idx = (idx + 1) % SIZE;",
                      "  }",
                      "  return -1;",
                      "}",
                      "",
                      "void deleteKey(int key) {",
                      "  int idx = search(key);",
                      "  if (idx != -1)",
                      "    table[idx] = DELETED;",
                      "}",
                    ],
                    steps: [
                      { line: 10, note: "Every slot starts EMPTY: the sentinel −1 means never used." },
                      { line: 14, note: "Division-remainder hash: key % 701 gives 0 to 700." },
                      { line: 18, note: "Home slot for the key, from the hash function." },
                      { line: 20, note: "Collision: walk forward, wrapping around the table." },
                      { line: 21, note: "The record goes in the first free spot." },
                      { line: 26, note: "Search walks forward and stops only at a truly empty spot." },
                      { line: 28, note: "Key match found: hand back the index." },
                      { line: 37, note: "Delete marks the slot DELETED so searches keep walking past it." },
                    ],
                  },
                  mistakes: [
                    "Sentinels only work for keys that can never be −1 or −2, like the positive Number keys",
                    "insert never stops when the table is completely full: real code also counts occupied slots",
                  ],
                },
              },
              {
                id: "hash-ops-try",
                label: "try it live",
                panel: {
                  viz: { kind: "hash", caption: "Insert, search and delete: collisions walk forward, and deleted slots stay specially marked" },
                },
              },
            ],
          },
          {
            id: "hash-fn",
            label: "Hash function properties",
            panel: {
              note: "A hash function converts numerical input of arbitrary length into a compressed value of fixed length.",
            },
            children: [
              {
                id: "hash-fn-where",
                label: "where they appear",
                panel: {
                  points: [
                    "Extremely useful: appear in almost all <b>information security</b> applications",
                    "A <b>mathematical function</b> that converts a numerical input value into another compressed numerical value",
                  ],
                },
              },
              {
                id: "hash-fn-fixed",
                label: "fixed length output",
                panel: {
                  points: [
                    "Input is of <b>arbitrary length</b>, but the output is always of <b>fixed length</b>",
                    "Values returned by a hash function are called <b>message digest</b> or simply <b>hash values</b>",
                  ],
                },
              },
              {
                id: "hash-fn-digest",
                label: "digest & compression",
                panel: {
                  points: [
                    "Converting arbitrary length input to fixed length output is called <b>hashing the data</b>",
                    "The hash is much smaller than the input: hence <b>compression functions</b>",
                    "The output is also called a <b>digest</b>",
                  ],
                },
              },
              {
                id: "hash-fn-speed",
                label: "computational efficiency",
                panel: {
                  points: [
                    "For any hash function h with input x, computing <b>h(x) is a fast operation</b>",
                    "Computationally, hash functions are <b>much faster than symmetric encryption</b>",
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
      title: "Chapter 13 quiz: Hashing",
      count: 6,
      quizSlug: "13-hashing",
    },
  ],
};

export default chapter;
