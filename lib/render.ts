export type RenderOpts = {
  text: string;
  situationLabel: string;
  toneLabel: string;
};

const SIZE = 1080;
const PADDING = 64;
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

export async function renderExcuseImage(opts: RenderOpts): Promise<Blob> {
  const canvas = document.createElement("canvas");
  canvas.width = SIZE;
  canvas.height = SIZE;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("canvas context unavailable");

  // 背景グラデ
  const grad = ctx.createLinearGradient(0, 0, SIZE, SIZE);
  grad.addColorStop(0, "#FFF7EC");
  grad.addColorStop(0.45, "#FFD9C7");
  grad.addColorStop(0.75, "#FF9A8B");
  grad.addColorStop(1, "#FFD3E0");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, SIZE, SIZE);

  // やわらかい円 (装飾)
  ctx.fillStyle = "rgba(255,255,255,0.35)";
  ctx.beginPath();
  ctx.arc(SIZE * 0.18, SIZE * 0.18, 110, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,0.22)";
  ctx.beginPath();
  ctx.arc(SIZE * 0.88, SIZE * 0.82, 160, 0, Math.PI * 2);
  ctx.fill();

  // カード
  const cardX = CARD_INSET;
  const cardY = CARD_INSET + 40;
  const cardW = SIZE - CARD_INSET * 2;
  const cardH = SIZE - (CARD_INSET + 40) * 2 + 40;
  ctx.save();
  ctx.shadowColor = "rgba(180, 120, 130, 0.25)";
  ctx.shadowBlur = 30;
  ctx.shadowOffsetY = 8;
  ctx.fillStyle = "rgba(255,255,255,0.92)";
  roundRect(ctx, cardX, cardY, cardW, cardH, 48);
  ctx.fill();
  ctx.restore();

  const fontStack =
    '"Hiragino Maru Gothic ProN", "ヒラギノ丸ゴ ProN", "Zen Maru Gothic", "Rounded Mplus 1c", system-ui, sans-serif';

  // ヘッダ：🐟 + タイトル
  ctx.fillStyle = "#5B4A56";
  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";

  ctx.font = `64px ${fontStack}`;
  ctx.fillText("🐟", SIZE / 2, cardY + 110);

  ctx.font = `700 36px ${fontStack}`;
  ctx.fillStyle = "#5B4A56";
  ctx.fillText("言い訳まんぼう", SIZE / 2, cardY + 162);

  // タグ
  ctx.font = `600 24px ${fontStack}`;
  const tag = `${opts.situationLabel} ・ ${opts.toneLabel}`;
  const tagWidth = ctx.measureText(tag).width + 48;
  const tagX = SIZE / 2 - tagWidth / 2;
  const tagY = cardY + 192;
  ctx.fillStyle = "#FFF7EC";
  roundRect(ctx, tagX, tagY, tagWidth, 42, 21);
  ctx.fill();
  ctx.fillStyle = "#FF8A75";
  ctx.fillText(tag, SIZE / 2, tagY + 29);

  // 本文
  ctx.fillStyle = "#5B4A56";
  ctx.textAlign = "left";
  const bodyX = cardX + 64;
  const bodyMaxWidth = cardW - 128;
  const bodyTop = cardY + 280;
  const bodyBottom = cardY + cardH - 100;
  const bodyAvailH = bodyBottom - bodyTop;

  // フォントサイズを段階的に縮めて収める
  const sizes = [40, 36, 32, 28, 24];
  let chosen = { size: sizes[sizes.length - 1], lines: [] as string[], lh: 0 };
  for (const size of sizes) {
    ctx.font = `500 ${size}px ${fontStack}`;
    const lh = Math.round(size * 1.55);
    const lines = wrapJp(ctx, opts.text, bodyMaxWidth);
    if (lines.length * lh <= bodyAvailH) {
      chosen = { size, lines, lh };
      break;
    }
    chosen = { size, lines, lh };
  }
  ctx.font = `500 ${chosen.size}px ${fontStack}`;
  chosen.lines.forEach((line, i) => {
    ctx.fillText(line, bodyX, bodyTop + i * chosen.lh + chosen.size);
  });

  // フッタ
  ctx.font = `400 22px ${fontStack}`;
  ctx.fillStyle = "rgba(91,74,86,0.5)";
  ctx.textAlign = "center";
  ctx.fillText("言い訳まんぼう  ・  無理しないで、ね。", SIZE / 2, cardY + cardH - 36);

  return await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(blob);
      else reject(new Error("toBlob failed"));
    }, "image/png");
  });
}

export function downloadBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 0);
}
