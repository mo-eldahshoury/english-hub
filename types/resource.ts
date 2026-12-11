export const RESOURCE_TYPES = ["pdf", "exam", "quiz", "assignment", "conversation", "paragraph", "story"] as const;
export type ResourceType = (typeof RESOURCE_TYPES)[number];
export type GradeSlug = `grade-${1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9}`;
export const TERMS = [1, 2] as const;
export type Term = (typeof TERMS)[number];

export interface QuizQuestion { question: string; options: string[]; answer: number }

export interface Resource {
  id: string;
  grade: GradeSlug;
  term: Term;
  type: ResourceType;
  title: string;
  content: string | null;
  questions: QuizQuestion[] | null;
  file_url: string | null;
  file_path: string | null;
  created_at: string;
}
export type NewResource = Pick<Resource, "grade" | "term" | "type" | "title" | "content" | "questions">;
