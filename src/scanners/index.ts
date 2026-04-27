import { scanPII } from "./pii";
import { scanHarmful } from "./content";
import type { Flag, Policy } from "../types";

export function scan(text: string, policies: Policy[] = ["pii", "harmful"]): Flag[] {
  const flags: Flag[] = [];
  if (policies.includes("pii")) flags.push(...scanPII(text));
  if (policies.includes("harmful")) flags.push(...scanHarmful(text));
  return flags.sort((a, b) => a.start - b.start);
}
