import type { Flag } from "./types";

const LABEL_MAP: Record<string, string> = {
  rut: "RUT",
  email: "EMAIL",
  phone: "TELEFONO",
  credit_card: "TARJETA",
  name: "NOMBRE",
  address: "DIRECCION",
};

export function redact(text: string, flags: Flag[]): string {
  if (flags.length === 0) return text;

  // Remove overlapping flags — keep the longest match
  const sorted = [...flags].sort((a, b) => a.start - b.start || b.end - a.end);
  const deduped: Flag[] = [];
  let cursor = 0;
  for (const flag of sorted) {
    if (flag.start >= cursor) {
      deduped.push(flag);
      cursor = flag.end;
    }
  }

  // Apply replacements from end to start to preserve positions
  let result = text;
  for (const flag of [...deduped].reverse()) {
    const label = LABEL_MAP[flag.subtype] ?? flag.subtype.toUpperCase();
    result = result.slice(0, flag.start) + `[${label}]` + result.slice(flag.end);
  }

  return result;
}

export function scoreFromFlags(flags: Flag[]): number {
  if (flags.length === 0) return 0;
  // Simple score: capped at 1.0, increases per flag
  return Math.min(1, flags.length * 0.3 + 0.4);
}
