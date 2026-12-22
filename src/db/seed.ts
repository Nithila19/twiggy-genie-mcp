import fs from "fs";
import path from "path";

export interface SeedDataset {
  restaurants: Record<string, unknown>[];
  dishes: Record<string, unknown>[];
  intents: Record<string, unknown>[];
}

function parseSimpleCsv(content: string): Record<string, string>[] {
  const lines = content
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
  if (lines.length < 2) return [];

  const headers = lines[0].split(",").map((h) => h.trim());
  return lines.slice(1).map((line) => {
    const values = line.split(",").map((v) => v.trim());
    const row: Record<string, string> = {};
    headers.forEach((header, idx) => {
      row[header] = values[idx] ?? "";
    });
    return row;
  });
}

function readJsonOrCsv(
  datasetDir: string,
  baseName: string
): Record<string, unknown>[] {
  const jsonPath = path.join(datasetDir, `${baseName}.json`);
  if (fs.existsSync(jsonPath)) {
    const raw = fs.readFileSync(jsonPath, "utf-8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as Record<string, unknown>[]) : [];
  }

  const csvPath = path.join(datasetDir, `${baseName}.csv`);
  if (fs.existsSync(csvPath)) {
    const raw = fs.readFileSync(csvPath, "utf-8");
    return parseSimpleCsv(raw);
  }

  return [];
}

export function loadSeedData(): SeedDataset {
  const datasetDir = path.join(process.cwd(), "Dataset");

  return {
    restaurants: readJsonOrCsv(datasetDir, "restaurants"),
    dishes: readJsonOrCsv(datasetDir, "dishes"),
    intents: readJsonOrCsv(datasetDir, "intents"),
  };
}
