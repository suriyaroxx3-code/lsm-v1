import { STATUS } from '../../constants/tokens';

// ── STATUS BADGE ─────────────────────────────────────────────
export function StatusBadge({ status, small }) {
  const sc = STATUS[status] || STATUS['Draft'];
  return (
    <span style={{
      fontSize: small ? 9.5 : 11, fontWeight: 700,
      color: sc.c, background: sc.bg, border: `1px solid ${sc.bd}`,
      padding: small ? '2px 6px' : '3px 9px', borderRadius: 8,
      display: 'inline-flex', alignItems: 'center', gap: 5, whiteSpace: 'nowrap',
    }}>
      <span style={{ width: 6, height: 6, borderRadius: '50%', background: sc.dot, flexShrink: 0, display: 'inline-block' }}></span>
      {status}
    </span>
  );
}
