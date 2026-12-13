import type { ArtKind, Tone } from "./products";

interface Palette {
  base: string;
  dark: string;
  light: string;
  line: string;
  bg: string;
  halo: string;
}

const palettes: Record<Tone, Palette> = {
  brass: {
    base: "#c19a5b",
    dark: "#8a6a34",
    light: "#e9cd97",
    line: "#6f5223",
    bg: "#f6ecd8",
    halo: "#efdfc0",
  },
  steel: {
    base: "#adb6bc",
    dark: "#77828a",
    light: "#e3e9ed",
    line: "#5c666d",
    bg: "#edf1f2",
    halo: "#dde4e8",
  },
  copper: {
    base: "#bb7651",
    dark: "#8a4e33",
    light: "#e4ab84",
    line: "#713d26",
    bg: "#f7e8dd",
    halo: "#efd6c6",
  },
  clay: {
    base: "#b05c44",
    dark: "#7e3c2c",
    light: "#d99279",
    line: "#66301f",
    bg: "#f8e9e0",
    halo: "#f0d8cb",
  },
  ceramic: {
    base: "#ddd1bd",
    dark: "#a99a80",
    light: "#f4eee2",
    line: "#8c7f68",
    bg: "#f2ecdf",
    halo: "#e8dfcc",
  },
  noir: {
    base: "#4a4642",
    dark: "#2c2926",
    light: "#736e67",
    line: "#221f1c",
    bg: "#eee9e2",
    halo: "#e2dcd3",
  },
};

function renderArt(kind: ArtKind, t: Palette) {
  const stroke = {
    stroke: t.line,
    strokeWidth: 2.4,
    strokeLinejoin: "round" as const,
    strokeLinecap: "round" as const,
  };
  const shadow = <ellipse cx="100" cy="168" rx="56" ry="8" fill={t.dark} opacity="0.14" />;

  switch (kind) {
    case "kadhai":
      return (
        <g>
          {shadow}
          <path
            d="M38 78c-12 1-19 8-19 16s7 15 19 16"
            fill="none"
            stroke={t.line}
            strokeWidth="7"
            strokeLinecap="round"
          />
          <path
            d="M162 78c12 1 19 8 19 16s-7 15-19 16"
            fill="none"
            stroke={t.line}
            strokeWidth="7"
            strokeLinecap="round"
          />
          <path d="M40 82h120c-3 38-16 66-38 70H78c-22-4-35-32-38-70Z" fill={t.base} {...stroke} />
          <path
            d="M47 94c3 24 13 44 27 52"
            fill="none"
            stroke={t.light}
            strokeWidth="6"
            strokeLinecap="round"
            opacity="0.6"
          />
          <ellipse cx="100" cy="82" rx="60" ry="12" fill={t.light} {...stroke} />
          <ellipse cx="100" cy="83" rx="50" ry="8" fill={t.dark} opacity="0.2" />
        </g>
      );
    case "saucepan":
      return (
        <g>
          {shadow}
          <path d="M58 88h84c-2 32-12 56-30 58H88c-18-2-28-26-30-58Z" fill={t.base} {...stroke} />
          <path
            d="M65 96c2 22 9 38 19 46"
            fill="none"
            stroke={t.light}
            strokeWidth="6"
            strokeLinecap="round"
            opacity="0.6"
          />
          <ellipse cx="100" cy="88" rx="46" ry="9" fill={t.light} {...stroke} />
          <ellipse cx="100" cy="89" rx="37" ry="6" fill={t.dark} opacity="0.2" />
          <rect
            x="136"
            y="79"
            width="46"
            height="11"
            rx="5.5"
            fill={t.dark}
            stroke={t.line}
            strokeWidth="2"
          />
        </g>
      );
    case "stockpot":
      return (
        <g>
          {shadow}
          <path d="M46 92h108c-2 34-12 56-32 60H78c-20-4-30-26-32-60Z" fill={t.base} {...stroke} />
          <path
            d="M54 102c2 24 10 42 23 49"
            fill="none"
            stroke={t.light}
            strokeWidth="6"
            strokeLinecap="round"
            opacity="0.55"
          />
          <ellipse cx="100" cy="92" rx="54" ry="10" fill={t.light} {...stroke} />
          <path
            d="M30 86h10c4 0 6 3 6 7s-2 7-6 7H30"
            fill="none"
            stroke={t.line}
            strokeWidth="5"
            strokeLinecap="round"
          />
          <path
            d="M170 86h-10c-4 0-6 3-6 7s2 7 6 7h10"
            fill="none"
            stroke={t.line}
            strokeWidth="5"
            strokeLinecap="round"
          />
          <ellipse cx="100" cy="84" rx="48" ry="9" fill={t.light} {...stroke} />
          <circle cx="100" cy="70" r="7" fill={t.dark} stroke={t.line} strokeWidth="2" />
        </g>
      );
    case "cooker":
      return (
        <g>
          {shadow}
          <path d="M50 94h100c-2 32-11 54-30 58H80c-19-4-28-26-30-58Z" fill={t.base} {...stroke} />
          <path
            d="M58 104c2 22 9 38 21 45"
            fill="none"
            stroke={t.light}
            strokeWidth="6"
            strokeLinecap="round"
            opacity="0.55"
          />
          <ellipse cx="100" cy="94" rx="50" ry="9" fill={t.light} {...stroke} />
          <path
            d="M34 90h9c4 0 6 3 6 6s-2 6-6 6h-9"
            fill="none"
            stroke={t.line}
            strokeWidth="5"
            strokeLinecap="round"
          />
          <path
            d="M166 90h-9c-4 0-6 3-6 6s2 6 6 6h9"
            fill="none"
            stroke={t.line}
            strokeWidth="5"
            strokeLinecap="round"
          />
          <ellipse cx="100" cy="86" rx="44" ry="8" fill={t.light} {...stroke} />
          <rect
            x="94"
            y="66"
            width="12"
            height="10"
            rx="3"
            fill={t.dark}
            stroke={t.line}
            strokeWidth="2"
          />
          <circle cx="100" cy="62" r="7" fill={t.dark} stroke={t.line} strokeWidth="2" />
        </g>
      );
    case "tawa":
      return (
        <g>
          {shadow}
          <ellipse cx="100" cy="118" rx="68" ry="19" fill={t.base} {...stroke} />
          <ellipse cx="100" cy="112" rx="60" ry="15" fill={t.dark} opacity="0.18" />
          <ellipse cx="100" cy="111" rx="52" ry="11" fill={t.light} opacity="0.35" />
          <rect
            x="22"
            y="113"
            width="18"
            height="8"
            rx="4"
            fill={t.dark}
            stroke={t.line}
            strokeWidth="2"
          />
          <rect
            x="160"
            y="113"
            width="18"
            height="8"
            rx="4"
            fill={t.dark}
            stroke={t.line}
            strokeWidth="2"
          />
        </g>
      );
    case "pan":
      return (
        <g>
          {shadow}
          <path
            d="M44 108h106l-9 22c-3 6-10 10-18 10H71c-8 0-15-4-18-10Z"
            fill={t.base}
            {...stroke}
          />
          <ellipse cx="96" cy="106" rx="56" ry="12" fill={t.light} {...stroke} />
          <ellipse cx="96" cy="107" rx="46" ry="8" fill={t.dark} opacity="0.18" />
          <path
            d="M50 116c3 9 9 15 17 18"
            fill="none"
            stroke={t.light}
            strokeWidth="5"
            strokeLinecap="round"
            opacity="0.5"
          />
          <rect
            x="146"
            y="99"
            width="42"
            height="11"
            rx="5.5"
            fill={t.dark}
            stroke={t.line}
            strokeWidth="2"
            transform="rotate(-6 146 99)"
          />
        </g>
      );
    case "kettle":
      return (
        <g>
          {shadow}
          <path
            d="M62 104c0-24 16-38 38-38s38 14 38 38c0 27-14 46-38 46s-38-19-38-46Z"
            fill={t.base}
            {...stroke}
          />
          <path
            d="M72 96c0 26 9 44 24 49"
            fill="none"
            stroke={t.light}
            strokeWidth="6"
            strokeLinecap="round"
            opacity="0.6"
          />
          <path d="M134 108l22-20 7 7-20 22Z" fill={t.base} {...stroke} />
          <path
            d="M90 72c-16-14-32 2-18 18"
            fill="none"
            stroke={t.line}
            strokeWidth="6"
            strokeLinecap="round"
          />
          <ellipse cx="100" cy="68" rx="26" ry="7" fill={t.light} {...stroke} />
          <circle cx="100" cy="59" r="6" fill={t.dark} stroke={t.line} strokeWidth="2" />
        </g>
      );
    case "cutlery":
      return (
        <g>
          {shadow}
          <g {...stroke}>
            <rect x="55" y="70" width="9" height="76" rx="4.5" fill={t.base} />
            <path d="M49 40h21v18c0 6-4 10-10 10s-11-4-11-10Z" fill={t.light} />
            <path d="M54 42v14M60 42v14M66 42v14" stroke={t.dark} strokeWidth="2" fill="none" />
            <ellipse cx="100" cy="52" rx="12" ry="17" fill={t.light} />
            <rect x="95.5" y="68" width="9" height="78" rx="4.5" fill={t.base} />
            <path d="M132 42c12 8 12 24 0 32h-1V42Z" fill={t.light} />
            <rect x="130.5" y="72" width="9" height="74" rx="4.5" fill={t.base} />
          </g>
          <path
            d="M100 62v72"
            stroke={t.light}
            strokeWidth="2.4"
            strokeLinecap="round"
            opacity="0.5"
          />
        </g>
      );
    case "knife":
      return (
        <g>
          {shadow}
          <path
            d="M34 116l86-44c10-5 22 0 22 9 0 4-2 7-6 9l-84 44c-10 5-20 0-20-8 0-4 0-7 2-10Z"
            fill={t.base}
            {...stroke}
          />
          <path
            d="M40 118l78-40"
            stroke={t.light}
            strokeWidth="4"
            strokeLinecap="round"
            opacity="0.55"
          />
          <rect
            x="134"
            y="86"
            width="38"
            height="16"
            rx="8"
            fill={t.dark}
            stroke={t.line}
            strokeWidth="2"
            transform="rotate(-24 134 86)"
          />
          <circle cx="152" cy="108" r="2.4" fill={t.light} />
        </g>
      );
    case "board":
      return (
        <g>
          {shadow}
          <rect x="44" y="60" width="112" height="92" rx="16" fill={t.base} {...stroke} />
          <rect x="52" y="68" width="96" height="76" rx="12" fill={t.light} opacity="0.25" />
          <circle cx="100" cy="76" r="7" fill={t.bg} stroke={t.line} strokeWidth="2" />
          <path
            d="M64 96c20-4 52-4 72 0M64 112c20-4 52-4 72 0M64 128c14-3 34-3 48 0"
            stroke={t.dark}
            strokeWidth="2"
            fill="none"
            opacity="0.3"
            strokeLinecap="round"
          />
        </g>
      );
    case "jars":
      return (
        <g>
          {shadow}
          <g {...stroke}>
            <rect x="54" y="98" width="30" height="56" rx="7" fill={t.base} />
            <rect x="51" y="88" width="36" height="14" rx="4" fill={t.light} />
            <rect x="88" y="78" width="32" height="76" rx="7" fill={t.base} />
            <rect x="85" y="68" width="38" height="14" rx="4" fill={t.light} />
            <rect x="122" y="110" width="28" height="44" rx="7" fill={t.base} />
            <rect x="119" y="100" width="34" height="14" rx="4" fill={t.light} />
          </g>
          <path
            d="M95 88v56M130 118v26"
            stroke={t.light}
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.55"
          />
        </g>
      );
    case "spicebox":
      return (
        <g>
          {shadow}
          <circle cx="100" cy="100" r="64" fill={t.base} {...stroke} />
          <circle cx="100" cy="100" r="54" fill={t.bg} stroke={t.line} strokeWidth="2" />
          {[
            [100, 84],
            [118, 92],
            [118, 110],
            [100, 118],
            [82, 110],
            [82, 92],
          ].map(([cx, cy]) => (
            <circle
              key={`${cx}-${cy}`}
              cx={cx}
              cy={cy}
              r="10"
              fill={t.dark}
              opacity="0.55"
              stroke={t.line}
              strokeWidth="1.6"
            />
          ))}
          <circle
            cx="100"
            cy="101"
            r="10"
            fill={t.dark}
            opacity="0.7"
            stroke={t.line}
            strokeWidth="1.6"
          />
          <circle
            cx="100"
            cy="100"
            r="60"
            fill="none"
            stroke={t.light}
            strokeWidth="3"
            opacity="0.5"
          />
        </g>
      );
    case "bottle":
      return (
        <g>
          {shadow}
          <rect x="77" y="58" width="46" height="100" rx="17" fill={t.base} {...stroke} />
          <path d="M86 62V40h28v22" fill={t.base} {...stroke} />
          <rect
            x="81"
            y="28"
            width="38"
            height="12"
            rx="4"
            fill={t.dark}
            stroke={t.line}
            strokeWidth="2"
          />
          <path
            d="M86 70v78"
            stroke={t.light}
            strokeWidth="5"
            strokeLinecap="round"
            opacity="0.5"
          />
          {[
            [96, 92],
            [110, 104],
            [94, 120],
            [112, 132],
            [100, 146],
          ].map(([cx, cy]) => (
            <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="2.4" fill={t.light} opacity="0.55" />
          ))}
        </g>
      );
    case "tiffin":
      return (
        <g>
          {shadow}
          <path
            d="M78 52c0-8 10-14 22-14s22 6 22 14"
            fill="none"
            stroke={t.line}
            strokeWidth="6"
            strokeLinecap="round"
          />
          <g {...stroke}>
            <rect x="54" y="62" width="92" height="26" rx="9" fill={t.light} />
            <rect x="52" y="94" width="96" height="26" rx="9" fill={t.base} />
            <rect x="54" y="126" width="92" height="26" rx="9" fill={t.base} />
          </g>
          <path
            d="M62 100v14M138 100v14M64 132v14M136 132v14"
            stroke={t.dark}
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.4"
          />
        </g>
      );
    case "dinner":
      return (
        <g>
          {shadow}
          <ellipse cx="88" cy="124" rx="56" ry="20" fill={t.base} {...stroke} />
          <ellipse
            cx="88"
            cy="120"
            rx="42"
            ry="13"
            fill={t.light}
            stroke={t.line}
            strokeWidth="1.8"
          />
          <ellipse cx="88" cy="120" rx="28" ry="8" fill={t.dark} opacity="0.12" />
          <path d="M118 88h34c0 15-7 24-17 24s-17-9-17-24Z" fill={t.base} {...stroke} />
          <ellipse cx="135" cy="88" rx="17" ry="6" fill={t.light} {...stroke} />
          <rect x="46" y="62" width="30" height="30" rx="7" fill={t.base} {...stroke} />
          <path
            d="M76 70c12 0 12 16 0 16"
            fill="none"
            stroke={t.line}
            strokeWidth="4"
            strokeLinecap="round"
          />
        </g>
      );
    case "bowl":
      return (
        <g>
          {shadow}
          <path d="M38 96h124c-5 36-27 58-62 58S43 132 38 96Z" fill={t.base} {...stroke} />
          <path
            d="M48 108c5 24 20 38 38 42"
            fill="none"
            stroke={t.light}
            strokeWidth="6"
            strokeLinecap="round"
            opacity="0.5"
          />
          <ellipse cx="100" cy="96" rx="62" ry="15" fill={t.light} {...stroke} />
          <ellipse cx="100" cy="97" rx="48" ry="10" fill={t.dark} opacity="0.18" />
        </g>
      );
    case "tumblers":
      return (
        <g>
          {shadow}
          <g {...stroke}>
            <path d="M56 92h34l-4 62c0 4-4 6-13 6s-13-2-13-6Z" fill={t.base} />
            <ellipse cx="73" cy="92" rx="17" ry="6" fill={t.light} />
            <path d="M108 102h36l-4 52c0 4-5 6-14 6s-14-2-14-6Z" fill={t.base} />
            <ellipse cx="126" cy="102" rx="18" ry="6" fill={t.light} />
          </g>
          <path
            d="M62 100v46M114 110v36"
            stroke={t.light}
            strokeWidth="3.5"
            strokeLinecap="round"
            opacity="0.55"
          />
        </g>
      );
    case "mug":
      return (
        <g>
          {shadow}
          <path
            d="M128 92c22 0 22 34 0 34"
            fill="none"
            stroke={t.line}
            strokeWidth="9"
            strokeLinecap="round"
          />
          <rect x="60" y="74" width="68" height="72" rx="13" fill={t.base} {...stroke} />
          <path
            d="M70 86v44"
            stroke={t.light}
            strokeWidth="5"
            strokeLinecap="round"
            opacity="0.5"
          />
          <ellipse cx="94" cy="74" rx="34" ry="9" fill={t.light} {...stroke} />
          <ellipse cx="94" cy="75" rx="26" ry="6" fill={t.dark} opacity="0.18" />
        </g>
      );
    case "steamer":
      return (
        <g>
          {shadow}
          <path d="M48 112h104v20c0 11-20 18-52 18s-52-7-52-18Z" fill={t.base} {...stroke} />
          <ellipse cx="100" cy="112" rx="52" ry="11" fill={t.light} {...stroke} />
          <ellipse cx="100" cy="96" rx="52" ry="11" fill={t.base} {...stroke} />
          <ellipse cx="100" cy="96" rx="44" ry="8" fill={t.dark} opacity="0.14" />
          <ellipse cx="100" cy="80" rx="52" ry="11" fill={t.base} {...stroke} />
          <path d="M48 80c0-24 18-38 52-38s52 14 52 38" fill={t.light} {...stroke} />
          <circle cx="100" cy="38" r="7" fill={t.dark} stroke={t.line} strokeWidth="2" />
          <path
            d="M84 52c-4-6 2-10 0-16M100 48c-4-6 2-10 0-16M116 52c-4-6 2-10 0-16"
            stroke={t.line}
            strokeWidth="2.4"
            fill="none"
            opacity="0.35"
            strokeLinecap="round"
          />
        </g>
      );
    default:
      return null;
  }
}

export function UtensilArt({
  kind,
  tone,
  label,
  className,
  plain = false,
}: {
  kind: ArtKind;
  tone: Tone;
  label?: string;
  className?: string;
  plain?: boolean;
}) {
  const t = palettes[tone];
  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      role={label ? "img" : "presentation"}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      {plain ? null : (
        <>
          <rect width="200" height="200" rx="24" fill={t.bg} />
          <circle cx="100" cy="103" r="66" fill={t.halo} opacity="0.7" />
        </>
      )}
      {renderArt(kind, t)}
    </svg>
  );
}
