import type { CinemaId, Screening } from "@/lib/types";
import { romeToIso } from "@/lib/time";
import { cleanTitle } from "./_text";

/**
 * cinenauta.it (Arcobaleno Film Center and Ducale, Milano): the home page embeds the whole Webtic
 * programme as `<script>const DATA={"updated_at": …, "cinemas": [{ "local_id": "5066", "name":
 * "ARCOBALENO MILANO", "events": [...] }]}`. Each event has `title`, `director`, `poster`,
 * `webtic_url`, `type`, `properties` and `days[].performances[].start` ("2026-12-09T17:00:00", Rome
 * local time). Weeks ahead, unlike Movieplayer's today-only page. "(O.V.) Fjord" is the original
 * version; live viewings (`type` "PROIEZIONI IN LOCALI CINEMA DIVERSE DA SPETTACOLO") are events.
 */
interface Perf {
  start: string;
}
interface Event {
  title: string;
  original_title?: string;
  year?: string;
  director?: string;
  poster?: string;
  webtic_url?: string;
  type?: string;
  properties?: string[];
  days?: { date: string; performances: Perf[] }[];
}
interface Data {
  cinemas: { local_id: string; name: string; events: Event[] }[];
}

/** The `const DATA={…}` object: JSON from the first brace to its matching one, strings respected. */
export function extractData(html: string): Data {
  const at = html.indexOf("const DATA=");
  if (at < 0) throw new Error("cinenauta: DATA non trovato");
  const start = html.indexOf("{", at);
  let depth = 0;
  let inString = false;
  for (let i = start; i < html.length; i++) {
    const ch = html[i];
    if (inString) {
      if (ch === "\\") i++;
      else if (ch === '"') inString = false;
    } else if (ch === '"') inString = true;
    else if (ch === "{") depth++;
    else if (ch === "}" && --depth === 0) return JSON.parse(html.slice(start, i + 1)) as Data;
  }
  throw new Error("cinenauta: DATA non chiuso");
}

export function parse(html: string, localId: string, cinemaId: CinemaId, pageUrl: string): Screening[] {
  const room = extractData(html).cinemas.find((c) => c.local_id === localId);
  if (!room) throw new Error(`cinenauta: sala ${localId} assente`);
  const out: Screening[] = [];
  for (const e of room.events) {
    const ov = /^\s*\(o\.?\s?v\.?\)\s*/i.test(e.title);
    const printed = e.title.replace(/^\s*\([^)]*\)\s*/, "").replace(/\s+4k$/i, "");
    const { title, vo, special } = cleanTitle(printed);
    if (!title) continue;
    const live = /DIVERSE DA SPETTACOLO/i.test(e.type ?? "") || (e.properties ?? []).includes("LIVE");
    for (const d of e.days ?? []) {
      for (const p of d.performances) {
        const m = p.start.match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/);
        if (!m) continue;
        out.push({
          cinemaId,
          title,
          startsAt: romeToIso(Number(m[1]), Number(m[2]), Number(m[3]), Number(m[4]), Number(m[5])),
          vo: vo || ov,
          special: special || live,
          url: e.webtic_url || pageUrl,
          poster: e.poster || undefined,
          director: e.director || undefined,
          originalTitle: e.original_title || undefined,
          year: Number(e.year) || undefined,
        });
      }
    }
  }
  return out;
}
