import { parse } from "csv-parse/sync";

// 気象庁の過去の気象データの CSV（先頭 5 行は見出し）から、気温の列を取り出す
export function parseTemperatures(csv: string): number[] {
  const lines = csv.split("\n");
  const filteredData = lines.slice(5).join("\n");
  const records = parse(filteredData) as string[][];
  return records.map((record) => Number(record[1]));
}
