// ── SVG ICON HELPER ──────────────────────────────────────────
export function Svg({ size = 18, color, fill = 'none', sw = 2, children, style: st }) {
  return (
    <svg
      width={size} height={size} viewBox="0 0 24 24"
      fill={fill} stroke={color || 'currentColor'}
      strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round"
      style={{ flexShrink: 0, display: 'block', ...st }}
    >
      {children}
    </svg>
  );
}
