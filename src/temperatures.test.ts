import assert from "node:assert/strict";
import { test } from "node:test";
import { parseTemperatures } from "./temperatures";

// 気象庁からダウンロードした CSV と同じ形（見出し 5 行 + データ行）
const csv = [
  "ダウンロードした時刻：2024/01/01 00:00:00",
  "",
  ",東京,東京,東京",
  ",気温(℃),気温(℃),気温(℃)",
  ",,品質情報,均質番号",
  "2004/1/1 1:00:00,5.2,8,1",
  "2004/1/1 2:00:00,-0.3,8,1",
  '"2004/1/1 3:00:00","12",8,1',
  "",
].join("\n");

void test("見出し 5 行を飛ばし、各行の 2 列目を数値で返す", () => {
  assert.deepEqual(parseTemperatures(csv), [5.2, -0.3, 12]);
});
