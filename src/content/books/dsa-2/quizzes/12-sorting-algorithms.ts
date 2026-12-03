import type { QuizData } from "@/content/types";

const quiz: QuizData = {
  slug: "12-sorting-algorithms",
  title: "Chapter 12 quiz: Sorting algorithms",
  questions: [
    {
      prompt: "How does bubble sort know the list is sorted?",
      options: [
        "The largest value reaches the end",
        "One whole pass completes without any swap",
        "The pass counter reaches n",
        "All values are unique",
      ],
      answer: 1,
      explanation:
        "Passes are repeated until no swaps are needed; that one whole clean pass is the only proof the algorithm has.",
    },
    {
      prompt: "Selection sort on 6 elements makes at most how many swaps?",
      options: ["15", "6", "5", "30"],
      answer: 2,
      explanation:
        "One exchange per position, so 5 swaps. Comparisons are still 5+4+3+2+1 = 15, which is why it stays O(n²) but runs faster than bubble sort.",
    },
    {
      prompt: "Which statement about merge sort is FALSE?",
      options: [
        "It involves recursion",
        "It requires an additional array in memory",
        "It is much more efficient than bubble sort and selection sort",
        "It sorts in-place with O(1) extra memory",
      ],
      answer: 3,
      explanation:
        "Merge sort needs the workspace array: halves are merged into temp and copied back. Efficiency is O(N·logN).",
    },
    {
      prompt: "The three divide-and-conquer steps, in order, are:",
      options: [
        "Recur, divide, conquer",
        "Divide, recur, conquer",
        "Conquer, divide, recur",
        "Divide, conquer, recur",
      ],
      answer: 1,
      explanation:
        "Divide the input into disjoint subsets (solve tiny inputs directly), recursively solve the subproblems, then merge the solutions (conquer).",
    },
    {
      prompt: "Quick sort's partition step around pivot p produces:",
      options: [
        "[numbers less than p] [p] [numbers greater than or equal to p]",
        "[sorted half] [p] [unsorted half]",
        "[odd numbers] [p] [even numbers]",
        "[numbers equal to p] [numbers less than p]",
      ],
      answer: 0,
      explanation:
        "Less than p goes to the beginning, greater than or equal to p goes to the end, then each side is quicksorted recursively.",
    },
    {
      prompt:
        "The slide prints quick sort's space complexity as O(n log n). The corrected figure is:",
      options: [
        "O(1) always",
        "O(n) always",
        "O(log n) average, O(n) worst case",
        "O(log n) worst case, O(1) average",
      ],
      answer: 2,
      explanation:
        "The cost is the recursion stack: about log n deep for balanced partitions, n deep in the worst case. Partitioning itself is in-place, so the slide's O(n log n) figure is an erratum.",
    },
  ],
};

export default quiz;
