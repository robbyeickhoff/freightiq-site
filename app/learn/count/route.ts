import { getSupabaseConfig } from "@/lib/supabase/config";

// Keep in sync with the database allowlist. No user-provided labels or URLs.
const screens = new Map<string, number>([
  ["setting-up-freightiq", 24], ["using-map-tools", 12], ["create-stop", 14],
  ["build-route", 19], ["import-manifest", 15], ["smart-sequence", 16],
  ["smart-sequence-2", 18], ["navigate-route", 17], ["additional-intel", 21],
  ["locked-personal-intel", 8], ["offline-stop-access", 14], ["operations-board", 16],
  ["driving-alerts", 7], ["restricted-road", 11],
]);

export async function POST(request: Request) {
  const empty = (status: number) => new Response(null, { status });
  if (process.env.LEARN_COUNTS_ENABLED !== "true") return empty(204);
  const origin = request.headers.get("origin");
  if (!origin || !URL.canParse(origin) || new URL(origin).host !== request.headers.get("host") ||
      request.headers.get("sec-fetch-site") !== "same-origin") return empty(403);
  if (request.headers.get("content-type") !== "application/json" ||
      !/^\d{1,3}$/.test(request.headers.get("content-length") ?? "") ||
      Number(request.headers.get("content-length")) > 128) return empty(400);

  const event = await request.json().catch(() => null);
  if (!Array.isArray(event) || event.length !== 3) return empty(400);
  const [lesson, player, point] = event;
  const last = screens.get(lesson);
  // 0 = opened, 2..last = first reach, -1 = completion card.
  if (!last || !Number.isInteger(point) ||
      !(player === "mobile" || player === "desktop") ||
      !(point === 0 || (player === "mobile" &&
        (point === -1 || (point >= 2 && point <= last))))) return empty(400);

  try {
    const { url, key } = getSupabaseConfig();
    // A fresh request with only the public project key. Never forward client headers.
    const result = await fetch(new URL("/rest/v1/rpc/count_lesson_v1", url), {
      method: "POST", redirect: "error", signal: AbortSignal.timeout(3000),
      headers: { apikey: key, "Content-Type": "application/json" },
      body: JSON.stringify({ p_lesson: lesson, p_player: player, p_point: point }),
    });
    return empty(result.ok ? 204 : 503);
  } catch {
    return empty(503);
  }
}
