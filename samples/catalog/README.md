# カタログAPI

統計データベース、データストア、地域、統計指標のカタログを取得します。

## 実行方法

リポジトリのルートでAPI接続情報を設定し、実行するサンプル名を指定します。

```powershell
$env:STATS_API_URL="https://api-stats.47stats.com/api/stats/v1"
$env:STATS_API_KEY="your-api-key"
node samples/catalog/catalog.js databaseList
```

利用可能なサンプル名：

- `databaseList`、`databaseCount`、`databaseInfo`
- `storeList`、`storeCount`、`storeInfo`
- `areaList`、`areaCount`、`areaInfo`
- `columnList`、`columnCount`、`columnInfo`、`columnClass`

API URLは利用契約で案内されたURLに置き換えてください。町丁一覧など大量データを取得する場合は、`start`と`limit`によるページングを使用してください。
