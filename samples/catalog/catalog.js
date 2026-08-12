const API_URL = process.env.STATS_API_URL;
const API_KEY = process.env.STATS_API_KEY;

if (!API_URL || !API_KEY) {
  throw new Error(
    "STATS_API_URL と STATS_API_KEY を環境変数に設定してください。",
  );
}

async function get(path, query = {}) {
  const url = new URL(`${API_URL.replace(/\/$/, "")}${path}`);
  for (const [key, value] of Object.entries(query)) {
    if (value !== undefined) url.searchParams.set(key, String(value));
  }

  const response = await fetch(url, {
    headers: { Authorization: API_KEY },
  });
  if (!response.ok)
    throw new Error(`${response.status} ${await response.text()}`);
  return response.json();
}

const examples = {
  databaseList: () => get("/catalog/database/list"),
  databaseCount: () => get("/catalog/database/count", { database: "KOK" }),
  databaseInfo: () => get("/catalog/database/info", { database: "KOK" }),
  storeList: () => get("/catalog/store/list", { database: "KOK" }),
  storeCount: () => get("/catalog/store/count", { database: "KOK" }),
  storeInfo: () =>
    get("/catalog/store/info", { database: "KOK", store: "TOWN" }),
  areaList: () =>
    get("/catalog/area/list", { database: "KOK", store: "CITY", area: "40" }),
  areaCount: () =>
    get("/catalog/area/count", { database: "KOK", store: "CITY", area: "40" }),
  areaInfo: () =>
    get("/catalog/area/info", {
      database: "KOK",
      store: "CITY",
      area: "40106",
    }),
  columnList: () =>
    get("/catalog/column/list", {
      database: "KOK",
      store: "CITY",
      start: 0,
      limit: 100,
    }),
  columnCount: () =>
    get("/catalog/column/count", { database: "KOK", store: "CITY" }),
  columnInfo: () =>
    get("/catalog/column/info", {
      database: "KOK",
      store: "CITY",
      column: "N1",
    }),
  columnClass: () =>
    get("/catalog/column/class", {
      database: "KOK",
      store: "CITY",
      class: "KOK@",
    }),
};

const exampleName = process.argv[2] ?? "databaseList";
if (!examples[exampleName]) {
  throw new Error(
    `不明なサンプルです: ${exampleName}\n利用可能: ${Object.keys(examples).join(", ")}`,
  );
}

console.dir(await examples[exampleName](), { depth: null });
