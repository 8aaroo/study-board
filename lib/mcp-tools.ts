import { safeLoadBoard, type BoardData } from "./board";
import { revision } from "./revision";

const TZ = "Europe/London";
const day = (iso: string) => new Intl.DateTimeFormat("en-CA", { timeZone: TZ }).format(new Date(iso));
const when = (iso: string) =>
  new Intl.DateTimeFormat("en-GB", { timeZone: TZ, weekday: "short", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }).format(new Date(iso));
const within = (iso: string, days: number) => {
  const t = new Date(iso).getTime();
  return t >= Date.now() - 86400000 && t <= Date.now() + days * 86400000;
};

type Tool = {
  name: string; description: string;
  inputSchema: { type: "object"; properties: Record<string, unknown>; required?: string[] };
  run: (args: Record<string, unknown>, data: BoardData) => unknown;
};

const deadlines = (d: BoardData, days: number) =>
  d.deadlines.filter((x) => within(x.due, days)).map((x) => ({
    title: x.title, module: x.course, due: when(x.due), start_by: when(x.startBy),
    book_office_hours_by: x.bookOfficeHours.map(when), link: x.url, instructions: x.instructions,
  }));
const classes = (d: BoardData, days: number) =>
  d.seminars.filter((s) => within(s.start, days)).map((s) => ({ what: s.title, start: when(s.start), end: when(s.end), where: s.location, detail: s.detail || undefined }));

export const tools: Tool[] = [
  {
    name: "today_plan",
    description: "Today's plan from the student's Study Board: today's classes, coursework to start, office hours to book, and deadlines in the next 7 days.",
    inputSchema: { type: "object", properties: {} },
    run: (_a, d) => {
      const today = day(new Date().toISOString());
      return {
        date: today, study_days: d.studyDays,
        classes_today: d.seminars.filter((s) => day(s.start) === today).map((s) => ({ what: s.title, start: when(s.start), end: when(s.end), where: s.location })),
        start_now: d.deadlines.filter((x) => new Date(x.startBy).getTime() <= Date.now() + 2 * 86400000 && within(x.due, 60)).map((x) => ({ title: x.title, module: x.course, due: when(x.due) })),
        book_office_hours: d.deadlines.filter((x) => x.bookOfficeHours.some((b) => Math.abs(new Date(b).getTime() - Date.now()) < 3 * 86400000)).map((x) => ({ module: x.course, for: x.title })),
        due_next_7_days: deadlines(d, 7).map(({ title, module, due }) => ({ title, module, due })),
        problems: d.errors,
      };
    },
  },
  {
    name: "deadlines",
    description: "Upcoming coursework deadlines from UCL Moodle with start-by dates, office-hours booking dates and instructions.",
    inputSchema: { type: "object", properties: { days_ahead: { type: "number", description: "How many days ahead to include (default 60)" } } },
    run: (a, d) => deadlines(d, Number(a.days_ahead ?? 60)),
  },
  {
    name: "timetable",
    description: "Lectures, workshops, tutorials and other classes from the student's UCL timetable.",
    inputSchema: { type: "object", properties: { days_ahead: { type: "number", description: "How many days ahead (default 7, max 14)" } } },
    run: (a, d) => classes(d, Math.min(14, Number(a.days_ahead ?? 7))),
  },
  {
    name: "readings",
    description: "Readings and resources added to Moodle in the last two weeks, with their instructions.",
    inputSchema: { type: "object", properties: { module: { type: "string", description: "Optional module code filter, e.g. ENGF0003" } } },
    run: (a, d) => d.readings.filter((r) => !a.module || r.course.toLowerCase().includes(String(a.module).toLowerCase()))
      .map((r) => ({ module: r.course, week: r.section, name: r.name, added: when(r.updated), instructions: r.instructions, link: r.url })),
  },
  {
    name: "marks",
    description: "Marks released in Moodle so far, per module.",
    inputSchema: { type: "object", properties: {} },
    run: (_a, d) => ({ marks: d.grades, note: "Unweighted. A First at UCL is 70%+; official classification is in Portico." }),
  },
  {
    name: "revision",
    description: "Revision notes made from lecture slides: weekly summaries, key ideas, flashcards, seminar questions with model answers and quizzes. Call without arguments to list weeks; pass id to get one week in full. Use it to quiz the student.",
    inputSchema: { type: "object", properties: { id: { type: "string", description: "Week id from the list" }, module: { type: "string", description: "Optional module code filter" } } },
    run: (a) => {
      if (a.id) return revision.find((w) => w.id === a.id) ?? { error: "No week with that id" };
      return revision.filter((w) => !a.module || w.course.toLowerCase().includes(String(a.module).toLowerCase()))
        .map((w) => ({ id: w.id, module: w.course, week: w.week, title: w.title }));
    },
  },
];

export async function runTool(name: string, args: Record<string, unknown>) {
  const tool = tools.find((t) => t.name === name);
  if (!tool) throw new Error(`Unknown tool ${name}`);
  const data = name === "revision" ? ({} as BoardData) : await safeLoadBoard();
  return tool.run(args ?? {}, data);
}
