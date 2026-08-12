# 統計データ集計API

北九州市小倉北区の町丁について、人口・男性・女性を集計します。

```powershell
$env:STATS_API_URL="https://api-stats.47stats.com/api/stats/v1"
$env:STATS_API_KEY="your-api-key"
node samples/summary/summary.js total
```

引数には`average`、`count`、`max`、`min`、`stdev`、`total`のいずれかを指定できます。
