# コロプレスマップ

47stats APIから福岡県の市区町村境界、人口統計、7階級の境界値を取得し、地図上に表示します。

同じデータを次の地図ライブラリで描画する実装を収録しています。

- [`leaflet.html`](./leaflet.html) — Leaflet
- [`openlayers.html`](./openlayers.html) — OpenLayers
- [`maplibre.html`](./maplibre.html) — MapLibre GL JS
- [`mapbox.html`](./mapbox.html) — Mapbox GL JS
- [`google.html`](./google.html) — Google Maps JavaScript API

## 実行方法

1. `config.example.js`を`config.js`へコピーします。
2. `statsApiKey`へlocalhostからの利用を許可した47stats APIキーを設定します。
3. Mapbox版では`mapboxApiKey`、Google Maps版では`googleApiKey`も設定します。
4. HTTPサーバーを起動します。

```powershell
Copy-Item samples/choropleth-maps/config.example.js samples/choropleth-maps/config.js
npx serve samples/choropleth-maps
```

`config.js`はこのフォルダの`.gitignore`で除外されています。実際のキーをGitへコミットしないでください。ブラウザで利用するAPIキーにはリファラ制限を設定してください。

CDNから地図ライブラリを読み込むため、実行時にはインターネット接続が必要です。背景地図や各APIの利用規約・帰属表示にも従ってください。
