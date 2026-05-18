"use client";

import { useMemo, useState } from "react";
import {
  SITUATIONS,
  type Situation,
  type Tone,
  generateExcuses,
  getQuickSorry,
} from "@/lib/excuses";

type CopyState = Record<string, boolean>;

function useCopy() {
  const [copied, setCopied] = useState<CopyState>({});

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

export default function Page() {
  const [situation, setSituation] = useState<Situation>("late");
  const [tone, setTone] = useState<Tone>("keigo");
  const [detail, setDetail] = useState("");
  const [results, setResults] = useState<string[]>([]);
  const [generation, setGeneration] = useState(0);
  const { copied, copy } = useCopy();

  const handleGenerate = () => {
    const next = generateExcuses(situation, tone, detail);
    setResults(next);
    setGeneration((g) => g + 1);
  };

  const handleQuickSorry = async () => {
    const text = getQuickSorry(tone);
    await copy("quick", text);
  };

  const situationLabel = useMemo(
    () => SITUATIONS.find((s) => s.id === situation)?.label ?? "",
    [situation]
  );

  return (
    <main className="min-h-screen px-5 pb-24 pt-10 sm:px-8">
      <div className="mx-auto max-w-2xl">
        {/* ヘッダー */}
        <header className="mb-8 text-center fade-in">
          <div className="mb-2 text-5xl">🐟</div>
          <h1 className="text-3xl font-bold tracking-wide text-softink sm:text-4xl">
            言い訳まんぼう
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-softink/70">
            しんどい時の謝罪と言い訳、そっと用意しておきました。
            <br />
            深呼吸して、いちばん近いのを選んでね。
          </p>
        </header>

        {/* とにかく謝るボタン */}
        <section className="mb-8 fade-in">
          <button
            type="button"
            onClick={handleQuickSorry}
            className="w-full rounded-cushion bg-gradient-to-r from-coral to-sakura px-6 py-5 text-lg font-bold text-white shadow-soft transition active:scale-[0.98] hover:brightness-105"
          >
            {copied.quick ? "✅ コピーしたよ。深呼吸…！" : "🙇 とにかく謝る（即コピー）"}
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
        </section>

        {/* トーン切替 */}
        <section className="mb-6 rounded-cushion bg-white/70 p-5 shadow-softer backdrop-blur-sm fade-in">
          <h2 className="mb-3 text-sm font-bold text-softink">トーン</h2>
          <div className="grid grid-cols-2 gap-2 rounded-cushion bg-white/60 p-1">
            {([
              { id: "keigo" as const,  label: "敬語（上司向け）",     emoji: "🧑‍💼" },
              { id: "frank" as const,  label: "フランク（グルチャ）", emoji: "💬" },
            ]).map((t) => {
              const active = t.id === tone;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTone(t.id)}
                  className={[
                    "rounded-cushion px-3 py-3 text-sm font-medium transition",
                    active
                      ? "bg-gradient-to-r from-coral to-sakura text-white shadow-soft"
                      : "text-softink hover:bg-white",
                  ].join(" ")}
                >
                  <span className="mr-1">{t.emoji}</span>
                  {t.label}
                </button>
              );
            })}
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
            className="w-full rounded-cushion bg-white px-6 py-4 text-base font-bold text-softink shadow-softer transition active:scale-[0.98] hover:bg-cream"
          >
            ✨ {situationLabel}の言い訳を 3 パターン生成する
          </button>
        </section>

        {/* 結果 */}
        {results.length > 0 && (
          <section className="space-y-4" key={generation}>
            <h2 className="text-sm font-bold text-softink">
              できたよ。気に入ったのを選んでね。
            </h2>
            {results.map((text, i) => {
              const key = `result-${generation}-${i}`;
              return (
                <article
                  key={key}
                  className="pop rounded-cushion bg-white/85 p-5 shadow-softer backdrop-blur-sm"
                  style={{ animationDelay: `${i * 80}ms` }}
                >
                  <header className="mb-3 flex items-center justify-between">
                    <span className="rounded-cushion bg-cream px-3 py-1 text-xs font-bold text-coral">
                      パターン {i + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() => copy(key, text)}
                      className={[
                        "rounded-cushion px-3 py-1.5 text-xs font-bold transition",
                        copied[key]
                          ? "bg-sakura text-softink"
                          : "bg-coral text-white hover:brightness-105",
                      ].join(" ")}
                    >
                      {copied[key] ? "✅ コピー済み" : "📋 コピー"}
                    </button>
                  </header>
                  <p className="whitespace-pre-wrap text-sm leading-relaxed text-softink">
                    {text}
                  </p>
                </article>
              );
            })}
            <p className="pt-2 text-center text-xs text-softink/60">
              納得いかなかったら、もう一度「生成する」を押してね。
            </p>
          </section>
        )}

        {/* フッター */}
        <footer className="mt-16 text-center text-xs text-softink/50">
          無理しないで。ちゃんと休もうね。🌸
        </footer>
      </div>
    </main>
  );
}
