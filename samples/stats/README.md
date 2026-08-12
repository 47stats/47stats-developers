# 統計データ取得API

福岡県の市区町村一覧、または北九州市小倉北区の1レコードを取得します。

```powershell
$env:STATS_API_URL="https://api-stats.47stats.com/api/stats/v1"
$env:STATS_API_KEY="your-api-key"
node samples/stats/stats.js list
node samples/stats/stats.js row
```

`list`は`/stats/datalist/list`、`row`は`/stats/datalist/row`を呼び出します。取得する地域や指標は[`stats.js`](./stats.js)のリクエストオブジェクトを変更してください。
