export type CardTheme = "cream" | "sunset" | "mint" | "mochi";

export type RenderOpts = {
  text: string;
  situationLabel: string;
  toneLabel: string;
  theme?: CardTheme;
};

export const CARD_THEMES: { id: CardTheme; label: string; emoji: string }[] = [
  { id: "cream",  label: "ふんわり",   emoji: "🌸" },
  { id: "sunset", label: "ゆうやけ",   emoji: "🌇" },
  { id: "mint",   label: "ミント",     emoji: "🌿" },
  { id: "mochi",  label: "もちもち",   emoji: "🍡" },
];

type ThemePalette = {
  gradient: [number, string][];
  cardFill: string;
  cardShadow: string;
  text: string;
  tagBg: string;
  tagText: string;
  accent: string;
  decorA: string;
  decorB: string;
  manbouBody: string;
  manbouFin: string;
};

const PALETTES: Record<CardTheme, ThemePalette> = {
  cream: {
    gradient: [[0, "#FFF7EC"], [0.45, "#FFD9C7"], [0.75, "#FF9A8B"], [1, "#FFD3E0"]],
    cardFill: "rgba(255,255,255,0.92)",
    cardShadow: "rgba(180,120,130,0.25)",
    text: "#5B4A56",
    tagBg: "#FFF7EC",
    tagText: "#FF8A75",
    accent: "rgba(91,74,86,0.5)",
    decorA: "rgba(255,255,255,0.35)",
    decorB: "rgba(255,255,255,0.22)",
    manbouBody: "#FFD9C7",
    manbouFin: "#FFB8A3",
  },
  sunset: {
    gradient: [[0, "#FFE5B4"], [0.4, "#FFB387"], [0.75, "#E07A8B"], [1, "#7E5C8E"]],
    cardFill: "rgba(255,250,245,0.94)",
    cardShadow: "rgba(80,40,80,0.3)",
    text: "#4A3450",
    tagBg: "#FFE3D1",
    tagText: "#C95A6B",
    accent: "rgba(74,52,80,0.55)",
    decorA: "rgba(255,220,180,0.5)",
    decorB: "rgba(126,92,142,0.25)",
    manbouBody: "#FFC9B0",
    manbouFin: "#E89F86",
  },
  mint: {
    gradient: [[0, "#EEFBF1"], [0.4, "#CDEFE0"], [0.75, "#9CD8D8"], [1, "#CFE4F5"]],
    cardFill: "rgba(255,255,255,0.94)",
    cardShadow: "rgba(80,140,140,0.25)",
    text: "#3F5E5A",
    tagBg: "#EEFBF1",
    tagText: "#3F8E8E",
    accent: "rgba(63,94,90,0.5)",
    decorA: "rgba(255,255,255,0.4)",
    decorB: "rgba(156,216,216,0.4)",
    manbouBody: "#D6F0E2",
    manbouFin: "#9CD8C5",
  },
  mochi: {
    gradient: [[0, "#FFF1F4"], [0.5, "#FFE0EB"], [1, "#FBD5E6"]],
    cardFill: "rgba(255,255,255,0.95)",
    cardShadow: "rgba(200,140,170,0.25)",
    text: "#6E4F60",
    tagBg: "#FFE9F1",
    tagText: "#D26FA0",
    accent: "rgba(110,79,96,0.5)",
    decorA: "rgba(255,255,255,0.55)",
    decorB: "rgba(251,213,230,0.7)",
    manbouBody: "#FFE0EB",
    manbouFin: "#FFC6DA",
  },
};

const SIZE = 1080;
const CARD_INSET = 80;

function wrapJp(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const lines: string[] = [];
  for (const para of text.split("\n")) {
    if (para === "") {
      lines.push("");
      continue;
    }
    let buf = "";
    for (const ch of Array.from(para)) {
      const next = buf + ch;
      if (ctx.measureText(next).width > maxWidth && buf.length > 0) {
        lines.push(buf);
        buf = ch;
      } else {
        buf = next;
      }
    }
    if (buf.length > 0) lines.push(buf);
  }
  return lines;
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawManbou(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  scale: number,
  palette: ThemePalette
) {
  const s = scale;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(s, s);

  // body
  ctx.fillStyle = palette.manbouBody;
  ctx.beginPath();
  ctx.ellipse(0, 0, 64, 52, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = palette.manbouFin;
  ctx.stroke();

  // top fin
  ctx.fillStyle = palette.manbouFin;
  ctx.beginPath();
  ctx.moveTo(-14, -50);
  ctx.quadraticCurveTo(-6, -76, 8, -68);
  ctx.quadraticCurveTo(18, -58, 10, -42);
  ctx.closePath();
  ctx.fill();

  // bottom fin
  ctx.beginPath();
  ctx.moveTo(-14, 50);
  ctx.quadraticCurveTo(-6, 76, 8, 68);
  ctx.quadraticCurveTo(18, 58, 10, 42);
  ctx.closePath();
  ctx.fill();

  // clavus
  ctx.beginPath();
  ctx.moveTo(58, -22);
  ctx.quadraticCurveTo(96, -34, 100, 0);
  ctx.quadraticCurveTo(96, 34, 58, 22);
  ctx.quadraticCurveTo(64, 0, 58, -22);
  ctx.closePath();
  ctx.fill();

  // eye
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.arc(-30, -4, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#5B4A56";
  ctx.beginPath();
  ctx.arc(-32, -1, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.arc(-34, -4, 2.5, 0, Math.PI * 2);
  ctx.fill();

  // blush
  ctx.fillStyle = "rgba(255,154,139,0.55)";
  ctx.beginPath();
  ctx.ellipse(-42, 22, 8, 4, 0, 0, Math.PI * 2);
  ctx.fill();

  // mouth
  ctx.strokeStyle = "#5B4A56";
  ctx.lineWidth = 2.2;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(-58, 14);
  ctx.quadraticCurveTo(-50, 20, -42, 14);
  ctx.stroke();

  ctx.restore();
}

const FONT_STACK =
  '"Zen Maru Gothic", "Hiragino Maru Gothic ProN", "ヒラギノ丸ゴ ProN", "Rounded Mplus 1c", system-ui, sans-serif';

async function ensureFontLoaded() {
  if (typeof document === "undefined" || !("fonts" in document)) return;
  try {
    await Promise.all([
      document.fonts.load('700 36px "Zen Maru Gothic"'),
      document.fonts.load('500 32px "Zen Maru Gothic"'),
      document.fonts.load('400 22px "Zen Maru Gothic"'),
    ]);
    await document.fonts.ready;
  } catch {
    /* fall back to system font */
  }
}

export async function renderExcuseImage(opts: RenderOpts): Promise<Blob> {
  await ensureFontLoaded();
  const palette = PALETTES[opts.theme ?? "cream"];

  const canvas = document.createElement("canvas");
  canvas.width = SIZE;
  canvas.height = SIZE;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("canvas context unavailable");

  // 背景グラデ
  const grad = ctx.createLinearGradient(0, 0, SIZE, SIZE);
  for (const [stop, color] of palette.gradient) grad.addColorStop(stop, color);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, SIZE, SIZE);

  // やわらか装飾
  ctx.fillStyle = palette.decorA;
  ctx.beginPath();
  ctx.arc(SIZE * 0.16, SIZE * 0.18, 120, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = palette.decorB;
  ctx.beginPath();
  ctx.arc(SIZE * 0.86, SIZE * 0.84, 170, 0, Math.PI * 2);
  ctx.fill();

  // 装飾の小ドット
  ctx.fillStyle = palette.decorA;
  for (const [x, y, r] of [
    [SIZE * 0.82, SIZE * 0.14, 14],
    [SIZE * 0.12, SIZE * 0.78, 10],
    [SIZE * 0.92, SIZE * 0.5, 8],
  ] as [number, number, number][]) {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // カード
  const cardX = CARD_INSET;
  const cardY = CARD_INSET + 40;
  const cardW = SIZE - CARD_INSET * 2;
  const cardH = SIZE - (CARD_INSET + 40) * 2 + 40;
  ctx.save();
  ctx.shadowColor = palette.cardShadow;
  ctx.shadowBlur = 30;
  ctx.shadowOffsetY = 8;
  ctx.fillStyle = palette.cardFill;
  roundRect(ctx, cardX, cardY, cardW, cardH, 48);
  ctx.fill();
  ctx.restore();

  // まんぼう
  drawManbou(ctx, SIZE / 2, cardY + 132, 1.05, palette);

  // タイトル
  ctx.fillStyle = palette.text;
  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";
  ctx.font = `700 36px ${FONT_STACK}`;
  ctx.fillText("言い訳まんぼう", SIZE / 2, cardY + 220);

  // タグ
  ctx.font = `600 24px ${FONT_STACK}`;
  const tag = `${opts.situationLabel} ・ ${opts.toneLabel}`;
  const tagWidth = ctx.measureText(tag).width + 48;
  const tagX = SIZE / 2 - tagWidth / 2;
  const tagY = cardY + 246;
  ctx.fillStyle = palette.tagBg;
  roundRect(ctx, tagX, tagY, tagWidth, 42, 21);
  ctx.fill();
  ctx.fillStyle = palette.tagText;
  ctx.fillText(tag, SIZE / 2, tagY + 29);

  // 本文
  ctx.fillStyle = palette.text;
  ctx.textAlign = "left";
  const bodyX = cardX + 64;
  const bodyMaxWidth = cardW - 128;
  const bodyTop = cardY + 330;
  const bodyBottom = cardY + cardH - 100;
  const bodyAvailH = bodyBottom - bodyTop;

  const sizes = [40, 36, 32, 28, 24, 20];
  let chosen = { size: sizes[sizes.length - 1], lines: [] as string[], lh: 0 };
  for (const size of sizes) {
    ctx.font = `500 ${size}px ${FONT_STACK}`;
    const lh = Math.round(size * 1.55);
    const lines = wrapJp(ctx, opts.text, bodyMaxWidth);
    if (lines.length * lh <= bodyAvailH) {
      chosen = { size, lines, lh };
      break;
    }
    chosen = { size, lines, lh };
  }
  ctx.font = `500 ${chosen.size}px ${FONT_STACK}`;
  chosen.lines.forEach((line, i) => {
    ctx.fillText(line, bodyX, bodyTop + i * chosen.lh + chosen.size);
  });

  // フッタ
  ctx.font = `400 22px ${FONT_STACK}`;
  ctx.fillStyle = palette.accent;
  ctx.textAlign = "center";
  ctx.fillText(
    "言い訳まんぼう  ・  無理しないで、ね。",
    SIZE / 2,
    cardY + cardH - 36
  );

  return await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(blob);
      else reject(new Error("toBlob failed"));
    }, "image/png");
  });
}

function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      const comma = result.indexOf(",");
      resolve(comma >= 0 ? result.slice(comma + 1) : result);
    };
    reader.onerror = () => reject(reader.error ?? new Error("read failed"));
    reader.readAsDataURL(blob);
  });
}

function isNative(): boolean {
  return typeof window !== "undefined" && !!window.Capacitor?.isNativePlatform?.();
}

async function nativeSaveAndShare(blob: Blob, filename: string, title: string) {
  const [{ Filesystem, Directory }, { Share }] = await Promise.all([
    import("@capacitor/filesystem"),
    import("@capacitor/share"),
  ]);
  const data = await blobToBase64(blob);
  const written = await Filesystem.writeFile({
    path: filename,
    data,
    directory: Directory.Cache,
  });
  try {
    await Share.share({
      title,
      text: "言い訳まんぼうで作りました",
      files: [written.uri],
      dialogTitle: "シェアする",
    });
  } catch (err) {
    // ユーザーがキャンセル等 — ファイルは Cache に残っている
    const msg = err instanceof Error ? err.message : String(err);
    if (!/cancel/i.test(msg)) throw err;
  }
}

function webDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 0);
}

export async function saveOrShareBlob(
  blob: Blob,
  filename: string,
  title = "言い訳カード"
): Promise<void> {
  if (isNative()) {
    await nativeSaveAndShare(blob, filename, title);
    return;
  }
  webDownload(blob, filename);
}

/** @deprecated use saveOrShareBlob */
export function downloadBlob(blob: Blob, filename: string): void {
  webDownload(blob, filename);
}
