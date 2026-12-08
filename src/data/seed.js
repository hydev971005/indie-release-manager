// Seed data: HY-'s real 12-song release plan.
// Sources: workspace/goals/guofeng-chill-trap-song-streaming-release/RELEASE_PLAN.md
// and files/单曲-upload/单曲-metadata.md (verified 2026-12-07/08).
// UPC/ISRC are RouteNote-assigned for the six submitted releases.
// B-group (guofeng) goes Douyin + Qishui Music only — no RouteNote date yet.
// Singles have proposed Friday dates, not yet submitted.

export const STATUSES = ["Mastering", "Cover", "Lyrics", "Submitted", "Live"];

export const STATUS_INFO = {
  Mastering: { label: "Mastering", hint: "Master the mix, strip tags, verify loudness" },
  Cover: { label: "Cover", hint: "Design the 3000×3000 cover art" },
  Lyrics: { label: "Lyrics", hint: "Clean lyrics and set credits" },
  Submitted: { label: "Submitted", hint: "In moderation with the distributor" },
  Live: { label: "Live", hint: "Out on the stores" },
};

export const DISTRIBUTORS = ["RouteNote", "Douyin Music", "Other"];

export const GENRES = [
  "Brazilian Funk",
  "Guofeng Chill Trap",
  "Guofeng Future Bass",
  "Guofeng EDM C-Pop",
  "R&B/Soul",
  "Pop",
  "Contemporary R&B",
  "Cantonese Hip Hop",
  "Jersey Club",
  "Other",
];

function seedRelease(o) {
  return {
    id: o.id,
    title: o.title,
    artist: "HY-",
    distributor: o.distributor,
    releaseDate: o.releaseDate ?? null, // ISO date or null (TBD)
    upc: o.upc ?? "",
    isrc: o.isrc ?? "",
    genre: o.genre,
    language: o.language,
    explicit: !!o.explicit,
    aiDeclared: true, // every seed song is AI-assisted (Suno + human rework)
    isCover: !!o.isCover,
    originalSongwriter: o.originalSongwriter ?? "",
    originalArtist: o.originalArtist ?? "",
    storeNote: o.storeNote ?? "",
    status: o.status,
    notes: o.notes ?? "",
    checks: {}, // { checklist item text: true/false }
  };
}

export const SEED_RELEASES = [
  seedRelease({
    id: "danca-do-verao",
    title: "DANÇA DO VERÃO",
    distributor: "RouteNote",
    releaseDate: "2027-01-22",
    upc: "5064172164965",
    isrc: "GXJ2E2676869",
    genre: "Brazilian Funk",
    language: "Portuguese",
    explicit: true,
    isCover: true,
    originalSongwriter: "Mitchell Hoogerheide",
    originalArtist: "sma$her",
    storeNote:
      "Cover: 9 stores only (Spotify, Deezer, Pandora, iHeartRadio, Nuuday, Anghami, TIDAL, KKBOX, JioSaavn). Excludes US, Canada, Mexico, India, Pakistan — no mechanical licence.",
    status: "Submitted",
    notes:
      "Lead single of Group A. Tens of thousands of Douyin plays and 1,000+ likes before release. Explicit because of “Eita porra!” in the hook.",
  }),
  seedRelease({
    id: "fogo-no-bailao",
    title: "FOGO NO BAILAO",
    distributor: "RouteNote",
    releaseDate: "2027-01-29",
    upc: "5064209790341",
    isrc: "GXJ2E2645379",
    genre: "Brazilian Funk",
    language: "Portuguese",
    status: "Submitted",
    notes: "Group A, second single. Follows DANÇA DO VERÃO.",
  }),
  seedRelease({
    id: "jingzhe",
    title: "驚蟄 (Jingzhe)",
    distributor: "Douyin Music",
    releaseDate: null,
    genre: "Guofeng Chill Trap",
    language: "Mandarin",
    status: "Cover",
    notes:
      "Group B lead. Douyin + Qishui Music only — no international release. Blocked on Taiwan Compatriot Permit + real-name verification. Hook: 「一轉身你已踏碎了迷霧」.",
  }),
  seedRelease({
    id: "luobi-chengshuang",
    title: "落筆成霜 (Luobi Chengshuang)",
    distributor: "Douyin Music",
    releaseDate: null,
    genre: "Guofeng Future Bass",
    language: "Mandarin",
    status: "Cover",
    notes:
      "Group B. Douyin + Qishui Music only. Master v3.1 confirmed — hiss gone. The quality anchor of the guofeng group.",
  }),
  seedRelease({
    id: "gui-yan",
    title: "歸燕 (Gui Yan)",
    distributor: "Douyin Music",
    releaseDate: null,
    genre: "Guofeng EDM C-Pop",
    language: "Mandarin",
    status: "Cover",
    notes:
      "Group B. Douyin + Qishui Music only. Female-duet guofeng song; V2 stem-remix master approved by ear.",
  }),
  seedRelease({
    id: "overtime",
    title: "OVERTIME",
    distributor: "RouteNote",
    releaseDate: "2027-02-12",
    upc: "5064208475362",
    isrc: "GXJ2E2667583",
    genre: "R&B/Soul",
    language: "English",
    status: "Submitted",
    notes:
      "Group C lead. Office double meanings — clocking in at work and at home. Shortest track (2:59), strongest concept.",
  }),
  seedRelease({
    id: "off-the-clock",
    title: "OFF THE CLOCK",
    distributor: "RouteNote",
    releaseDate: "2027-02-19",
    upc: "5064208238684",
    isrc: "GXJ2E2618562",
    genre: "R&B/Soul",
    language: "English",
    status: "Submitted",
    notes: "Group C, sister song to OVERTIME — same world, same story.",
  }),
  seedRelease({
    id: "good-life",
    title: "GOOD LIFE",
    distributor: "RouteNote",
    releaseDate: "2027-02-26",
    upc: "5064209143758",
    isrc: "GXJ2E2633649",
    genre: "Pop",
    language: "English",
    status: "Submitted",
    notes:
      "Group C, second pair lead. Closer-style big drop — built for playlists. Female lead + deep male rap + vocal chops.",
  }),
  seedRelease({
    id: "red-eye",
    title: "RED EYE",
    distributor: "RouteNote",
    releaseDate: "2027-03-05",
    upc: "5064173132086",
    isrc: "GXJ2E2610262",
    genre: "Pop",
    language: "English",
    status: "Submitted",
    notes:
      "Group C closer. Red-eye flight theme, tropical house / future bass drop. AI disclosure was not entered — Smart Review passed with no info field.",
  }),
  seedRelease({
    id: "aegean-wedding-dress",
    title: "愛琴海的婚紗 (Aegean Wedding Dress)",
    distributor: "RouteNote",
    releaseDate: "2027-03-12",
    genre: "Contemporary R&B",
    language: "Mandarin · Korean · English",
    status: "Cover",
    notes:
      "Single. Trilingual R&B ballad — unrequited love at a Santorini wedding. Files prepared; cover not made yet. Proposed date is a Friday.",
  }),
  seedRelease({
    id: "wuchang",
    title: "無常 (Wuchang)",
    distributor: "RouteNote",
    releaseDate: "2027-03-19",
    genre: "Cantonese Hip Hop",
    language: "Cantonese",
    status: "Cover",
    notes:
      "Single. Cantonese hip hop on impermanence and Hong Kong life. Best-engineered master of the twelve by the numbers (LRA 9.2).",
  }),
  seedRelease({
    id: "five-five-five",
    title: "555",
    distributor: "RouteNote",
    releaseDate: "2027-03-26",
    genre: "Jersey Club",
    language: "English · Japanese",
    status: "Mastering",
    notes:
      "Single. Jersey Club × Japanese R&B, late-night drive theme. Master v1.1 (stronger bass cut) decision still pending.",
  }),
];

// Auto-generated checklist items for a release, based on its status and flags.
export function checklistFor(r) {
  const items = [];
  const stage = {
    Mastering: [
      "Master to -14 LUFS / true peak ≤ -1.0 dBTP",
      "Strip Suno tags from the master file",
      "Verify the master MD5 against the release sheet",
    ],
    Cover: [
      "Design a 3000×3000 cover",
      "Check the cover passes Smart Review (size, blur)",
      "Add the artist name HY- to the cover",
    ],
    Lyrics: [
      "Clean the lyrics down to sung content only",
      "Set the lyricist credit",
      "Check the lyrics for profanity before marking Explicit / Clean",
    ],
    Submitted: [
      "Confirm the distributor accepted the submission",
      "Watch the moderation status daily",
      "Prepare store links for release day",
    ],
    Live: [
      "Confirm the live links on every store",
      "Claim Spotify for Artists / Apple Music for Artists",
      "Submit the full lyrics via Musixmatch",
    ],
  };
  // Show the current stage's tasks plus the tasks of every earlier stage
  // that is not done yet — a release never loses work it skipped.
  const idx = STATUSES.indexOf(r.status);
  for (let i = 0; i <= idx; i++) items.push(...stage[STATUSES[i]]);
  if (r.isCover) {
    items.push(
      "Verify the cover declaration (original songwriter + C line)",
      "Confirm store / territory restrictions for the cover",
    );
  }
  if (r.explicit) items.push("Confirm the Explicit marking matches the lyrics");
  if (r.aiDeclared) items.push("Write the AI-assisted disclosure for moderation");
  if (!r.upc) items.push("UPC will be assigned by the distributor");
  if (!r.isrc) items.push("ISRC will be assigned by the distributor");
  return items;
}

export function checklistProgress(r) {
  const items = checklistFor(r);
  const done = items.filter((it) => r.checks[it]).length;
  return { done, total: items.length };
}

export function formatDate(iso) {
  if (!iso) return "TBD";
  const d = new Date(iso + "T00:00:00");
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function daysUntil(iso) {
  if (!iso) return null;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const d = new Date(iso + "T00:00:00");
  return Math.round((d - today) / 86400000);
}

export function newReleaseId(title) {
  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40);
  return `${slug || "release"}-${Date.now().toString(36)}`;
}
