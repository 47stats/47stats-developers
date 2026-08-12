# 47stats Developers

このリポジトリは、[Developers 47stats](https://developers.47stats.com/) で公開している47stats APIのチュートリアルと、そこで紹介しているNode.jsおよびブラウザ向けのサンプルコードを、用途別に実行できる形でまとめたものです。

チュートリアルの解説はDevelopers 47statsで読み、対応するコードはこのリポジトリで確認・実行できます。

## 前提

- Node.js 18 以上
- npm

## セットアップ

```bash
cd 47stats-developers
npm install
```

## 環境変数

.env ファイルを使う場合:

```bash
STATS_API_URL="https://api-stats.47stats.com/api/stats/v1"
STATS_API_KEY="your-api-key"
```

bash / zsh で読み込む場合:

```bash
export STATS_API_URL="https://api-stats.47stats.com/api/stats/v1"
export STATS_API_KEY="your-api-key"
```

Windows PowerShell では次のように設定します。

```powershell
$env:STATS_API_URL="https://api-stats.47stats.com/api/stats/v1"
$env:STATS_API_KEY="your-api-key"
```

`source .env` は bash / zsh 専用です。PowerShell では `.\load-env.ps1` を使って `STATS_API_URL` と `STATS_API_KEY` を読み込んでください。

```powershell
Copy-Item .env.example .env
.\load-env.ps1
npm run get-started
```

bash / zsh では:

```bash
cp .env.example .env
set -a
source .env
set +a
npm run get-started
```

## サンプル一覧

このリポジトリのサンプルは、以下の入口から実行できます。

| サンプル | 内容 | 詳細 | 実行コマンド |
| --- | --- | --- | --- |
| get-started | 最初の GET リクエスト | [samples/get-started/README.md](samples/get-started/README.md) | `npm run get-started` |
| catalog | カタログ取得 | [samples/catalog/README.md](samples/catalog/README.md) | `npm run catalog` |
| stats | 統計データの一覧/1行取得 | [samples/stats/README.md](samples/stats/README.md) | `npm run stats -- list` / `npm run stats -- row` |
| group | グループ集計 | [samples/group/README.md](samples/group/README.md) | `npm run group` |
| summary | 集計値取得 | [samples/summary/README.md](samples/summary/README.md) | `npm run summary` |
| population-pyramid | 全国人口ピラミッド | [samples/population-pyramid/README.md](samples/population-pyramid/README.md) | `npx serve samples/population-pyramid` |
| choropleth-maps | コロプレスマップ | [samples/choropleth-maps/README.md](samples/choropleth-maps/README.md) | `npx serve samples/choropleth-maps` |
| npm-package | `@47stats/api` パッケージ利用 | [samples/npm-package/README.md](samples/npm-package/README.md) | `npm run npm-package` |

詳細な説明は各サンプルの README を参照してください。ルート側では一覧と共通の手順をまとめ、個別の実装説明は各サンプル側に残す構成にしています。

## 実行例

```bash
npm run get-started
npm run catalog
npm run stats -- list
npm run stats -- row
```

PowerShell でも同じコマンドが動きます。`.env` を自動で読み込むように、各 `npm run` は内部で `load-env` を実行します。

```powershell
Copy-Item .env.example .env
# .env を編集して API キーを設定
npm run get-started
```

`npm run stats -- list` は `samples/stats/stats.js list` を実行します。
`npm run stats -- row` は `samples/stats/stats.js row` を実行します。

## npm パッケージ版のサンプル

```bash
npm run npm-package
```

このサンプルでは `samples/npm-package` 配下の依存関係が自動的に install されます。

## 参考

- [samples/README.md](samples/README.md)
- [samples/get-started/README.md](samples/get-started/README.md)
- [samples/catalog/README.md](samples/catalog/README.md)
- [samples/stats/README.md](samples/stats/README.md)
