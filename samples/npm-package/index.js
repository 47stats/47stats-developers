import { APIEnv, getDatalistList } from "@47stats/api";

if (!process.env.STATS_API_URL || !process.env.STATS_API_KEY) {
  throw new Error(
    "STATS_API_URL と STATS_API_KEY を環境変数に設定してください。",
  );
}

APIEnv.API_URL = process.env.STATS_API_URL;
APIEnv.API_KEY = process.env.STATS_API_KEY;

const rows = await getDatalistList({
  database: "KOK",
  store: "CITY",
  area: ["40106", "40107"],
  column: ["N1", "N3", "N5"],
});

console.dir(rows, { depth: null });
