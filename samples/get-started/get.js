const API_URL = process.env.STATS_API_URL;
const API_KEY = process.env.STATS_API_KEY;

if (!API_URL || !API_KEY) {
  throw new Error(
    "STATS_API_URL と STATS_API_KEY を環境変数に設定してください。",
  );
}

const response = await fetch(
  `${API_URL.replace(/\/$/, "")}/catalog/database/list`,
  {
    headers: { Authorization: API_KEY },
  },
);

if (!response.ok) {
  throw new Error(`${response.status} ${await response.text()}`);
}

console.dir(await response.json(), { depth: null });
