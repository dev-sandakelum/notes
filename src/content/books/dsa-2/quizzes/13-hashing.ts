import type { QuizData } from "@/content/types";

const quiz: QuizData = {
  slug: "13-hashing",
  title: "Chapter 13 quiz: Hashing",
  questions: [
    {
      prompt: "Hashing is the process of:",
      options: [
        "sorting keys into buckets",
        "mapping a key value to a position in a table",
        "linking records into a chain",
        "compressing files on disk",
      ],
      answer: 1,
      explanation:
        "The hash function maps key values to positions, and the hash table is the array that holds the records. Search then runs in O(1) regardless of table size.",
    },
    {
      prompt: "Any integer mod 51 yields an index between:",
      options: ["1 and 51", "0 and 51", "0 and 50", "1 and 50"],
      answer: 2,
      explanation:
        "Any number mod arraySize lands in 0 to arraySize−1. 5280 mod 51 yields a number between 0 and 50. Period!",
    },
    {
      prompt: "With table size 125, the key 42200 hashes to index:",
      options: ["17", "75", "0", "336"],
      answer: 1,
      explanation:
        "42200 = 125 × 337 + 75, so the remainder 75 is the index. Beware the neighbours: 42125, 42250 and 42375 all hash to 0.",
    },
    {
      prompt: "When one or more keys hash to the same location, the keys are called:",
      options: ["duplicates", "synonyms", "digests", "probes"],
      answer: 1,
      explanation:
        "The situation itself is a collision; the elements that hash to that location are synonyms.",
    },
    {
      prompt:
        "Record 701466868 collides while being inserted into the 701-slot table. The lecture's fix is to:",
      options: [
        "overwrite the existing record",
        "double the table size",
        "move forward until an empty spot is found",
        "hash the key a second time",
      ],
      answer: 2,
      explanation:
        "701466868 mod 701 = 2 and [2] already holds a valid record, so the new record walks forward and goes in the first empty spot.",
    },
    {
      prompt: "Deleting a record from a hash table must leave the slot:",
      options: [
        "plainly empty",
        "marked in some special way",
        "filled with zeroes",
        "swapped with the last record",
      ],
      answer: 1,
      explanation:
        "An ordinary empty spot would make searches stop too early. The special marker tells a search that the spot used to have something in it.",
    },
  ],
};

export default quiz;
