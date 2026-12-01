# 瞬発偏差値

早押し4択10問(約2分)に答えると、正解と速さから偏差値の目安が出る遊び。結果から、友だちに挑戦リンクを送れる。

公開先: https://before-ai.github.io/shunpatsu-hensachi/ (GitHub Pages、main の docs/ を配信。push すると1〜2分で反映)

## 構成

| 場所 | 役割 |
|---|---|
| `index.html` | 正本。アーティファクト(https://claude.ai/artifact/5MLdWhPBBpP3su8xDHpSBm)にもこのまま出す |
| `build.mjs` | `index.html` から `docs/index.html` を書き出す。**`docs/` は手で直さない** |
| `og.mjs` | リンクを貼ったときに出る画像 `docs/og.png` を作る |

直したら `node build.mjs` を回してから公開する。ローカルは `.claude/launch.json` の `shunpatsu-hensachi`(ポート 8840)。

## データ源

外部のデータは使っていない。問題46問はこのサイトのために書いたもので、更新は手作業。
偏差値は実際の受験者データではなく、平均900点・標準偏差330点の分布を想定した目安(画面にも表示)。

## 載せないもの

- アカウント・ランキング・回答の送信。自己ベストと回数は端末内(localStorage)だけに残す。
- 挑戦リンクの `#` に入るのは偏差値だけ(例 `#vs-625`)。名前や回答は入れない。リンクの数字は書きかえられるので、正式な記録ではない。
- 学歴・国籍・性別・見た目などの属性をいじる文言。
