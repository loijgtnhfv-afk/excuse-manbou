type Props = {
  className?: string;
  size?: number | string;
  /** "default" | "wink" | "tiny" */
  variant?: "default" | "wink" | "tiny";
};

export default function ManbouSvg({
  className,
  size = 140,
  variant = "default",
}: Props) {
  if (variant === "tiny") {
    return (
      <svg
        viewBox="0 0 64 64"
        width={size}
        height={size}
        className={className}
        aria-hidden="true"
      >
        <ellipse cx="26" cy="32" rx="22" ry="18" fill="#FFB8A3" />
        <path d="M44 22 Q60 18 58 32 Q60 46 44 42 Z" fill="#FF9A8B" />
        <circle cx="18" cy="30" r="3.5" fill="#5B4A56" />
      </svg>
    );
  }

  const eyeIsWink = variant === "wink";

  return (
    <svg
      viewBox="0 0 240 200"
      width={size}
      height={size}
      className={className}
      aria-hidden="true"
    >
      {/* やわらかい影 */}
      <ellipse cx="118" cy="186" rx="78" ry="7" fill="rgba(91,74,86,0.15)" />

      {/* 後ろのキラキラ */}
      <g opacity="0.7">
        <path d="M205 30 l3 8 l8 3 l-8 3 l-3 8 l-3 -8 l-8 -3 l8 -3 z" fill="#FFD3E0" />
        <path d="M22 165 l2 5 l5 2 l-5 2 l-2 5 l-2 -5 l-5 -2 l5 -2 z" fill="#FFD3E0" />
      </g>

      {/* 体 */}
      <ellipse
        cx="100"
        cy="100"
        rx="80"
        ry="64"
        fill="#FFD9C7"
        stroke="#FFB8A3"
        strokeWidth="2.5"
      />

      {/* 上ヒレ */}
      <path
        d="M82 40 Q92 12 110 22 Q120 32 112 50 Z"
        fill="#FFB8A3"
        stroke="#FF9A8B"
        strokeWidth="1.5"
      />
      {/* 下ヒレ */}
      <path
        d="M82 160 Q92 188 110 178 Q120 168 112 150 Z"
        fill="#FFB8A3"
        stroke="#FF9A8B"
        strokeWidth="1.5"
      />

      {/* 後ろのクラブス（尾びれ風） */}
      <path
        d="M172 70 Q215 55 218 100 Q215 145 172 130 Q180 100 172 70 Z"
        fill="#FFB8A3"
        stroke="#FF9A8B"
        strokeWidth="1.5"
      />
      {/* クラブスの縞 */}
      <path
        d="M188 80 Q198 100 188 120"
        stroke="#FF9A8B"
        fill="none"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.7"
      />

      {/* えら */}
      <path
        d="M76 88 Q70 100 76 116"
        stroke="#FF9A8B"
        fill="none"
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      {/* 目 */}
      {eyeIsWink ? (
        <path
          d="M40 92 Q55 100 70 92"
          stroke="#5B4A56"
          fill="none"
          strokeWidth="3"
          strokeLinecap="round"
        />
      ) : (
        <>
          <circle cx="55" cy="95" r="14" fill="#FFFFFF" />
          <circle cx="53" cy="98" r="8.5" fill="#5B4A56" />
          <circle cx="50" cy="93" r="3" fill="#FFFFFF" />
        </>
      )}

      {/* ほっぺ */}
      <ellipse
        cx="42"
        cy="120"
        rx="9"
        ry="5"
        fill="#FF9A8B"
        opacity="0.55"
      />

      {/* くち */}
      <path
        d="M25 114 Q33 120 41 114"
        stroke="#5B4A56"
        fill="none"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
