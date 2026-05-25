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

`public/icon.svg` を元に、PNG素材 (`assets/`) と各プラットフォーム用のアイコン/スプラッシュをまとめて生成します:

```bash
npm run assets
```

内訳:
- `npm run assets:source` … `scripts/gen-assets.mjs` が SVG → PNG (1024/2732) を `assets/` に焼く
- `npx @capacitor/assets generate` … `assets/` を読んで iOS/Android プロジェクトに配置

`assets/` の中身（icon.png / icon-foreground.png / icon-background.png / splash.png / splash-dark.png）は再生成可能なソース素材としてリポジトリにコミットしています。デザインを変えたい場合は `public/icon.svg` を編集して `npm run assets` を再実行してください。

### ストア向けビルド

- iOS: Xcode で Archive → App Store Connect
- Android: Android Studio で Build → Generated Signed App Bundle

## ディレクトリ

- `app/` — Next.js App Router (page, layout, globals)
- `components/` — まんぼうSVG、Capacitor ブート
- `lib/excuses.ts` — テンプレ・生成ロジック
- `lib/storage.ts` — localStorage (履歴・お気に入り)
- `lib/render.ts` — Canvas で PNG 画像生成、ネイティブ時はファイル書き出し＋シェアシート
- `lib/haptics.ts` — ネイティブ時の触覚フィードバック (Web では no-op)
- `public/` — PWA アイコン、manifest、service worker
- `assets/` — ネイティブアプリのアイコン/スプラッシュ素材PNG (自動生成、リポジトリにコミット)
- `scripts/gen-assets.mjs` — `public/icon.svg` を `assets/` の各PNGに焼くスクリプト
- `capacitor.config.ts` — Capacitor 設定

## ネイティブ機能

- **画像のシェア/保存**: ブラウザでは PNG ダウンロード、iOS/Android では `@capacitor/filesystem` でキャッシュに保存後 `@capacitor/share` でシェアシートを開きます
- **触覚フィードバック**: 言い訳生成・タブ切替・振り直し時に `@capacitor/haptics` で軽くバイブ
- **ステータスバー/スプラッシュ**: ネイティブ起動時のみ調整、Web では Service Worker 登録に分岐
