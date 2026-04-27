export type PIISubtype =
  | "rut"
  | "email"
  | "phone"
  | "credit_card"
  | "name"
  | "address";

export type FlagType = "PII" | "HARMFUL";

export interface Flag {
  type: FlagType;
  subtype: PIISubtype | string;
  value: string;
  start: number;
  end: number;
}

export interface ScanResult {
  clean: boolean;
  redacted: string;
  flags: Flag[];
  score: number;
  processingMs: number;
}

export interface ScanBothResult {
  input: ScanResult;
  output: ScanResult;
}

export type Policy = "pii" | "harmful";
