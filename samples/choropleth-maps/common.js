const COLORS = [
  "#ffffb2",
  "#fed976",
  "#feb24c",
  "#fd8d3c",
  "#fc4e2a",
  "#e31a1c",
  "#b10026",
];

async function fetchJson(path, query) {
  const { statsApiUrl, statsApiKey } = window.SAMPLE_CONFIG;
  const response = await fetch(
    `${statsApiUrl.replace(/\/$/, "")}${path}?${new URLSearchParams(query)}`,
    {
      headers: { Authorization: statsApiKey },
    },
  );
  if (!response.ok)
    throw new Error(`${response.status} ${await response.text()}`);
  return response.json();
}

async function loadChoroplethData() {
  if (
    !window.SAMPLE_CONFIG?.statsApiKey ||
    window.SAMPLE_CONFIG.statsApiKey === "your-api-key"
  ) {
    throw new Error("config.jsに47stats APIキーを設定してください。");
  }
  const [rankData, geojson] = await Promise.all([
    fetchJson("/stats/rank/frequency", {
      database: "KOK",
      store: "CITY",
      column: "N1",
      area: "40",
      division: 7,
    }),
    fetchJson("/map/datamap/polygon/geojson", {
      database: "KOK",
      store: "CITY",
      column: "CITY,CITYNAME,N1,N3,N5",
      area: "40",
      simplify: true,
    }),
  ]);
  const steps = rankData.rank.map((rank, index) => [
    Number(rank.max),
    COLORS[index],
  ]);
  return { geojson, steps };
}

function colorFor(value, steps) {
  return (
    steps.find(([maximum]) => Number(value) <= maximum)?.[1] ?? COLORS.at(-1)
  );
}

function mapStyleExpression(steps) {
  return [
    "case",
    ...steps.flatMap(([maximum, color]) => [
      ["<=", ["to-number", ["get", "N1"]], maximum],
      color,
    ]),
    COLORS.at(-1),
  ];
}

function escapeHtml(value) {
  const entities = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  };
  return String(value ?? "").replace(/[&<>"']/g, (character) => entities[character]);
}

function popupHtml(properties) {
  const number = (value) => Number(value ?? 0).toLocaleString("ja-JP");
  return `<strong>${escapeHtml(properties.CITYNAME)}</strong><br>人口：${number(properties.N1)}<br>男性：${number(properties.N3)}<br>女性：${number(properties.N5)}`;
}

function showLegend(steps) {
  const legend = document.querySelector("#legend");
  legend.innerHTML =
    "<strong>人口（人）</strong>" +
    steps
      .map(
        ([maximum, color]) =>
          `<div><i style="background:${color}"></i>${maximum.toLocaleString("ja-JP")} 以下</div>`,
      )
      .join("");
}

function showError(error) {
  document.querySelector("#status").textContent = `エラー: ${error.message}`;
}
