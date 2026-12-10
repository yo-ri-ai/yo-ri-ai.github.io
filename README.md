## プロジェクトコンセプト

非エンジニアが GitHub を通じて学習するための場所です。

## リニューアル中のデザイン

新しいデザインのページは、デザインガイドライン（[docs/design-guideline.md](docs/design-guideline.md)）に沿って作ります。
お手本は「これまでの活動」ページ（`src/activities/index.njk` → `/activities/`）です。
今あるトップページなどは、古いデザインのまま残しています。

## サイトの公開のしくみ

このサイトは、1回のビルドで作った `_site` フォルダを、2か所で公開しています。

| 場所 | いつ動く？ | 何のため？ |
| --- | --- | --- |
| Cloudflare Workers | PR を作ったとき | 変更の**プレビュー**（マージ前に見た目を確認） |
| GitHub Pages | `main` にマージしたとき | **本番公開** |

たとえるなら、同じ料理（`_site`）を「試食コーナー（Cloudflare）」と「お店のメニュー（GitHub Pages）」の両方に出しているイメージです。

### 大事な約束ごと

- ビルドの結果は必ず `_site` フォルダに出す（`wrangler.jsonc` と GitHub Actions の両方がここを見ています）
- ビルドのコマンドは `pnpm build`
- 将来デザインや作り方（Eleventy 以外のツールなど）を変えても、この2つを守ればそのまま公開できます

### 手元で試すコマンド

```sh
pnpm install      # 最初に1回
pnpm start        # 編集しながら確認（Eleventy の開発サーバー）
pnpm preview:cf   # Cloudflare と同じ動きで確認
```

### Cloudflare ダッシュボードの設定（Workers & Pages → 対象の Worker → Settings → Build）

| 項目 | 値 |
| --- | --- |
| Build command | `pnpm build` |
| Deploy command | `npx wrangler deploy` |
| PR のプレビュー用コマンド | `npx wrangler versions upload`（PR にブランチ URL とコミット URL がコメントされる。`wrangler.jsonc` の `preview_urls: true` が必要） |
| Root directory | `/` |
