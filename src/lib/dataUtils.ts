import group1Data from "@/data/group1.json";
import group2Data from "@/data/group2.json";
import group3Data from "@/data/group3.json";
import group4Data from "@/data/group4.json";
import group5Data from "@/data/group5.json";

export interface UniversityScore {
  university: string;
  dovlet: number | null;
  odenisli: number | null;
}

export interface SpecialtyEntry {
  name: string;
  cleanName: string;
  group: number;
  universitetler: Record<string, { "Dövlət": number | null; "Ödənişli": number | null }>;
  lazimi_bacariqlar: string[];
  is_imkanlari: string[];
  ortalama_maas: { junior: string; senior: string };
  entries: UniversityScore[];
}

export interface ScoreResult {
  spec: SpecialtyEntry;
  matchedEntry: UniversityScore;
  matchType: "dovlet" | "odenisli";
  matchScore: number;
}

export type ScoreFilter = "all" | "dovlet" | "odenisli";

export interface GroupInfo {
  id: number;
  label: string;
}

export const groups: GroupInfo[] = [
  { id: 1, label: "I" },
  { id: 2, label: "II" },
  { id: 3, label: "III" },
  { id: 4, label: "IV" },
  { id: 5, label: "V" },
];

function cleanSpecialtyName(name: string): string {
  return name.replace(/^\d+\.\s*/, "");
}

function parseScore(val: unknown): number | null {
  if (val === null || val === undefined) return null;
  if (typeof val === "number") return val;
  if (typeof val === "string") {
    // Handle "7/227.6" format → extract number after /
    const slashIdx = val.indexOf("/");
    if (slashIdx >= 0) {
      const n = parseFloat(val.substring(slashIdx + 1));
      return isNaN(n) ? null : n;
    }
    const n = parseFloat(val);
    return isNaN(n) ? null : n;
  }
  return null;
}

function parseEntries(univs: Record<string, any>): UniversityScore[] {
  return Object.entries(univs).map(([uni, scores]) => ({
    university: uni,
    dovlet: parseScore(scores["Dövlət"]),
    odenisli: parseScore(scores["Ödənişli"]),
  }));
}

function loadGroup(data: Record<string, any>, groupId: number): SpecialtyEntry[] {
  return Object.entries(data).map(([key, val]: [string, any]) => ({
    name: key,
    cleanName: cleanSpecialtyName(key),
    group: groupId,
    universitetler: val.universitetler,
    lazimi_bacariqlar: val.lazimi_bacariqlar ?? [],
    is_imkanlari: val.is_imkanlari ?? [],
    ortalama_maas: val.ortalama_maas ?? { junior: "N/A", senior: "N/A" },
    entries: parseEntries(val.universitetler ?? {}),
  }));
}

export const allSpecialties: SpecialtyEntry[] = [
  ...loadGroup(group1Data as Record<string, any>, 1),
  ...loadGroup(group2Data as Record<string, any>, 2),
  ...loadGroup(group3Data as Record<string, any>, 3),
  ...loadGroup(group4Data as Record<string, any>, 4),
  ...loadGroup(group5Data as Record<string, any>, 5),
];

export function getSpecialtiesByGroup(groupId: number): SpecialtyEntry[] {
  return allSpecialties.filter((s) => s.group === groupId);
}

/**
 * Search specialties by score within a group.
 * Returns 10 closest results where score <= user's score.
 * Supports filtering by dovlet/odenisli/all.
 */
export function searchByScore(
  score: number,
  groupId: number,
  filter: ScoreFilter = "all"
): ScoreResult[] {
  const specs = getSpecialtiesByGroup(groupId);
  const results: ScoreResult[] = [];

  for (const spec of specs) {
    for (const entry of spec.entries) {
      if (filter !== "odenisli" && entry.dovlet !== null && entry.dovlet <= score) {
        results.push({
          spec,
          matchedEntry: entry,
          matchType: "dovlet",
          matchScore: entry.dovlet,
        });
      }
      if (filter !== "dovlet" && entry.odenisli !== null && entry.odenisli <= score) {
        // Avoid duplicate if dovlet and odenisli are same score for same entry
        if (filter === "odenisli" || entry.dovlet === null || entry.dovlet > score) {
          results.push({
            spec,
            matchedEntry: entry,
            matchType: "odenisli",
            matchScore: entry.odenisli,
          });
        }
      }
    }
  }

  // Sort by closest to user's score (highest first = closest match)
  results.sort((a, b) => b.matchScore - a.matchScore);

  return results.slice(0, 20);
}

export function searchByName(query: string): SpecialtyEntry[] {
  const q = query.toLowerCase().trim();
  if (!q) return [];
  return allSpecialties.filter((s) => s.cleanName.toLowerCase().includes(q));
}

// Language suffixes to strip for university grouping
const langSuffixes = [
  /\s*\(İngilis\)\s*$/,
  /\s*\(Azərbaycan\)\s*$/,
  /\s*\(Türk\)\s*$/,
  /\s*\(İngilis bölməsi\)\s*$/,
  /\s*\(Azərbaycan bölməsi\)\s*$/,
];

export function getBaseUniversityName(name: string): string {
  let base = name;
  for (const re of langSuffixes) {
    base = base.replace(re, "");
  }
  return base.trim();
}

/**
 * Get unique base university names for a given group.
 */
export function getUniversities(groupId: number): string[] {
  const set = new Set<string>();
  const specs = getSpecialtiesByGroup(groupId);
  for (const s of specs) {
    for (const e of s.entries) {
      set.add(getBaseUniversityName(e.university));
    }
  }
  return Array.from(set).sort();
}

/**
 * Search specialties by university base name within a group.
 * Matches all language variants of the university.
 */
export function searchByUniversity(uni: string, groupId: number): SpecialtyEntry[] {
  const specs = getSpecialtiesByGroup(groupId);
  return specs.filter((s) =>
    s.entries.some((e) => getBaseUniversityName(e.university) === uni)
  );
}
