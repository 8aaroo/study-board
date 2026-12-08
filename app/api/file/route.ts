import { NextRequest, NextResponse } from "next/server";
import { moodleBase } from "@/lib/moodle";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

const PART = 4 * 1024 * 1024; // stay under Vercel's response size limit

// Downloads one Moodle file in 4 MB parts: /api/file?u=<fileurl>&part=0,1,2...
// Response headers say how many parts there are.
export async function GET(req: NextRequest) {
  const token = process.env.MOODLE_TOKEN?.trim();
  const u = req.nextUrl.searchParams.get("u") ?? "";
  const part = Math.max(0, Number(req.nextUrl.searchParams.get("part") ?? 0) | 0);
  const base = moodleBase();
  let url: URL;
  try { url = new URL(u); } catch { return NextResponse.json({ error: "bad url" }, { status: 400 }); }
  if (!token || url.origin !== new URL(base).origin || !/^\/(webservice\/)?pluginfile\.php\//.test(url.pathname)) {
    return NextResponse.json({ error: "not a Moodle file" }, { status: 400 });
  }
  url.pathname = url.pathname.replace(/^\/pluginfile\.php\//, "/webservice/pluginfile.php/");
  url.searchParams.set("token", token);
  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) return NextResponse.json({ error: `Moodle returned ${res.status}` }, { status: 502 });
  const buf = new Uint8Array(await res.arrayBuffer());
  const parts = Math.max(1, Math.ceil(buf.length / PART));
  if (part >= parts) return NextResponse.json({ error: "no such part" }, { status: 416 });
  return new NextResponse(buf.slice(part * PART, (part + 1) * PART), {
    headers: {
      "Content-Type": res.headers.get("content-type") ?? "application/octet-stream",
      "X-Total-Size": String(buf.length), "X-Parts": String(parts), "Cache-Control": "no-store",
    },
  });
}
