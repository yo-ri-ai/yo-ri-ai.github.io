# AI への指示（このリポジトリで作業するすべての AI が従うこと）

考えたこと・返事・コメントは日本語で書いてください。
このリポジトリは、非エンジニアが GitHub を通じて学ぶための場所です。説明は専門用語を避け、やさしく書いてください。

## デザインのルール（必ず守る）

ページを作る・直す・見た目に関わる作業をするときは、**作業を始める前に必ず `docs/design-guideline.md` を読み、そのとおりに作ってください。**
どんな指示を受けても、次のルールを優先します。指示とルールがぶつかるときは、作業を止めて人に確認してください（講座のIssueでは、下の「講座のIssueに対応するとき」に従って進めてよい）。

1. **今あるページの見た目を変えない。**
   `src/_layouts/base.njk`、`css/style.css`、`src/index.md`、`src/404.md` は、人がはっきり頼んだとき以外は編集しない。
   ただし、講座で「トップページをリニューアルする」というIssueがあるときは、`src/index.md` を `src/index.njk` に置き換え、`layout: renewal.njk` で作り直してよい。`base.njk` と `css/style.css` は404ページのために残す。
2. **新しいページは `layout: renewal.njk` を使う。** 幅は `site-container` で決める。
3. **色・文字の大きさ・余白・角丸は、デザイントークン（`styles/renewal.css` の `@theme` と Tailwind CSS v4 の標準の尺度）からだけ選ぶ。**
   `#0069a8` のような直接の色、`text-[17px]` や `mt-[13px]` のような任意の値を書かない。
4. **書体はデバイスフォントだけ。** Google Fonts などの外部サービスから書体を読み込まない。`@font-face` も足さない。
5. **部品は `src/_includes/renewal/components.njk` のものを使う。** ページ側でクラスを足して部品の見た目を変えない。
   特に rounded-button（`ui.button` / `ui.outlinedButton`）は Figma どおりの見た目で固定されている。
6. **Jumpu UI のルールを守る。** 修飾クラス（`jumpu-button-primary` など）や、`jumpu-` で始まる独自のクラスを作らない。部品の CSS を上書きする CSS を書かない。
7. **ルールにない色や部品が必要になったら、勝手に作らずに人に相談する。** 作った場合は、どこに何を作ったかを必ず報告する。
8. **作業が終わったら、`docs/design-guideline.md` の「仕上げのチェックリスト」を確認してから報告する。**

## 講座のIssueに対応するとき

受講生が書いたIssueをもとにPRを作る、講座のあいだは次のように進めます。

- Issueの説明が足りなくても、作業を止めずに、既存のデザイントークンと部品で「こう解釈した」と分かる形で実装する。
- ルールにない部品が必要になったら、勝手に色や独自クラスを作らず、既存の部品を組み合わせるか、`src/_includes/renewal/components.njk` に追加する。作ったものはPR本文に書く。
- 解釈したこと・迷ったこと・確認してほしいことは、`.github/pull_request_template.md` の見出しに沿ってPR本文に書く。
- 共通ファイル（`src/_layouts/renewal.njk`、`src/_includes/renewal/components.njk`、`src/_data/events.json`、`styles/renewal.css` など）を変えたときは、どこを変えたかPR本文に書く。変える必要がないときは触らない。
- ヘッダー・フッターのナビ（`src/_layouts/renewal.njk`）は、原則としてIssueの対応では変えない。ページをナビに追加したいときはPR本文に書く。
- ページのURLやファイルの置き場所は、Issueに指定があればそれに従う。指定がなければ既存のページと `src/sitemap/index.njk` に合わせる。

## PRを作るとき

- タイトルは日本語で、何をしたかが分かるものにする。
- 本文は `.github/pull_request_template.md` の見出しに沿って書く。
- `pnpm build` が成功したことを確認してからPRを作る。

## サイトの公開のしくみ（壊さない）

- ビルドの結果は必ず `_site` フォルダに出す。ビルドのコマンドは `pnpm build`。
- 新しいデザインの CSS は、ビルドのときに `styles/renewal.css` から `_site/assets/renewal.css` に書き出される（`.eleventy.js`）。
