import { safeLoadBoard } from "@/lib/board";
import Board from "@/components/Board";
import { revision } from "@/lib/revision";

export const dynamic = "force-dynamic";

export default async function Page() {
  const data = await safeLoadBoard();
  return <Board data={data} revision={revision} />;
}
