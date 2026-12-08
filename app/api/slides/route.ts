import { NextResponse } from "next/server";
import { moodle } from "@/lib/moodle";

export const dynamic = "force-dynamic";

const SLIDE = /\.(pdf|pptx?|docx?)$/i;

// Lecture and seminar files per course and week. Downloads go through /api/file,
// so the Moodle key never leaves the server.
export async function GET() {
  if (!process.env.MOODLE_TOKEN?.trim()) return NextResponse.json({ error: "MOODLE_TOKEN not set" }, { status: 503 });
  const site = await moodle.siteInfo();
  const now = Date.now();
  const courses = (await moodle.courses(site.userid)).filter(
    (c) => !c.hidden && (!c.enddate || c.enddate * 1000 > now - 30 * 86400000),
  );
  const out = [];
  for (const c of courses) {
    let sections;
    try { sections = await moodle.contents(c.id); } catch { continue; }
    for (const [i, s] of sections.entries()) {
      const files = s.modules.flatMap((m) =>
        (m.contents ?? [])
          .filter((f) => f.type === "file" && f.fileurl && SLIDE.test(f.filename))
          .map((f) => ({
            module: m.name, filename: f.filename, size: f.filesize ?? 0,
            modified: new Date((f.timemodified ?? 0) * 1000).toISOString(),
            download: `/api/file?u=${encodeURIComponent(f.fileurl!)}`,
          })),
      );
      if (files.length) out.push({ course: c.shortname, courseName: c.fullname, sectionIndex: i, section: s.name, files });
    }
  }
  return NextResponse.json({ sections: out }, { headers: { "Cache-Control": "no-store" } });
}
