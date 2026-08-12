# 円形領域内の集約

北九州市小倉北区船場町付近を中心とする半径1,000m圏について、人口・男性・女性を集約します。

```powershell
$env:STATS_API_URL="https://api-stats.47stats.com/api/stats/v1"
$env:STATS_API_KEY="your-api-key"
node samples/group/group.js
```

中心座標、半径、統計指標は[`group.js`](./group.js)の`URLSearchParams`で変更できます。
