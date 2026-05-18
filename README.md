# 言い訳まんぼう

しんどい時の謝罪・言い訳ジェネレーター。Next.js (App Router) + Tailwind。
ブラウザでも、PWA でも、Capacitor でネイティブアプリとしても動きます。

## 開発

```bash
npm install
npm run dev   # http://localhost:3000
```

## Web (PWA) としてデプロイ

```bash
npm run build       # 静的書き出し → out/
# out/ をそのまま静的ホスティング (Vercel / Netlify / Cloudflare Pages / S3 など) に置く
```

PWA 対応済み（`manifest.webmanifest`、Service Worker、apple-touch-icon、theme-color）。
スマホブラウザで開き「ホーム画面に追加」でフルスクリーンのアプリ風起動になります。

## スマホアプリとしてビルド (Capacitor)

ローカルマシンに以下が必要：
- iOS: macOS + Xcode (16+) + CocoaPods (`sudo gem install cocoapods`)
- Android: Android Studio + Android SDK + JDK 17

### 初回セットアップ

```bash
npm install

# iOS プロジェクトを生成 (ios/ ディレクトリができる)
npm run cap:add:ios

# Android プロジェクトを生成 (android/ ディレクトリができる)
npm run cap:add:android
```

> `ios/` と `android/` はネイティブプロジェクトのため `.gitignore` 済み。
> 各環境で `cap:add:*` を一度走らせて生成してください。

### 開発フロー

```bash
# Web を静的書き出しして同期 → Xcode を開く
npm run cap:ios

# Web を静的書き出しして同期 → Android Studio を開く
npm run cap:android

# 開かずに sync だけ
npm run cap:sync
```

Xcode / Android Studio 側で実機・シミュレータに RUN すれば動きます。

### アイコン・スプラッシュ

`public/icon.svg` (1024px 想定) を元に、各プラットフォームのアイコンを生成するなら：

```bash
npx @capacitor/assets generate --iconBackgroundColor '#FFF7EC' --splashBackgroundColor '#FFF7EC'
```

### ストア向けビルド

- iOS: Xcode で Archive → App Store Connect
- Android: Android Studio で Build → Generated Signed App Bundle

## ディレクトリ

- `app/` — Next.js App Router (page, layout, globals)
- `components/` — まんぼうSVG、Capacitor ブート
- `lib/excuses.ts` — テンプレ・生成ロジック
- `lib/storage.ts` — localStorage (履歴・お気に入り)
- `lib/render.ts` — Canvas で PNG 画像生成
- `public/` — PWA アイコン、manifest、service worker
- `capacitor.config.ts` — Capacitor 設定
