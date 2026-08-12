const API_URL = process.env.STATS_API_URL;
const API_KEY = process.env.STATS_API_KEY;

if (!API_URL || !API_KEY) {
  throw new Error(
    "STATS_API_URL と STATS_API_KEY を環境変数に設定してください。",
  );
}

const query = new URLSearchParams({
  database: "KOK",
  store: "TOWN",
  column: "N1,N3,N5",
  longitude: "130.878182",
  latitude: "33.884223",
  radius: "1000",
});

const response = await fetch(
  `${API_URL.replace(/\/$/, "")}/stats/group/circle?${query}`,
  {
    headers: { Authorization: API_KEY },
  },
);
if (!response.ok)
  throw new Error(`${response.status} ${await response.text()}`);
console.dir(await response.json(), { depth: null });
