import type { Flag } from "../types";

const PATTERNS: Array<{ subtype: string; regex: RegExp; label: string }> = [
  {
    subtype: "rut",
    regex: /\b\d{1,2}\.?\d{3}\.?\d{3}-[\dkK]\b/g,
    label: "RUT",
  },
  {
    subtype: "email",
    regex: /\b[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}\b/g,
    label: "EMAIL",
  },
  {
    subtype: "phone",
    // Requires Chilean prefix (+56 or 56) OR starts with 9XXXXXXXX
    regex: /(?:\+?56[\s\-]?9[\s\-]?\d{4}[\s\-]?\d{4}|(?<!\d)9\d{4}[\s\-]?\d{4})(?!\d)/g,
    label: "TELEFONO",
  },
  {
    subtype: "credit_card",
    regex: /\b\d{4}[\s\-]?\d{4}[\s\-]?\d{4}[\s\-]?\d{4}\b/g,
    label: "TARJETA",
  },
  {
    subtype: "name",
    // Heuristic: "me llamo X Y", "soy X Y", "mi nombre es X Y"
    regex: /(?:me llamo|soy|mi nombre es|llámame)\s+([A-ZÁÉÍÓÚÑ][a-záéíóúñ]+(?:\s+[A-ZÁÉÍÓÚÑ][a-záéíóúñ]+)+)/gi,
    label: "NOMBRE",
  },
];

export function scanPII(text: string): Flag[] {
  const flags: Flag[] = [];

  for (const { subtype, regex, label } of PATTERNS) {
    regex.lastIndex = 0;
    let match: RegExpExecArray | null;

    while ((match = regex.exec(text)) !== null) {
      // For name pattern, the capture group is the name itself
      const value = subtype === "name" && match[1] ? match[1] : match[0];
      const start = subtype === "name" && match[1]
        ? match.index + match[0].indexOf(match[1])
        : match.index;

      flags.push({
        type: "PII",
        subtype,
        value,
        start,
        end: start + value.length,
      });
    }
  }

  return flags.sort((a, b) => a.start - b.start);
}
