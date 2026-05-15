import { NextResponse } from "next/server";

// ── Platform usernames / handles ─────────────────────────────────────────────
const LEETCODE_USER = "Deeptanshu6908";
const CF_HANDLE = "Deep6908";
const GFG_USER = "deeptangshu758";
const CODESTUDIO_SOLVED = 0; // No public API — update manually if needed

// ── Last-known fallback (never lets the UI go blank) ─────────────────────────
const FALLBACK = {
  total: 748,
  lcSolved: 549, easy: 223, medium: 285, hard: 41,
  cfSolved: 18,
  gfgSolved: 181,
  csSolved: CODESTUDIO_SOLVED,
  lcRating: 1515,
  activeDays: 211,
};

// ── LeetCode (official GraphQL) ───────────────────────────────────────────────
async function fetchLeetCode() {
  const query = `
    query userStats($username: String!) {
      matchedUser(username: $username) {
        submitStatsGlobal {
          acSubmissionNum { difficulty count }
        }
        userCalendar { totalActiveDays }
      }
      userContestRanking(username: $username) { rating }
    }
  `;
  const res = await fetch("https://leetcode.com/graphql", {
    method: "POST",
    headers: { "Content-Type": "application/json", Referer: "https://leetcode.com" },
    body: JSON.stringify({ query, variables: { username: LEETCODE_USER } }),
    next: { revalidate: 3600 },
  });
  if (!res.ok) throw new Error(`LC ${res.status}`);
  const json = await res.json();
  const user = json?.data?.matchedUser;
  if (!user) throw new Error("LC user not found");
  const acNums: { difficulty: string; count: number }[] =
    user.submitStatsGlobal?.acSubmissionNum ?? [];
  const get = (d: string) => acNums.find((x) => x.difficulty === d)?.count ?? 0;
  return {
    lcSolved: get("All"),
    easy: get("Easy"),
    medium: get("Medium"),
    hard: get("Hard"),
    activeDays: user.userCalendar?.totalActiveDays ?? 0,
    lcRating: Math.round(json?.data?.userContestRanking?.rating ?? 0),
  };
}

// ── CodeForces (official API — count unique accepted problems) ────────────────
async function fetchCodeForces(): Promise<number> {
  const res = await fetch(
    `https://codeforces.com/api/user.status?handle=${CF_HANDLE}&from=1&count=10000`,
    { next: { revalidate: 3600 } }
  );
  if (!res.ok) throw new Error(`CF ${res.status}`);
  const json = await res.json();
  if (json.status !== "OK") throw new Error("CF API error");
  const solved = new Set<string>();
  for (const sub of json.result as { verdict: string; problem: { contestId: number; index: string } }[]) {
    if (sub.verdict === "OK") {
      solved.add(`${sub.problem.contestId}-${sub.problem.index}`);
    }
  }
  return solved.size;
}

// ── GeeksForGeeks (community stats API) ──────────────────────────────────────
async function fetchGFG(): Promise<number> {
  const res = await fetch(
    `https://gfgstatscard.vercel.app/${GFG_USER}?raw=true`,
    { next: { revalidate: 3600 } }
  );
  if (!res.ok) throw new Error(`GFG ${res.status}`);
  const json = await res.json();
  return (json?.total_problems_solved as number) ?? 0;
}

// ── Route handler ─────────────────────────────────────────────────────────────
export async function GET() {
  const [lcResult, cfResult, gfgResult] = await Promise.allSettled([
    fetchLeetCode(),
    fetchCodeForces(),
    fetchGFG(),
  ]);

  const lc = lcResult.status === "fulfilled" ? lcResult.value : null;
  const cf = cfResult.status === "fulfilled" ? cfResult.value : FALLBACK.cfSolved;
  const gfg = gfgResult.status === "fulfilled" ? gfgResult.value : FALLBACK.gfgSolved;

  if (!lc) {
    // LeetCode is the primary source — use full fallback if it fails
    console.warn("[dsa-stats] LeetCode fetch failed, using fallback");
    return NextResponse.json(FALLBACK);
  }

  return NextResponse.json({
    total: lc.lcSolved + cf + gfg + CODESTUDIO_SOLVED,
    lcSolved: lc.lcSolved,
    easy: lc.easy,
    medium: lc.medium,
    hard: lc.hard,
    cfSolved: cf,
    gfgSolved: gfg,
    csSolved: CODESTUDIO_SOLVED,
    lcRating: lc.lcRating,
    activeDays: lc.activeDays,
  });
}
