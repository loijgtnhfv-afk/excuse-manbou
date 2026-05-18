#!/usr/bin/env node
/**
 * public/icon.svg を元に、Capacitor が要求する PNG を assets/ に書き出す。
 *  - assets/icon.png            (1024x1024、アイコン本体)
 *  - assets/icon-foreground.png (1024x1024、Android adaptive 用：中央62%スケール)
 *  - assets/icon-background.png (1024x1024、Android adaptive 背景：単色)
 *  - assets/splash.png          (2732x2732、ライトスプラッシュ)
 *  - assets/splash-dark.png     (2732x2732、ダークスプラッシュ)
 *
 * 生成後は `npx @capacitor/assets generate` で各プラットフォームに配置される。
 */
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
import sharp from "sharp";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, "..");
const SRC = resolve(ROOT, "public/icon.svg");
const OUT = resolve(ROOT, "assets");

const BG = "#FFF7EC";
const BG_DARK = "#3A2C36";

async function rasterize(svgBuffer, size) {
  return sharp(svgBuffer, { density: 384 })
    .resize(size, size, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toBuffer();
}

async function flat(color, size) {
  const { r, g, b } = parseHex(color);
  return sharp({
    create: { width: size, height: size, channels: 4, background: { r, g, b, alpha: 1 } },
  })
    .png()
    .toBuffer();
}

function parseHex(hex) {
  const n = parseInt(hex.replace("#", ""), 16);
  return { r: (n >> 16) & 0xff, g: (n >> 8) & 0xff, b: n & 0xff };
}

async function splash(svgBuffer, size, bg) {
  const iconSize = Math.round(size * 0.32);
  const icon = await rasterize(svgBuffer, iconSize);
  const { r, g, b } = parseHex(bg);
  return sharp({
    create: { width: size, height: size, channels: 4, background: { r, g, b, alpha: 1 } },
  })
    .composite([{ input: icon, gravity: "center" }])
    .png()
    .toBuffer();
}

async function adaptiveForeground(svgBuffer, size) {
  // Android adaptive icon は外周がトリミングされるので中央62%にロゴを置く
  const inner = Math.round(size * 0.62);
  const icon = await rasterize(svgBuffer, inner);
  return sharp({
    create: { width: size, height: size, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } },
  })
    .composite([{ input: icon, gravity: "center" }])
    .png()
    .toBuffer();
}

async function main() {
  await mkdir(OUT, { recursive: true });
  const svg = await readFile(SRC);

  console.log("→ assets/icon.png");
  await writeFile(resolve(OUT, "icon.png"), await rasterize(svg, 1024));

  console.log("→ assets/icon-foreground.png");
  await writeFile(resolve(OUT, "icon-foreground.png"), await adaptiveForeground(svg, 1024));

  console.log("→ assets/icon-background.png");
  await writeFile(resolve(OUT, "icon-background.png"), await flat(BG, 1024));

  console.log("→ assets/splash.png");
  await writeFile(resolve(OUT, "splash.png"), await splash(svg, 2732, BG));

  console.log("→ assets/splash-dark.png");
  await writeFile(resolve(OUT, "splash-dark.png"), await splash(svg, 2732, BG_DARK));

  console.log("done. 次に: npx @capacitor/assets generate");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
