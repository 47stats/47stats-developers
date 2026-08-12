const API_URL = process.env.STATS_API_URL;
const API_KEY = process.env.STATS_API_KEY;

if (!API_URL || !API_KEY) {
  throw new Error(
    "STATS_API_URL と STATS_API_KEY を環境変数に設定してください。",
  );
}

async function post(path, body) {
  const response = await fetch(`${API_URL.replace(/\/$/, "")}${path}`, {
    method: "POST",
    headers: {
      Authorization: API_KEY,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });
  if (!response.ok)
    throw new Error(`${response.status} ${await response.text()}`);
  return response.json();
}

const common = {
  database: "KOK",
  store: "CITY",
  column: ["CITY", "PREFNAME", "CITYNAME", "N1", "N3", "N5"],
};

const examples = {
  list: () => post("/stats/datalist/list", { ...common, area: "40" }),
  row: () => post("/stats/datalist/row", { ...common, code: ["40106"] }),
};

const exampleName = process.argv[2] ?? "list";
if (!examples[exampleName])
  throw new Error("引数には list または row を指定してください。");
console.dir(await examples[exampleName](), { depth: null });
