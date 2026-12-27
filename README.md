# 年賀状印刷ツール

宛名面とうら面を印刷する、HTML 1ファイルのツールです。通信せずに動きます。
配るのは `dist/年賀状印刷ツール.html` だけです。

## 組み立て

    python3 build.py

Python 3 があれば、追加のライブラリは不要です。直すのは `src/` の中で、`dist/` は直接編集しません。

## 郵便番号データを新しくする（年に1回、11月ごろ）

    python3 tools/update_zip.py

最新のデータを取得して、組み立て直します（インターネットにつながる必要があります）。
公開ページもある場合は `--url https://ユーザー名.github.io/リポジトリ名/` を付けて実行します。
データが新しくなっていないときは、何も変えずに終わります。
元のデータは [jposta](https://www.npmjs.com/package/jposta) の更新に合わせて新しくなります。

## GitHub Pages で公開する

    python3 build.py --url https://ユーザー名.github.io/リポジトリ名/

`dist/site/` の3ファイルを Pages の公開先に置きます。

- `index.html`: ツール本体（正規URL・共有時の画像などの指定入り）
- `ogp.png`: リンクを貼ったときに出る画像（`src/site/ogp.png`）
- `sitemap.xml`: 公開後、Google Search Console に登録して送信します

画面右上の GitHub アイコンは、`--url` が `github.io` なら自動で付きます。
独自ドメインの場合は `--repo https://github.com/ユーザー名/リポジトリ名` を指定します。

検索結果に出る文言は `build.py` の `TITLE` と `DESCRIPTION` です。

## 中身

| 場所 | 内容 |
|---|---|
| `src/index.html` | 画面の骨組み |
| `src/styles/` | 見た目（番号順に読み込みます） |
| `src/js/core/` | 画面の小道具、設定の保存 |
| `src/js/address/` | 住所録、CSV、郵便番号、宛名面、差出人 |
| `src/js/back/` | うら面の写真、素材、文字、干支、一覧 |
| `src/js/back/designs/` | デザイン（1ファイルに1つ） |
| `src/js/app/` | 印刷、年の切り替え、起動 |
| `tools/` | 郵便番号データの更新 |
| `src/site/` | 公開ページ用の共有画像 |
| `src/fonts/` `src/data/` | 埋め込むフォントと郵便番号データ |

### デザインを足すとき

1. `src/js/back/designs/` のファイルを1つ複製して、`ART.名前` を書き換える
2. 同じフォルダの `index.js` の `GALLERY` に、その名前を足す（並び順になります）

## 確認

    pip install playwright pillow && playwright install chromium
    python3 tests/compare.py 直す前.html dist/年賀状印刷ツール.html

同じ操作を2つの版に行って、画面と印刷内容の違いを表示します。
見た目や動きを変えないつもりの直しで使います。

## ライセンス

このツールの自作部分は MIT License です（`LICENSE`）。下の素材は、それぞれのライセンスに従います。

## 利用している素材

- フォント: SIL Open Font License（`src/fonts/LICENSE-*.txt`）
- 郵便番号データ: 日本郵便の公開データ（jposta / MIT License。全文は `src/index.html` 内）
- GitHub アイコン: Primer Octicons（MIT License）
