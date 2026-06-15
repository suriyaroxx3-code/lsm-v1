import { C } from '../../constants/tokens';

// ── BUTTON PRIMITIVE ─────────────────────────────────────────
export function Btn({ children, onClick, variant = 'primary', size = 'md', style: st, className: cn, type = 'button' }) {
  const sizes = {
    sm: { fontSize: 12, padding: '6px 13px' },
    md: { fontSize: 13, padding: '9px 18px' },
    lg: { fontSize: 14, padding: '11px 24px' },
  };
  const vars = {
    primary: { background: C.gradBtn, color: '#fff', border: 'none', boxShadow: `0 4px 14px oklch(0.50 0.22 280 / 0.22)` },
    ghost:   { background: 'transparent', color: C.p600, border: 'none' },
    outline: { background: 'white', color: C.p600, border: `1.5px solid ${C.border}` },
    danger:  { background: '#fef2f2', color: '#dc2626', border: '1.5px solid #fecaca' },
  };
  return (
    <button
      type={type}
      onClick={onClick}
      className={`lms-btn-${variant} ${cn || ''}`}
      style={{
        cursor: 'pointer', fontFamily: 'inherit', fontWeight: 600,
        borderRadius: 10, display: 'inline-flex', alignItems: 'center', gap: 6,
        transition: 'all 0.2s', ...sizes[size], ...vars[variant], ...st,
      }}
    >
      {children}
    </button>
  );
}
