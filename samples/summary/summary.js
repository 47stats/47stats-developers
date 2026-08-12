const API_URL = process.env.STATS_API_URL;
const API_KEY = process.env.STATS_API_KEY;

if (!API_URL || !API_KEY) {
  throw new Error(
    "STATS_API_URL と STATS_API_KEY を環境変数に設定してください。",
  );
}

const operation = process.argv[2] ?? "total";
const operations = new Set([
  "average",
  "count",
  "max",
  "min",
  "stdev",
  "total",
]);
if (!operations.has(operation)) {
  throw new Error(
    `集計方法は次から指定してください: ${[...operations].join(", ")}`,
  );
}

const query = new URLSearchParams({
  database: "KOK",
  store: "TOWN",
  column: "N1,N3,N5",
  area: "40106",
});
const url = `${API_URL.replace(/\/$/, "")}/stats/summary/${operation}?${query}`;
const response = await fetch(url, { headers: { Authorization: API_KEY } });
if (!response.ok)
  throw new Error(`${response.status} ${await response.text()}`);
console.dir(await response.json(), { depth: null });
