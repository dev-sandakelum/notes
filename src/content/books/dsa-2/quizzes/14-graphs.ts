import type { QuizData } from "@/content/types";

const quiz: QuizData = {
  slug: "14-graphs",
  title: "Chapter 14 quiz: Graphs",
  questions: [
    {
      prompt: "Which statement about trees and graphs is correct?",
      options: [
        "A graph is a special kind of tree",
        "A tree is a special kind of graph",
        "Trees and graphs are unrelated",
        "Every graph is a tree",
      ],
      answer: 1,
      explanation:
        "Graphs are the more general structure; a tree is a graph with extra restrictions, so every tree is a graph but not vice versa.",
    },
    {
      prompt: "In a directed graph, the degree of a vertex equals:",
      options: [
        "in-degree minus out-degree",
        "out-degree only",
        "in-degree plus out-degree",
        "the total number of vertices",
      ],
      answer: 2,
      explanation:
        "Degree = in-degree + out-degree: count the edges entering, then the edges leaving, and add them.",
    },
    {
      prompt: "DFS uses which data structure, with maximum size equal to the total number of vertices?",
      options: ["Queue", "Stack", "Heap", "Hash table"],
      answer: 1,
      explanation:
        "DFS pushes and pops vertices with a stack; BFS is the technique that uses a queue.",
    },
    {
      prompt: "The adjacency matrix of a graph with V vertices has size:",
      options: ["V×E", "E×E", "V+E", "V×V"],
      answer: 3,
      explanation:
        "Rows and columns are both vertices, so the matrix is V×V; the V×E grid is the incidence matrix.",
    },
    {
      prompt: "In an incidence matrix, an edge connected as an incoming edge to a vertex is marked:",
      options: ["0", "1", "2", "−1"],
      answer: 3,
      explanation:
        "0 means the edge is not connected to the vertex, 1 marks an outgoing edge and −1 marks an incoming edge.",
    },
    {
      prompt:
        "A complete undirected graph with n = 3 nodes can have at most how many spanning trees?",
      options: ["1", "2", "3", "9"],
      answer: 2,
      explanation:
        "The maximum is n^(n−2) spanning trees, so 3^(3−2) = 3, exactly as in the lecture example.",
    },
  ],
};

export default quiz;
