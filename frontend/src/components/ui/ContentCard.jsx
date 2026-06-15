import { Svg } from './Svg';

// ── CONTENT UPLOAD CARD (Video / Notes / PPT) ─────────────────
export function ContentCard({ hue, label, icon, hasFile, fileName, link, onLink, accept, onUpload }) {
  const acBg    = `oklch(0.93 0.08 ${hue})`;
  const acBd    = `oklch(0.89 0.07 ${hue})`;
  const acDark  = `oklch(0.48 0.18 ${hue})`;
  const acText  = `oklch(0.25 0.16 ${hue})`;
  const acLight = `oklch(0.97 0.02 ${hue})`;

  return (
    <div style={{ borderRadius: 13, overflow: 'hidden', border: `1.5px solid ${acBd}` }}>
      <div style={{ background: acBg, padding: '10px 13px', display: 'flex', alignItems: 'center', gap: 7 }}>
        <div style={{ width: 25, height: 25, borderRadius: 7, background: acDark, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{icon}</div>
        <span style={{ fontSize: 12, fontWeight: 700, color: acText }}>{label}</span>
      </div>
      <div style={{ padding: 10, background: acLight, display: 'flex', flexDirection: 'column', gap: 7 }}>
        {hasFile && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 5, background: `oklch(0.92 0.07 ${hue})`, borderRadius: 7, padding: '5px 9px' }}>
            <Svg size={10} color={acDark}><polyline points="20 6 9 17 4 12"/></Svg>
            <span style={{ fontSize: 11, color: acText, fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', flex: 1 }}>{fileName}</span>
          </div>
        )}
        <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5, background: acDark, color: '#fff', borderRadius: 7, padding: '7px', fontSize: 11, fontWeight: 600, cursor: 'pointer', transition: 'filter 0.2s', width: '100%', textAlign: 'center' }}>
          <Svg size={10} color="white">
            <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/>
            <polyline points="17 8 12 3 7 8"/>
            <line x1="12" y1="3" x2="12" y2="15"/>
          </Svg>
          Upload {label}
          <input
            type="file"
            style={{ display: 'none' }}
            accept={accept}
            onChange={e => { const f = e.target.files && e.target.files[0]; if (f) onUpload(f); }}
          />
        </label>
        <input
          type="text"
          value={link}
          onChange={e => onLink(e.target.value)}
          placeholder="or paste link..."
          style={{ width: '100%', border: `1px solid ${acBd}`, borderRadius: 6, padding: '5px 8px', fontSize: 11, fontFamily: 'inherit', outline: 'none', background: 'white', color: acText }}
        />
      </div>
    </div>
  );
}
