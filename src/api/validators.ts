import { z } from "zod";

export const ScanInputSchema = z.object({
  content: z.string().min(1).max(10000),
  language: z.string().default("es"),
  policies: z.array(z.enum(["pii", "harmful"])).default(["pii", "harmful"]),
});

export const ScanBothSchema = z.object({
  input: z.string().min(1).max(10000),
  output: z.string().min(1).max(10000),
  language: z.string().default("es"),
  policies: z.array(z.enum(["pii", "harmful"])).default(["pii", "harmful"]),
});

export type ScanInputRequest = z.infer<typeof ScanInputSchema>;
export type ScanBothRequest = z.infer<typeof ScanBothSchema>;
