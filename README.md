# ChillHaus Network

[日本語](#日本語) | [English](#english)

**サイト / Live:** https://loquacious-sunburst-8498dd.netlify.app/

---

## 日本語

在日ネパール人向けの音楽・カルチャーイベントを企画しているグループ「ChillHaus Network」の公式Webサイトです。グループの中でWeb担当として制作しました。

### ページ構成

- **Home**：トップ動画、グループの紹介、SNSへのリンク
- **Events**：開催予定のイベントと、これまでに開催したイベントの一覧（詳細はモーダルで表示）
- **About**：グループの紹介、メンバー
- **Contact**：問い合わせ先

### 使用技術

- HTML、CSS、JavaScript（フレームワークなし）
- 公開：Netlify

### 工夫した点

- スマートフォンではハンバーガーメニューに切り替わるレスポンシブ対応
- スクロールに合わせて要素が表示されるアニメーション（IntersectionObserver）
- トップ動画は `muted` / `playsinline` を付けて、スマホでも自動再生されるようにしました

### ローカルでの確認

`index.html` をブラウザで開くだけです。

### 補足

GitHub版では、ファイルサイズの都合でトップ動画を圧縮し、BGMの音声ファイルは含めていません。

---

## English

The official website of ChillHaus Network, a group that organizes Nepali music and culture events in Japan. I built it as the group's web person.

### Pages

- **Home**: hero video, intro to the group, social links
- **Events**: upcoming events and past events (details open in a modal)
- **About**: the group and its members
- **Contact**: how to reach us

### Built with

- Plain HTML, CSS and JavaScript (no frameworks)
- Hosted on Netlify

### Notes

- Responsive layout with a hamburger menu on phones
- Scroll-in animations using IntersectionObserver
- The hero video uses `muted` and `playsinline` so it autoplays on phones too
- In this repo the hero video is compressed and the background music files are left out to keep the size down

### Running it locally

Open `index.html` in a browser.
