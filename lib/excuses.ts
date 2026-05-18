export type Tone = "keigo" | "frank";

export type Situation =
  | "late"
  | "sick"
  | "kibi"
  | "deadline"
  | "absent"
  | "reply"
  | "yarakashi"
  | "dotacan"
  | "custom";

export const SITUATIONS: { id: Situation; label: string; emoji: string }[] = [
  { id: "late",       label: "遅刻",       emoji: "🐢" },
  { id: "sick",       label: "体調不良",   emoji: "🌡️" },
  { id: "kibi",       label: "忌引",       emoji: "🕊️" },
  { id: "deadline",   label: "締切遅れ",   emoji: "📮" },
  { id: "absent",     label: "欠勤",       emoji: "🛏️" },
  { id: "reply",      label: "返信遅れ",   emoji: "💬" },
  { id: "yarakashi",  label: "やらかし",   emoji: "💥" },
  { id: "dotacan",    label: "ドタキャン", emoji: "🏃" },
  { id: "custom",     label: "その他",     emoji: "✍️" },
];

const pick = <T,>(arr: readonly T[]): T =>
  arr[Math.floor(Math.random() * arr.length)];

const shuffle = <T,>(arr: readonly T[]): T[] => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

type Lines = { keigo: string[]; frank: string[] };

const REASONS: Record<Exclude<Situation, "custom">, Lines> = {
  late: {
    keigo: [
      "電車が急停車してしまい、ダイヤが乱れておりまして",
      "出がけに体調がすぐれず、少し休んでから家を出ることになりまして",
      "家の鍵が見当たらず、探すのに時間を取られてしまい",
      "通勤途中で道路が混雑しており、迂回する形となってしまい",
      "アラームの設定にミスがあり、起きるのが遅れてしまいまして",
      "前の予定が押してしまい、こちらに合流するのが遅れる形となってしまい",
      "急な家庭の用事が入り、対応してから出る形になってしまいまして",
    ],
    frank: [
      "電車止まっちゃって…！",
      "今日アラームに完全に裏切られた😇",
      "鍵が行方不明で家出るの遅れた…",
      "道めっちゃ混んでて詰んでる",
      "起きたら時計の方が嘘ついてた",
      "前の予定が押しちゃって…",
      "ちょっと家のことでバタついてて、",
    ],
  },
  sick: {
    keigo: [
      "朝から熱っぽく、体温を測ったところ平熱より高い状態でして",
      "頭痛と倦怠感が抜けず、業務に集中できそうにない状況でして",
      "胃腸の調子が思わしくなく、しばらく安静にしている状況でして",
      "喉の痛みと咳が続いており、念のため外出を控えたく",
      "立ちくらみが続いており、まずは横になっておきたい状況でして",
      "昨晩から体調を崩しており、本日は無理をしない方が良さそうで",
    ],
    frank: [
      "朝から熱っぽくてしんどい…",
      "頭痛と気だるさが抜けなくて無理かも",
      "お腹こわしててちょっと動けない🥲",
      "喉やられてて声出ないレベル",
      "立ちくらみがひどくてやばい…",
      "昨日から体調ぐずぐずで…",
    ],
  },
  kibi: {
    keigo: [
      "親族に不幸がございまして、急遽対応が必要な状況でして",
      "身内の葬儀に立ち会う必要があり、本日は外す形になってしまい",
      "近しい親族が亡くなり、家族と共に動く必要が生じまして",
      "親族の容体が急変したとの連絡があり、駆けつける必要が出てしまい",
    ],
    frank: [
      "親戚に不幸があって、ちょっとバタついてる…",
      "身内の葬儀でしばらく動けなさそう",
      "家族のことでバタバタしててごめん",
      "親族の容体が急に変わって、急ぎ動かないとで…",
    ],
  },
  deadline: {
    keigo: [
      "想定より作業に時間を要しており、当初のスケジュールに間に合わせるのが難しい状況でして",
      "確認すべき項目が想定より多く、品質を担保するために少々お時間をいただきたく",
      "依存している別タスクの完了が遅れており、その影響を受けてしまっておりまして",
      "途中で要件のすり合わせ事項が出てきてしまい、想定より時間がかかっておりまして",
      "並行案件の対応に時間を取られており、本件の手当てが遅れてしまっておりまして",
    ],
    frank: [
      "思ったよりボリュームあって、あとちょっとだけ時間欲しい…！",
      "確認するとこ多くて、ちゃんと出したくて少し延ばしたい",
      "前の工程詰まっててこっちにしわ寄せ来てる感じです🙏",
      "途中で仕様の確認事項出てきちゃって…",
      "並行案件が重くてこっちが押してる、ごめん",
    ],
  },
  absent: {
    keigo: [
      "体調が思わしくなく、本日はお休みをいただきたく",
      "家庭の事情で対応が必要となり、本日はお休みをいただけますと幸いです",
      "発熱の症状が続いており、念のため本日はお休みをいただきたく",
      "病院の受診が必要となり、本日は終日お休みをいただきたく",
    ],
    frank: [
      "体調ちょっと無理そうで今日休ませて…",
      "家のことでバタついててお休みもらえると助かる🙏",
      "熱下がらなくて今日は安静にします",
      "病院行かなきゃで今日は丸一日お休みしたい…",
    ],
  },
  reply: {
    keigo: [
      "通知に気づくのが遅れてしまい、ご連絡が遅くなってしまいました",
      "別件の対応に追われており、確認が後手に回ってしまいました",
      "受信箱の中で見落としており、本日になってようやく気づきました",
      "下書きを残したまま送信し損ねており、確認が遅れてしまいました",
    ],
    frank: [
      "通知見落としてた…ごめん！",
      "別件でバタついてて返事遅くなっちゃった🙏",
      "気づいたら埋もれてた…！ほんとごめん",
      "下書き書いて満足してて送ってなかった…最悪",
    ],
  },
  yarakashi: {
    keigo: [
      "確認が不十分なまま進めてしまい、結果としてご迷惑をおかけしてしまいました",
      "私の理解不足から想定外の挙動を招いてしまい、誠に申し訳ございません",
      "段取りを誤ってしまい、想定とは異なる形でご対応いただくことになってしまいました",
      "事前の擦り合わせを怠ってしまい、結果としてご迷惑をおかけしてしまいました",
    ],
    frank: [
      "完全にやらかした…ほんとごめん🙏",
      "うっかり確認しきれずに突っ込んだ自分が悪い…",
      "順番ミスった、迷惑かけてごめん…！",
      "事前にすり合わせするべきだった…マジでごめん",
    ],
  },
  dotacan: {
    keigo: [
      "直前のご連絡となり恐縮ですが、本日伺うのが難しい状況になってしまいまして",
      "急な体調不良で、本日の予定をキャンセルさせていただきたく",
      "やむを得ない事情で、本日のお約束を見送らせていただきたく",
      "業務都合が急遽入ってしまい、本日の予定に伺えなくなってしまいまして",
    ],
    frank: [
      "ほんとに直前でごめん、今日無理になっちゃった…！",
      "急に体調がきつくて、今日キャンセルさせて🙏",
      "やむなしの事情で今日行けなくなった…！",
      "急に仕事入っちゃって今日いけない…ほんとごめん",
    ],
  },
};

// 「その他」用 — 自由カスタム
const CUSTOM_REASONS: Lines = {
  keigo: [
    "私の不徳の致すところで{label}という形になってしまいまして",
    "想定外の事情が重なり、{label}という状況になってしまっておりまして",
    "段取り不足から{label}となってしまい",
  ],
  frank: [
    "色々重なっちゃって、{label}みたいな感じになってる…",
    "完全に自分のせいで{label}になっちゃった…",
    "なんやかんや{label}状態でして🙏",
  ],
};

const CUSTOM_CLOSINGS: Lines = {
  keigo: [
    "今後このようなことがないよう、誠心誠意対応してまいります。",
    "改めて状況を整理の上、ご相談させてください。",
    "ご迷惑をおかけしますが、何卒よろしくお願いいたします。",
  ],
  frank: [
    "次は絶対こうならないように気をつける…！",
    "状況整理してまた相談させて〜！",
    "迷惑かけるけど許して〜🙏",
  ],
};

const OPENINGS: Record<Tone, string[]> = {
  keigo: [
    "お疲れさまです。",
    "おはようございます、朝早くから恐れ入ります。",
    "度々のご連絡となり恐縮です。",
    "突然のご連絡失礼いたします。",
    "ご対応中のところ恐れ入ります。",
  ],
  frank: [
    "おはよ〜！",
    "ねえちょっと聞いて…！",
    "おつ〜、",
    "ごめん〜！",
    "やば、",
  ],
};

const APOLOGIES: Record<Tone, string[]> = {
  keigo: [
    "ご迷惑をおかけしてしまい、誠に申し訳ございません。",
    "ご心配をおかけしてしまい、大変申し訳ございません。",
    "突然のことでご迷惑をおかけし、心よりお詫び申し上げます。",
    "ご対応いただいているところ、本当に申し訳ございません。",
    "私の不手際で、お手数をおかけし申し訳ありません。",
  ],
  frank: [
    "ほんとごめん…！",
    "迷惑かけちゃってごめんね🙏",
    "申し訳ない〜！",
    "マジでごめん…！",
    "ほんっとに悪い…！",
  ],
};

const CLOSINGS: Record<Exclude<Situation, "custom">, Record<Tone, string[]>> = {
  late: {
    keigo: [
      "急ぎ向かっておりますので、もうしばらくお待ちいただけますと幸いです。",
      "可能な限り急いで向かいます。到着次第ご連絡いたします。",
      "本日中に遅れた分はしっかり取り戻せるよう進めてまいります。",
      "到着予定時刻が見え次第、改めてご連絡いたします。",
    ],
    frank: [
      "全速力で向かってます…！",
      "もうちょっとで着く！待ってて〜🙏",
      "今日のぶんちゃんと巻き返すから許して…！",
      "着く時間わかったらまた連絡するね",
    ],
  },
  sick: {
    keigo: [
      "本日はお休みをいただき、しっかり休養した上で明日以降に備えたく存じます。",
      "ご相談事項がございましたら、可能な範囲でテキストにて対応させていただきます。",
      "皆さまにご迷惑をおかけしないよう、早めの回復に努めます。",
    ],
    frank: [
      "今日はちょっと寝て治します…🥲",
      "なんかあったらLINEで聞いて〜",
      "早く治してまた頑張るので許して…！",
    ],
  },
  kibi: {
    keigo: [
      "詳細が分かり次第、改めてご連絡させていただきます。",
      "ご迷惑をおかけしますが、何卒ご理解いただけますと幸いです。",
      "落ち着きましたら、改めてご挨拶させてください。",
    ],
    frank: [
      "落ち着いたらちゃんと連絡するね。",
      "また落ち着いたら連絡します🙏",
      "急で悪いけどよろしくお願いします…！",
    ],
  },
  deadline: {
    keigo: [
      "新しい提出予定として、明日の午前中までにお送りできるよう進めております。",
      "クオリティを落とさずに仕上げますので、もう少々お時間を頂戴できますと幸いです。",
      "ご相談の上、現実的な再スケジュールをご提案させていただければ幸いです。",
      "本日中に進捗をご共有し、明日中の納品を目指します。",
    ],
    frank: [
      "明日の午前までには出すので待ってて…！",
      "ちゃんとしたの出したいからもうちょい時間ください🙏",
      "新しい締切いつまでなら大丈夫か相談させて〜！",
      "今日中に進捗だけ送るね、明日には出せると思う",
    ],
  },
  absent: {
    keigo: [
      "業務に支障が出ないよう、急ぎの件は事前に共有いたします。",
      "明日以降の対応については、回復状況を見て改めてご相談させてください。",
      "ご迷惑をおかけしますが、何卒よろしくお願いいたします。",
    ],
    frank: [
      "急ぎあったらLINEで聞いて〜！",
      "明日のことはまた朝に連絡します🙏",
      "迷惑かけるけど許して…！",
    ],
  },
  reply: {
    keigo: [
      "改めて内容を確認の上、本日中にご返信差し上げます。",
      "以後、見落としのないように注意いたします。",
      "お待たせしてしまい本当に申し訳ありませんでした。",
    ],
    frank: [
      "今ちゃんと読むね…！",
      "今日中に必ず返すから〜！",
      "もう見落とさないように気をつけます🙏",
    ],
  },
  yarakashi: {
    keigo: [
      "再発防止策を整理の上、改めてご報告させていただきます。",
      "リカバリ対応の方針について、改めてご相談させてください。",
      "今後はチェックの工程を見直し、同じことが起きないよう徹底いたします。",
    ],
    frank: [
      "再発しないようにちゃんと気をつける…！",
      "どうやってリカバリするか一緒に考えさせて〜🙏",
      "もう同じことやらないって誓う…！",
    ],
  },
  dotacan: {
    keigo: [
      "別日程で改めて調整させていただけますと幸いです。",
      "近いうちに改めて時間を取らせてください。",
      "本当に申し訳ありません、埋め合わせさせてください。",
    ],
    frank: [
      "別日でリベンジさせて〜！",
      "近いうちに絶対埋め合わせする…！",
      "ほんとごめん、また予定合わせよ🙏",
    ],
  },
};

export const QUICK_SORRY: Record<Tone, string[]> = {
  keigo: [
    "本当に申し訳ありません。私の不徳の致すところです。",
    "ご迷惑をおかけし、心よりお詫び申し上げます。",
    "弁解の余地もございません。深くお詫び申し上げます。",
  ],
  frank: [
    "ほんっっとごめん…！全部わたしが悪い🙏",
    "マジでごめん…！弁解の余地もないやつ…",
    "ごめんなさい…！次から絶対気をつけるから許して…！",
  ],
};

const interpolate = (template: string, label: string): string =>
  template.replace(/\{label\}/g, label || "今回の件");

const buildOne = (
  situation: Situation,
  tone: Tone,
  detail: string,
  customLabel: string,
  i: number
): string => {
  const openings = shuffle(OPENINGS[tone]);
  const apologies = shuffle(APOLOGIES[tone]);

  let reason: string;
  let closing: string;

  if (situation === "custom") {
    reason = interpolate(
      shuffle(CUSTOM_REASONS[tone])[i % CUSTOM_REASONS[tone].length],
      customLabel
    );
    closing =
      shuffle(CUSTOM_CLOSINGS[tone])[i % CUSTOM_CLOSINGS[tone].length];
  } else {
    const reasons = shuffle(REASONS[situation][tone]);
    reason = reasons[i % reasons.length];
    const cs = shuffle(CLOSINGS[situation][tone]);
    closing = cs[i % cs.length];
  }

  const opening = openings[i % openings.length];
  const apology = apologies[i % apologies.length];
  const trimmed = detail.trim();
  const detailLine = trimmed
    ? tone === "keigo"
      ? `補足ですが、${trimmed}。`
      : `ちなみに${trimmed}って感じで…。`
    : "";

  if (tone === "keigo") {
    return [opening, `${reason}、${apology}`, detailLine, closing]
      .filter(Boolean)
      .join("\n");
  }
  return [opening, reason, apology, detailLine, closing]
    .filter(Boolean)
    .join("\n");
};

export function generateExcuses(
  situation: Situation,
  tone: Tone,
  detail: string,
  customLabel = ""
): string[] {
  return [0, 1, 2].map((i) =>
    buildOne(situation, tone, detail, customLabel, i)
  );
}

export function generateOne(
  situation: Situation,
  tone: Tone,
  detail: string,
  customLabel = ""
): string {
  return buildOne(situation, tone, detail, customLabel, Math.floor(Math.random() * 99));
}

export function getQuickSorry(tone: Tone): string {
  return pick(QUICK_SORRY[tone]);
}

export function situationLabel(situation: Situation, customLabel?: string): string {
  if (situation === "custom") return customLabel?.trim() || "その他";
  return SITUATIONS.find((s) => s.id === situation)?.label ?? "";
}
