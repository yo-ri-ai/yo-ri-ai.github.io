# YORIAI CAFE リニューアル デザインガイドライン

リニューアル後のページを作るときのルールです。
人が作るときも、AI に作ってもらうときも、このルールに従います。

たとえるなら、このガイドラインは「お店の内装ルール」です。
壁の色、棚の大きさ、看板の書体があらかじめ決まっているので、誰が新しい棚を置いても、お店全体の雰囲気がそろいます。

---

## 1. いちばん大事な約束

1. **今あるページの見た目を変えない**
   - `src/_layouts/base.njk`、`css/style.css`、`src/index.md`、`src/404.md` は、リニューアルの作業では触りません。
   - ただし、講座で「トップページをリニューアルする」という指示があるときは、`src/index.md` を `src/index.njk` に置き換えて `renewal.njk` で作り直してよいです。`base.njk` と `css/style.css` は404ページのために残します。
   - 新しいページは、新しいレイアウト `renewal.njk` を使います。
2. **決められた材料だけを使う**
   - 色・文字の大きさ・余白は、このガイドラインにある「デザイントークン」から選びます。
   - 部品（ボタンやカードなど）は、`src/_includes/renewal/components.njk` にあるものを使います。
3. **迷ったら止まって人に聞く**
   - ふだんは、ルールにない色や部品が必要になったら、勝手に作らず相談します。
   - 講座のIssueに対応するときは、止まらずに既存のトークンと部品で仮実装し、解釈したこと・作ったものをPRに書きます。色はこのガイドラインの表にあるトークンだけを使います。

---

## 2. どのファイルに何があるか

| ファイル | 中身 |
| :-- | :-- |
| `styles/renewal.css` | デザイントークン（色・書体など）の**正本**。Tailwind CSS v4 と Jumpu UI をここで読み込む |
| `src/_layouts/renewal.njk` | 新しいページの枠（ヘッダーとフッター） |
| `src/_includes/renewal/components.njk` | 部品集。Figma の「Components」と1対1で対応 |
| `src/activities/index.njk` | お手本ページ（イベント一覧）。新しいページはこれをまねて作る |
| `src/_data/events.json` | イベントの中身（日付・名前・会場） |
| `images/renewal/` | 新しいデザイン用の画像（ロゴなど） |

CSS はビルドのときに `_site/assets/renewal.css` に書き出されます。
古いページ用の `css/style.css` とは別のファイルなので、Tailwind CSS を入れても古いページには影響しません。

### デザインの元データ（Figma）

- レイアウト例: [サイトリニューアルデザイン](https://www.figma.com/design/gJllmaVZshN15hCyZiGzZd/?node-id=264-2588)
- 部品: [Components](https://www.figma.com/design/gJllmaVZshN15hCyZiGzZd/?node-id=264-2587)

---

## 3. 新しいページの作り方

`src/` の中にファイルを作り、先頭に次のように書きます。

```njk
---
layout: renewal.njk
title: ページ名 | YORIAI CAFE
navCurrent: activities
---
{% import "renewal/components.njk" as ui %}

{{ ui.pageTitle("ACTIVITIES", "ページ名", "説明文") }}

<section class="py-14 md:py-20">
  <div class="site-container flex flex-col gap-8">
    {{ ui.sectionHeading("LABEL", "見出し") }}
    ……中身……
  </div>
</section>
```

- `navCurrent` には、ヘッダーで強調したいメニューを書きます（`top` / `about` / `activities` / `access`）。
- ページの組み立ては「Page Title → いくつかの Section → 必要なら CTA」の順です。
- ヘッダーとフッターのナビは共通の決まりです。ナビに載せるのは主要なページだけにして、詳細ページは一覧やパンくずから辿ります。
- ページ側で `renewal.njk` のナビを変えません。ナビに載せるページを増やしたいときは人に相談します（講座ではPR本文に書きます）。

---

## 4. レイアウト

| 決まりごと | 値 | 書き方 |
| :-- | :-- | :-- |
| 中身の最大幅 | 1024px、中央寄せ | `site-container` |
| 画面が狭いときの左右のすき間 | 20px | `site-container` に含まれている |
| セクションの上下の余白 | PC 80px／スマホ 56px | `py-14 md:py-20` |
| セクションの中の間隔 | 32px | `flex flex-col gap-8` |
| ページの切り替わり幅 | 768px（`md`）を基本に、必要なら 640px（`sm`） | Tailwind の標準 |

- 幅は必ず `site-container` で決めます。`max-w-[900px]` のように独自の幅を書きません。
- スマホのデザインは Figma にありません。PC の並びを縦に積むことを基本にします（お手本ページの Event Card や CTA を参照）。

---

## 5. デザイントークン

### 色

ブランド色 `primary` は Tailwind の **sky** です（`styles/renewal.css` の `@theme` で設定）。

| 用途 | トークン | Tailwind の書き方 |
| :-- | :-- | :-- |
| ブランド色（ボタン、ラベル、日付） | `primary-700` | `bg-primary-700` / `text-primary-700` |
| ボタンにマウスを乗せたとき | `primary-800` | |
| ボタンを押したとき | `primary-900` | |
| 薄いブランド色の背景（CTA、選択中のメニュー） | `primary-100` | `bg-primary-100` |
| フッターの背景 | `primary-950` | `bg-primary-950` |
| 本文・見出しの文字 | `gray-800` | `text-gray-800` |
| 補足の文字（説明、会場、パンくず） | `gray-500` | `text-gray-500` |
| カードの枠線、ヘッダーの下線 | `gray-200` | `border-gray-200` |
| 押せないボタン、フッターの著作権表示 | `gray-300` | |
| ページタイトルの背景 | `stone-100` | `bg-stone-100` |
| ページの背景 | `white` | `bg-white` |

守ること。

- 色は必ずトークンで書きます。`#0069a8` や `bg-sky-700` のような直接の指定は使いません。
- 上の表にない色を使いたくなったら、人に相談します。

### 書体

- **端末に入っている書体（デバイスフォント）だけを使います。** Google Fonts などの外部サービスから書体を読み込みません。
- Figma は Noto Sans JP で作られていますが、実装では `styles/renewal.css` の `--font-sans` に並べた順（ヒラギノ角ゴ → Noto Sans JP → 游ゴシック → メイリオ……）に、端末にある書体を探して表示します。
- `<link href="https://fonts.googleapis.com/…">` や `@font-face` を足してはいけません。

### 文字の大きさと太さ

Figma の文字スタイルは、Tailwind の標準の大きさと同じです。

| 用途 | 大きさ | 太さ | 行の高さ | 書き方 |
| :-- | :-- | :-- | :-- | :-- |
| ページ名（h1） | 36px（スマホ 30px） | 太字 | 1.375 | `text-3xl md:text-4xl font-bold leading-snug` |
| セクション見出し（h2） | 30px（スマホ 24px） | 太字 | 1.375 | `text-2xl sm:text-3xl font-bold leading-snug` |
| CTA の文 | 24px（スマホ 20px） | 太字 | 1.375 | `text-xl md:text-2xl font-bold leading-snug` |
| カードの名前（h3） | 18px | 太字 | 1.625 | `text-lg font-bold` |
| 本文・ボタン・メニュー | 16px | 普通／中太／太字 | 1.625 | `text-base` |
| 補足（会場など） | 14px | 普通 | 1.625 | `text-sm` |
| 英字ラベル、パンくず、小さな注記 | 12px | 太字／普通 | 1.625 | `text-xs` |

- 本文の行の高さは 1.625（`leading-relaxed`）、見出しは 1.375（`leading-snug`）です。
- `text-[17px]` のような、表にない大きさは使いません。

### 余白

Tailwind の 4px きざみ（`p-1` = 4px、`p-2` = 8px …）を使います。
Figma でよく使われている値は次のとおりです。

| 値 | 書き方 | 主な場所 |
| :-- | :-- | :-- |
| 4px | `gap-1` | 英字ラベルと見出しの間 |
| 8px | `gap-2` | メニュー同士の間 |
| 12px | `gap-3` | ページタイトルの中の行の間 |
| 24px | `gap-6` | フッターの中の段の間 |
| 28px | `px-7` | カードとボタンの左右 |
| 32px | `gap-8` | セクションの中の部品の間 |
| 56px／80px | `py-14`／`py-20` | セクションの上下 |

- `mt-[13px]` のような、4px きざみから外れた値は使いません（例外は部品の中だけ。「6. 部品」の rounded-button を参照）。

### 角丸

| 用途 | 値 | 書き方 |
| :-- | :-- | :-- |
| ボタン、メニュー | まん丸 | `rounded-full` |
| カード | 12px | `rounded-xl` |
| CTA の帯 | 16px | `rounded-2xl` |

---

## 6. 部品（コンポーネント）

部品は `src/_includes/renewal/components.njk` にまとまっています。
ページの先頭で `{% import "renewal/components.njk" as ui %}` と書いてから使います。

| 部品 | Figma の名前 | 書き方 | いつ使う？ |
| :-- | :-- | :-- | :-- |
| ボタン | rounded-button（button） | `{{ ui.button("文字", "/リンク先/") }}` | その場面でいちばん勧めたい操作。**1つの場面に1つまで** |
| 枠線ボタン | rounded-button（outlined-button） | `{{ ui.outlinedButton("文字", "/リンク先/") }}` | ボタンと並べる2番目の操作 |
| メニュー | nav-button | （レイアウトが自動で使う） | ヘッダーのメニュー |
| ページタイトル | Page Title | `{{ ui.pageTitle("LABEL", "ページ名", "説明文") }}` | ページのいちばん上に1つ |
| セクション見出し | Section Heading | `{{ ui.sectionHeading("LABEL", "見出し") }}` | セクションの先頭 |
| イベントカード | Event Card | `{{ ui.eventCard("2026-11-14", "名前", "会場") }}` | 勉強会・お知らせの1件分 |
| CTA | CTA | `{{ ui.cta("文", "ボタンの文字", "/リンク先/") }}` | ページの最後。参加などの行動をうながす |
| ヘッダー／フッター | Site Header／Site Footer | （レイアウトに入っている） | すべてのページ |

### rounded-button の見た目（Figma どおりに固定）

| 状態 | ボタン | 枠線ボタン |
| :-- | :-- | :-- |
| ふだん | 背景 `primary-700`、白い文字 | 背景 白、枠と文字 `primary-700` |
| マウスを乗せたとき | 背景 `primary-800` | 背景 `primary-100`、枠と文字 `primary-800` |
| 押したとき | 背景 `primary-900` | 背景 `primary-100`、枠と文字 `primary-900` |
| 押せないとき | 背景 `gray-300`、白い文字 | — |

- 大きさは高さ 54px（文字 16px 太字、上下 14px、左右 28px）、角は `rounded-full` です。
- 枠線ボタンは枠線 1px のぶん余白を 1px 減らし、ボタンと同じ大きさにそろえています。
- Jumpu UI の `jumpu-button`／`jumpu-outlined-button` を土台にして、Tailwind のユーティリティで Figma の色に合わせています（Jumpu UI そのままだと、マウスを乗せたときの色が明るさの変化で表されるため）。
- **ページ側でボタンにクラスを足して見た目を変えてはいけません。** 変えたいときは部品の定義を直し、Figma と合っているか確認します。

### 部品のルール

- 部品で済むところは、部品を使います。同じ見た目を HTML で一から組み直しません。
- `jumpu-button-primary` や `btn-small` のような、独自のクラス名を作りません。
- `jumpu-` で始まるクラス名を自分で作りません（Jumpu UI の部品と見分けがつかなくなるため）。
- 新しい部品が必要になったら、まず Figma に部品があるか確認します。ふだんは人に相談してから `components.njk` に足しますが、講座のIssue対応では止まらずに足して、作ったものをPRで報告します。

### Jumpu UI について

- Jumpu UI はツクロアが公開しているデザインシステムです（https://jumpu-ui.pages.dev/）。
- Jumpu UI の部品（Card、Tag、Input など）を使うときは、ドキュメントの例と同じ HTML の組み立てにします。
- 大きさ・余白・色の調整は、Tailwind のユーティリティで行います（部品の CSS を上書きする CSS を書かない）。
- ブランド色の変更は `styles/renewal.css` の `@theme` だけで行います。

---

## 7. 画像と絵文字

- ロゴは `images/renewal/` の SVG を使います（ヘッダーは濃い色、フッターは白）。`width` と `height` は変えません。
- 見出しの前の絵文字（☕ 📍 など）は飾りなので、`aria-hidden="true"` をつけます。

---

## 8. 仕上げのチェックリスト

- [ ] トップページ刷新のIssue以外では、古いページ（`/`、`/404.html`）の見た目が変わっていない（トップページ刷新のIssueでは、`/` の変更を確認している）
- [ ] レイアウトは `renewal.njk` を使っている
- [ ] 幅は `site-container` で決めている
- [ ] 色はトークンだけで、直接の色指定がない
- [ ] 文字の大きさと余白は、このガイドラインの表にあるものだけ
- [ ] 外部の書体（Google Fonts など）を読み込んでいない
- [ ] 部品で済むところは部品を使っている
- [ ] 塗りのボタンは1つの場面に1つまで
- [ ] スマホの幅（390px くらい）でも崩れていない
- [ ] PR の Cloudflare プレビューで見た目を確認した
