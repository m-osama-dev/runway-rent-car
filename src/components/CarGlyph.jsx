// A stylised flat-vector car silhouette, used consistently across the site
// instead of stock photography so every listing feels part of one system.
export default function CarGlyph({ color = "#1856DB", className = "" }) {
  return (
    <svg
      viewBox="0 0 240 110"
      className={className}
      role="img"
      aria-label="Car illustration"
    >
      <ellipse cx="120" cy="98" rx="100" ry="8" fill="#0B1F3A" opacity="0.08" />
      <path
        d="M18 72 L32 40 Q40 26 60 24 L150 24 Q170 26 182 42 L206 66 Q216 68 216 78 L216 82 Q216 88 210 88 L18 88 Q12 88 12 82 L12 78 Q12 74 18 72 Z"
        fill={color}
      />
      <path
        d="M62 60 L72 34 Q76 28 86 28 L140 28 Q150 28 156 36 L166 60 Z"
        fill="#FFFFFF"
        opacity="0.25"
      />
      <path
        d="M66 58 L74 38 Q77 32 84 32 L112 32 L112 58 Z"
        fill="#EAF1FF"
      />
      <path
        d="M116 32 L138 32 Q145 32 149 38 L158 58 L116 58 Z"
        fill="#EAF1FF"
      />
      <circle cx="66" cy="88" r="16" fill="#0B1F3A" />
      <circle cx="66" cy="88" r="7" fill="#EAF1FF" />
      <circle cx="176" cy="88" r="16" fill="#0B1F3A" />
      <circle cx="176" cy="88" r="7" fill="#EAF1FF" />
      <rect x="18" y="66" width="14" height="5" rx="2" fill="#F2A93B" />
    </svg>
  );
}
