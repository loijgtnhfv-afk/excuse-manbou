"use client";

import { useEffect, useMemo, useState } from "react";
import {
  SITUATIONS,
  TONES,
  type Situation,
  type Tone,
  generateExcuses,
  generateOne,
  getQuickSorry,
  situationLabel as labelOf,
  toneLabel as toneLabelOf,
} from "@/lib/excuses";
import {
  type SavedExcuse,
  addHistory,
  clearHistory,
  getFavorites,
  getHistory,
  makeId,
  removeFavorite,
  removeHistory,
  toggleFavorite,
} from "@/lib/storage";
import {
  CARD_THEMES,
  type CardTheme,
  renderExcuseImage,
  saveOrShareBlob,
} from "@/lib/render";
import { tapLight, tapMedium, tapSuccess } from "@/lib/haptics";
import ManbouSvg from "@/components/ManbouSvg";

type Tab = "generate" | "history" | "favorites";

function useCopy() {
  const [copied, setCopied] = useState<Record<string, boolean>>({});

  const copy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    setCopied((s) => ({ ...s, [key]: true }));
    setTimeout(() => {
      setCopied((s) => ({ ...s, [key]: false }));
    }, 1600);
  };

  return { copied, copy };
}

const TONE_INDEX: Record<Tone, number> = { keigo: 0, normal: 1, frank: 2 };
const TONE_BY_INDEX: Tone[] = ["keigo", "normal", "frank"];

export default function Page() {
  const [tab, setTab] = useState<Tab>("generate");
  const [situation, setSituation] = useState<Situation>("late");
  const [tone, setTone] = useState<Tone>("keigo");
  const [detail, setDetail] = useState("");
  const [customLabel, setCustomLabel] = useState("");
  const [results, setResults] = useState<SavedExcuse[]>([]);
  const [rolling, setRolling] = useState(false);
  const [history, setHistory] = useState<SavedExcuse[]>([]);
  const [favorites, setFavorites] = useState<SavedExcuse[]>([]);
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [cardTheme, setCardTheme] = useState<CardTheme>("cream");
  const { copied, copy } = useCopy();

  useEffect(() => {
    setHistory(getHistory());
    setFavorites(getFavorites());
  }, []);

  const handleGenerate = () => {
    if (rolling) return;
    setRolling(true);
    void tapMedium();
    const items: SavedExcuse[] = generateExcuses(
      situation,
      tone,
      detail,
      customLabel
    ).map((text) => ({
      id: makeId(),
      text,
      situation,
      tone,
      customLabel: situation === "custom" ? customLabel.trim() : undefined,
      createdAt: Date.now(),
    }));
    window.setTimeout(() => {
      setResults(items);
      setHistory(addHistory(items));
      setRolling(false);
      void tapSuccess();
    }, 520);
  };

  const handleReroll = (idx: number) => {
    void tapLight();
    const text = generateOne(situation, tone, detail, customLabel);
    const fresh: SavedExcuse = {
      id: makeId(),
      text,
      situation,
      tone,
      customLabel: situation === "custom" ? customLabel.trim() : undefined,
      createdAt: Date.now(),
    };
    setResults((prev) => prev.map((r, i) => (i === idx ? fresh : r)));
    setHistory(addHistory([fresh]));
  };

  const handleQuickSorry = async () => {
    void tapMedium();
    const text = getQuickSorry(tone);
    await copy("quick", text);
  };

  const handleToggleFav = (item: SavedExcuse) => {
    setFavorites(toggleFavorite(item));
  };

  const handleRemoveHistory = (id: string) => {
    setHistory(removeHistory(id));
  };

  const handleClearHistory = () => {
    if (!confirm("履歴を全部消す？")) return;
    clearHistory();
    setHistory([]);
  };

  const handleRemoveFav = (id: string) => {
    setFavorites(removeFavorite(id));
  };

  const handleDownload = async (item: SavedExcuse) => {
    setDownloadingId(item.id);
    void tapLight();
    try {
      const blob = await renderExcuseImage({
        text: item.text,
        situationLabel: labelOf(item.situation, item.customLabel),
        toneLabel: toneLabelOf(item.tone),
        theme: cardTheme,
      });
      await saveOrShareBlob(
        blob,
        `excuse-${cardTheme}-${Date.now()}.png`,
        "言い訳カード"
      );
    } catch (e) {
      alert("画像の書き出しに失敗しました…");
      console.error(e);
    } finally {
      setDownloadingId(null);
    }
  };

  const currentSituationLabel = useMemo(
    () => labelOf(situation, customLabel),
    [situation, customLabel]
  );

  return (
    <main className="min-h-screen px-5 pb-24 pt-10 sm:px-8">
      <div className="mx-auto max-w-2xl">
        <header className="mb-6 text-center fade-in">
          <div className="mx-auto mb-1 manbou-float">
            <ManbouSvg size={144} />
          </div>
          <h1 className="text-3xl font-bold tracking-wide text-softink sm:text-4xl">
            言い訳まんぼう
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-softink/70">
            しんどい時の謝罪と言い訳、そっと用意しておきました。
            <br />
            深呼吸して、いちばん近いのを選んでね。
          </p>
        </header>

        {/* タブ */}
        <nav className="mb-6 grid grid-cols-3 gap-1 rounded-cushion bg-white/60 p-1 backdrop-blur-sm">
          {(
            [
              { id: "generate"  as Tab, label: "✨ 生成" },
              { id: "history"   as Tab, label: `🕘 履歴 ${history.length || ""}` },
              { id: "favorites" as Tab, label: `⭐ お気に入り ${favorites.length || ""}` },
            ]
          ).map((t) => {
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => { void tapLight(); setTab(t.id); }}
                className={[
                  "rounded-cushion px-2 py-2 text-xs font-bold transition sm:text-sm",
                  active
                    ? "bg-gradient-to-r from-coral to-sakura text-white shadow-soft"
                    : "text-softink hover:bg-white/80",
                ].join(" ")}
              >
                {t.label}
              </button>
            );
          })}
        </nav>

        {tab === "generate" && (
          <>
            {/* とにかく謝るボタン */}
            <section className="mb-8 fade-in">
              <button
                type="button"
                onClick={handleQuickSorry}
                className="w-full rounded-cushion bg-gradient-to-r from-coral to-sakura px-6 py-5 text-lg font-bold text-white shadow-soft transition active:scale-[0.98] hover:brightness-105"
              >
                {copied.quick
                  ? "✅ コピーしたよ。深呼吸…！"
                  : "🙇 とにかく謝る（即コピー）"}
              </button>
              <p className="mt-2 text-center text-xs text-softink/60">
                考える元気がない時はこれ。クリップボードに入ります。
              </p>
            </section>

            {/* 状況選択 */}
            <section className="mb-6 rounded-cushion bg-white/70 p-5 shadow-softer backdrop-blur-sm fade-in">
              <h2 className="mb-3 text-sm font-bold text-softink">
                どんな状況？
              </h2>
              <div className="flex flex-wrap gap-2">
                {SITUATIONS.map((s) => {
                  const active = s.id === situation;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setSituation(s.id)}
                      className={[
                        "rounded-cushion px-4 py-2 text-sm font-medium transition",
                        active
                          ? "bg-coral text-white shadow-soft"
                          : "bg-white/80 text-softink hover:bg-white",
                      ].join(" ")}
                    >
                      <span className="mr-1">{s.emoji}</span>
                      {s.label}
                    </button>
                  );
                })}
              </div>
              {situation === "custom" && (
                <div className="mt-4">
                  <label htmlFor="custom" className="mb-2 block text-xs font-bold text-softink">
                    状況の名前（例：ドタキャン、寝坊、約束破り…）
                  </label>
                  <input
                    id="custom"
                    type="text"
                    value={customLabel}
                    onChange={(e) => setCustomLabel(e.target.value)}
                    placeholder="やってしまったこと"
                    className="w-full rounded-cushion border border-white/80 bg-white/80 px-4 py-2 text-sm text-softink placeholder:text-muted/70 focus:border-coral focus:outline-none focus:ring-2 focus:ring-coral/30"
                  />
                </div>
              )}
            </section>

            {/* トーンスライダー */}
            <section className="mb-6 rounded-cushion bg-white/70 p-5 shadow-softer backdrop-blur-sm fade-in">
              <div className="mb-3 flex items-center justify-between">
                <h2 className="text-sm font-bold text-softink">トーン</h2>
                <span className="text-xs font-bold text-coral">
                  {TONES.find((t) => t.id === tone)?.emoji}{" "}
                  {TONES.find((t) => t.id === tone)?.label}
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={2}
                step={1}
                value={TONE_INDEX[tone]}
                onChange={(e) => setTone(TONE_BY_INDEX[Number(e.target.value)])}
                aria-label="トーン調整"
                className="manbou-slider w-full"
              />
              <div className="mt-2 flex justify-between text-[11px] text-softink/70">
                {TONES.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTone(t.id)}
                    className={[
                      "rounded-cushion px-2 py-1 transition",
                      tone === t.id
                        ? "font-bold text-coral"
                        : "hover:text-softink",
                    ].join(" ")}
                  >
                    {t.emoji} {t.short}
                  </button>
                ))}
              </div>
            </section>

            {/* 詳細入力 */}
            <section className="mb-6 rounded-cushion bg-white/70 p-5 shadow-softer backdrop-blur-sm fade-in">
              <label htmlFor="detail" className="mb-2 block text-sm font-bold text-softink">
                詳細（任意）
              </label>
              <textarea
                id="detail"
                value={detail}
                onChange={(e) => setDetail(e.target.value)}
                placeholder="例：明日の朝イチには出します／30分くらいで着けます など"
                rows={3}
                className="w-full resize-none rounded-cushion border border-white/80 bg-white/80 px-4 py-3 text-sm text-softink placeholder:text-muted/70 focus:border-coral focus:outline-none focus:ring-2 focus:ring-coral/30"
              />
              <p className="mt-2 text-xs text-softink/60">
                空欄でもOK。書いた内容は自然に文中に入ります。
              </p>
            </section>

            {/* 生成ボタン */}
            <section className="mb-8 fade-in">
              <button
                type="button"
                onClick={handleGenerate}
                disabled={rolling}
                className="w-full rounded-cushion bg-white px-6 py-4 text-base font-bold text-softink shadow-softer transition active:scale-[0.98] hover:bg-cream disabled:opacity-70"
              >
                {rolling
                  ? "🎲 ガチャ中…"
                  : `🎲 ${currentSituationLabel}の言い訳を 3 パターン生成`}
              </button>
            </section>

            {/* 結果 */}
            {rolling && (
              <section className="space-y-4">
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    className="rounded-cushion bg-white/60 p-5 shadow-softer backdrop-blur-sm"
                    style={{ animationDelay: `${i * 60}ms` }}
                  >
                    <div className="mb-3 h-3 w-20 animate-pulse rounded-full bg-sakura/60" />
                    <div className="space-y-2">
                      <div className="h-3 w-full animate-pulse rounded-full bg-sakura/40" />
                      <div className="h-3 w-11/12 animate-pulse rounded-full bg-sakura/40" />
                      <div className="h-3 w-9/12 animate-pulse rounded-full bg-sakura/40" />
                    </div>
                  </div>
                ))}
              </section>
            )}

            {!rolling && results.length > 0 && (
              <section className="space-y-4">
                <div className="rounded-cushion bg-white/70 p-4 shadow-softer backdrop-blur-sm">
                  <h3 className="mb-2 text-xs font-bold text-softink">
                    🎨 画像保存のテーマ
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {CARD_THEMES.map((t) => {
                      const active = cardTheme === t.id;
                      return (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => setCardTheme(t.id)}
                          className={[
                            "rounded-cushion px-3 py-1.5 text-xs font-bold transition",
                            active
                              ? "bg-coral text-white shadow-soft"
                              : "bg-white/80 text-softink hover:bg-white",
                          ].join(" ")}
                        >
                          {t.emoji} {t.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
                <h2 className="text-sm font-bold text-softink">
                  できたよ。気に入ったのを選んでね。
                </h2>
                {results.map((item, i) => (
                  <ResultCard
                    key={item.id}
                    item={item}
                    index={i}
                    copied={!!copied[item.id]}
                    fav={favorites.some((f) => f.id === item.id)}
                    downloading={downloadingId === item.id}
                    onCopy={() => copy(item.id, item.text)}
                    onReroll={() => handleReroll(i)}
                    onToggleFav={() => handleToggleFav(item)}
                    onDownload={() => handleDownload(item)}
                  />
                ))}
                <p className="pt-2 text-center text-xs text-softink/60">
                  カード下の🎲で1枚だけ振り直し、🖼️でPNG書き出しできるよ。
                </p>
              </section>
            )}
          </>
        )}

        {tab === "history" && (
          <SavedList
            items={history}
            empty="まだ履歴はないよ。生成タブで作ってみてね。"
            actionLabel="削除"
            favIds={favorites.map((f) => f.id)}
            copied={copied}
            downloadingId={downloadingId}
            onCopy={(it) => copy(it.id, it.text)}
            onRemove={handleRemoveHistory}
            onToggleFav={handleToggleFav}
            onDownload={handleDownload}
            footer={
              history.length > 0 && (
                <button
                  type="button"
                  onClick={handleClearHistory}
                  className="mx-auto mt-4 block rounded-cushion bg-white/80 px-4 py-2 text-xs font-bold text-softink/70 hover:bg-white"
                >
                  🗑️ 履歴を全部消す
                </button>
              )
            }
          />
        )}

        {tab === "favorites" && (
          <SavedList
            items={favorites}
            empty="お気に入りはまだ空っぽ。生成結果の⭐を押すと貯まります。"
            actionLabel="外す"
            favIds={favorites.map((f) => f.id)}
            copied={copied}
            downloadingId={downloadingId}
            onCopy={(it) => copy(it.id, it.text)}
            onRemove={handleRemoveFav}
            onToggleFav={handleToggleFav}
            onDownload={handleDownload}
          />
        )}

        <footer className="mt-16 text-center text-xs text-softink/50">
          無理しないで。ちゃんと休もうね。🌸
        </footer>
      </div>
    </main>
  );
}

function ResultCard({
  item,
  index,
  copied,
  fav,
  downloading,
  onCopy,
  onReroll,
  onToggleFav,
  onDownload,
}: {
  item: SavedExcuse;
  index: number;
  copied: boolean;
  fav: boolean;
  downloading: boolean;
  onCopy: () => void;
  onReroll: () => void;
  onToggleFav: () => void;
  onDownload: () => void;
}) {
  return (
    <article
      className="pop rounded-cushion bg-white/85 p-5 shadow-softer backdrop-blur-sm"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      <header className="mb-3 flex items-center justify-between">
        <span className="rounded-cushion bg-cream px-3 py-1 text-xs font-bold text-coral">
          パターン {index + 1}
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleFav}
            aria-label="お気に入り"
            className={[
              "rounded-cushion px-2.5 py-1.5 text-xs font-bold transition",
              fav
                ? "bg-sakura text-coral"
                : "bg-white/80 text-softink/60 hover:bg-white",
            ].join(" ")}
          >
            {fav ? "⭐" : "☆"}
          </button>
          <button
            type="button"
            onClick={onCopy}
            className={[
              "rounded-cushion px-3 py-1.5 text-xs font-bold transition",
              copied
                ? "bg-sakura text-softink"
                : "bg-coral text-white hover:brightness-105",
            ].join(" ")}
          >
            {copied ? "✅ コピー済み" : "📋 コピー"}
          </button>
        </div>
      </header>
      <p className="whitespace-pre-wrap text-sm leading-relaxed text-softink">
        {item.text}
      </p>
      <div className="mt-3 flex justify-end gap-2">
        <button
          type="button"
          onClick={onDownload}
          disabled={downloading}
          className="rounded-cushion bg-white/80 px-3 py-1.5 text-xs font-bold text-softink/80 hover:bg-cream disabled:opacity-60"
        >
          {downloading ? "書き出し中…" : "🖼️ 画像で保存"}
        </button>
        <button
          type="button"
          onClick={onReroll}
          className="rounded-cushion bg-white/80 px-3 py-1.5 text-xs font-bold text-softink/80 hover:bg-cream"
        >
          🎲 これだけ振り直す
        </button>
      </div>
    </article>
  );
}

function SavedList({
  items,
  empty,
  actionLabel,
  favIds,
  copied,
  downloadingId,
  onCopy,
  onRemove,
  onToggleFav,
  onDownload,
  footer,
}: {
  items: SavedExcuse[];
  empty: string;
  actionLabel: string;
  favIds: string[];
  copied: Record<string, boolean>;
  downloadingId: string | null;
  onCopy: (it: SavedExcuse) => void;
  onRemove: (id: string) => void;
  onToggleFav: (it: SavedExcuse) => void;
  onDownload: (it: SavedExcuse) => void;
  footer?: React.ReactNode;
}) {
  if (items.length === 0) {
    return (
      <section className="rounded-cushion bg-white/70 p-8 text-center text-sm text-softink/70 shadow-softer backdrop-blur-sm">
        {empty}
      </section>
    );
  }
  return (
    <section className="space-y-3">
      {items.map((it) => {
        const fav = favIds.includes(it.id);
        const isCopied = !!copied[it.id];
        const isDownloading = downloadingId === it.id;
        return (
          <article
            key={it.id}
            className="rounded-cushion bg-white/85 p-4 shadow-softer backdrop-blur-sm"
          >
            <header className="mb-2 flex items-center justify-between text-xs text-softink/60">
              <span>
                {labelOf(it.situation, it.customLabel)} ・{" "}
                {toneLabelOf(it.tone)} ・{" "}
                {new Date(it.createdAt).toLocaleString("ja-JP", {
                  month: "2-digit",
                  day: "2-digit",
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </span>
              <button
                type="button"
                onClick={() => onToggleFav(it)}
                className={[
                  "rounded-cushion px-2 py-1 text-xs font-bold transition",
                  fav ? "text-coral" : "text-softink/40 hover:text-softink",
                ].join(" ")}
              >
                {fav ? "⭐" : "☆"}
              </button>
            </header>
            <p className="whitespace-pre-wrap text-sm leading-relaxed text-softink">
              {it.text}
            </p>
            <div className="mt-3 flex flex-wrap justify-end gap-2">
              <button
                type="button"
                onClick={() => onRemove(it.id)}
                className="rounded-cushion bg-white/80 px-3 py-1.5 text-xs font-bold text-softink/60 hover:bg-cream"
              >
                {actionLabel}
              </button>
              <button
                type="button"
                onClick={() => onDownload(it)}
                disabled={isDownloading}
                className="rounded-cushion bg-white/80 px-3 py-1.5 text-xs font-bold text-softink/80 hover:bg-cream disabled:opacity-60"
              >
                {isDownloading ? "書き出し中…" : "🖼️ 画像"}
              </button>
              <button
                type="button"
                onClick={() => onCopy(it)}
                className={[
                  "rounded-cushion px-3 py-1.5 text-xs font-bold transition",
                  isCopied
                    ? "bg-sakura text-softink"
                    : "bg-coral text-white hover:brightness-105",
                ].join(" ")}
              >
                {isCopied ? "✅ コピー済み" : "📋 コピー"}
              </button>
            </div>
          </article>
        );
      })}
      {footer}
    </section>
  );
}
