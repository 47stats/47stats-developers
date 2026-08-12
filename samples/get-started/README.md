# Get Started

47stats APIへ認証情報付きのGETリクエストを送り、利用可能な統計データベースを取得する最小構成です。

```powershell
$env:STATS_API_URL="https://api-stats.47stats.com/api/stats/v1"
$env:STATS_API_KEY="your-api-key"
node samples/get-started/get.js
```

APIキーは環境変数から読み込みます。ソースコードへ直接記載したり、Gitへコミットしたりしないでください。
