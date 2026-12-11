import type { Resource } from "@/types/resource";

const base = { content: null, questions: null, file_url: null, file_path: null, created_at: "2026-01-01" };
export const mockResources: Resource[] = [
  { ...base, id: "m1", grade: "grade-1", term: 1, type: "conversation", title: "Greetings", content: "Sara: Hello! What's your name?\nOmar: My name is Omar. Nice to meet you." },
  { ...base, id: "m2", grade: "grade-4", term: 1, type: "paragraph", title: "My School", content: "My school is big and clean. I like my teachers and my friends." },
  { ...base, id: "m5", grade: "grade-4", term: 2, type: "story", title: "The Brave Cat", content: "A small cat climbed a tall tree to save a bird." },
  { ...base, id: "m3", grade: "grade-7", term: 1, type: "story", title: "The Lost Key", content: "Mona lost her key on the way home. A kind neighbour found it near the gate." },
  { ...base, id: "m4", grade: "grade-7", term: 2, type: "quiz", title: "Present Simple", questions: [
    { question: "She ___ to school every day.", options: ["go", "goes", "going", "gone"], answer: 1 },
    { question: "They ___ football on Fridays.", options: ["play", "plays", "playing", "to play"], answer: 0 },
    { question: "___ he like apples?", options: ["Do", "Is", "Does", "Are"], answer: 2 },
  ] },
];
