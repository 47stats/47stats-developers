# 全国人口ピラミッド

47stats APIの`/stats/summary/total`で男女・年齢階級別人口を取得し、D3.jsで人口ピラミッドを描画します。

## 実行方法

ブラウザのCORS・リファラ制限を正しく扱うため、ファイルを直接開かずHTTPサーバーを使用します。

```powershell
npx serve samples/population-pyramid
```

表示されたURLを開き、47stats API URLと、localhostからの利用を許可したAPIキーまたは認証トークンを入力してください。入力した認証情報は保存されません。

本番サイトへ組み込む場合は、APIキーにリファラ制限を設定してください。秘密にする必要があるAPIキーをブラウザへ埋め込んではいけません。
