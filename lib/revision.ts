import raw from "@/data/revision.json";

// Revision notes are written by the daily Claude task from your Moodle slides and
// committed to data/revision.json; each commit redeploys the board.
export type RevisionWeek = {
  id: string;            // e.g. "ENGF0003-week-7"
  course: string;        // module code
  week: string;          // Moodle section name
  title: string;
  summary: string[];     // 3 lines
  keyIdeas: string[];
  flashcards: { term: string; definition: string }[];
  seminarQuestions: { question: string; modelAnswer: string }[];
  quiz: { question: string; options: string[]; answer: number; why: string }[];
  sources: string[];     // slide file names
  created: string;       // ISO date
};

export const revision: RevisionWeek[] = (raw as RevisionWeek[]).slice().sort(
  (a, b) => a.course.localeCompare(b.course) || a.id.localeCompare(b.id, undefined, { numeric: true }),
);
