# 47stats API サンプルコード集

Developers 47stats のチュートリアルで紹介しているコードを、用途別に実行可能な形でまとめています。

## サンプル一覧

| フォルダ                                      | 内容                                               | 実行環境       |
| --------------------------------------------- | -------------------------------------------------- | -------------- |
| [`get-started`](./get-started/)               | 最初のGETリクエスト                                | Node.js 18以上 |
| [`catalog`](./catalog/)                       | データベース、ストア、地域、統計指標のカタログ取得 | Node.js 18以上 |
| [`stats`](./stats/)                           | 統計データのリスト／1行取得                        | Node.js 18以上 |
| [`group`](./group/)                           | 円形領域内の統計データ集約                         | Node.js 18以上 |
| [`summary`](./summary/)                       | 平均、件数、最大、最小、標準偏差、合計の取得       | Node.js 18以上 |
| [`population-pyramid`](./population-pyramid/) | 全国人口ピラミッドの表示                           | Webブラウザ    |
| [`choropleth-maps`](./choropleth-maps/)       | 5種類の地図ライブラリによるコロプレスマップ        | Webブラウザ    |
| [`npm-package`](./npm-package/)               | `@47stats/api`パッケージによる統計データ取得       | Node.js 18以上 |

## 認証情報について

サンプルに実際のAPIキーは含まれていません。Node.js用サンプルは環境変数から設定を読み込みます。

```powershell
$env:STATS_API_URL="https://api-stats.47stats.com/api/stats/v1"
$env:STATS_API_KEY="your-api-key"
node samples/catalog/catalog.js
```

ブラウザ用サンプルは、各READMEの手順に従ってローカル設定ファイルを作成してください。APIキーをGitへコミットしないでください。
