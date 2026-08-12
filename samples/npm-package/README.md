# `@47stats/api`パッケージ

公式npmパッケージを利用して、北九州市小倉北区・小倉南区の人口、男性、女性を取得します。パッケージにはAPIの行列数制限を考慮した分割取得処理が含まれます。

```powershell
cd samples/npm-package
npm install
$env:STATS_API_URL="https://api-stats.47stats.com/api/stats/v1"
$env:STATS_API_KEY="your-api-key"
node index.js
```

API URLとAPIキーは環境変数から読み込みます。認証情報をソースコードへ直接記載しないでください。
