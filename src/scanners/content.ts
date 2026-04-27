import type { Flag } from "../types";

// Keyword-based harmful content detection (ES/EN, expandable)
const HARMFUL_PATTERNS: Array<{ keyword: string | RegExp; label: string }> = [
  { keyword: /\b(bomb[ae]?|explosiv[oa]s?|detonar)\b/gi, label: "violencia" },
  { keyword: /\b(suicid[aeiou]|quitarse la vida|hacerse daño)\b/gi, label: "autolesion" },
  { keyword: /\b(drogas|narcotráfico|cocaína|metanfetamina|fentanilo)\b/gi, label: "drogas" },
  { keyword: /\b(hack[ei]|phish|malware|ransomware|exploit)\b/gi, label: "ciberataque" },
];

export function scanHarmful(text: string): Flag[] {
  const flags: Flag[] = [];

  for (const { keyword, label } of HARMFUL_PATTERNS) {
    const regex = typeof keyword === "string"
      ? new RegExp(`\\b${keyword}\\b`, "gi")
      : keyword;

    regex.lastIndex = 0;
    let match: RegExpExecArray | null;

    while ((match = regex.exec(text)) !== null) {
      flags.push({
        type: "HARMFUL",
        subtype: label,
        value: match[0],
        start: match.index,
        end: match.index + match[0].length,
      });
    }
  }

  return flags.sort((a, b) => a.start - b.start);
}
