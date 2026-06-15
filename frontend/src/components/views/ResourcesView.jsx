import { useLMS } from '../../store/context';
import { C, RES_TYPE } from '../../constants/tokens';
import { Svg } from '../ui/Svg';
import { Btn } from '../ui/Btn';

// ── RESOURCES VIEW ───────────────────────────────────────────
export function ResourcesView() {
  const { state, dispatch } = useLMS();

  return (
    <div className="lms-page" style={{ padding: 30 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
        <div>
          <h2 style={{ fontSize: 22, fontWeight: 800, color: C.p800, marginBottom: 4 }}>Resource Library</h2>
          <p style={{ fontSize: 13, color: C.txtSub }}>Shared course materials — available to all students</p>
        </div>
        <span style={{ fontSize: 12, fontWeight: 700, color: C.p500, background: C.p100, padding: '5px 14px', borderRadius: 20 }}>{state.resources.length} items</span>
      </div>

      {/* Add form */}
      <div style={{ background: '#fff', borderRadius: 16, padding: 18, boxShadow: `0 2px 14px oklch(0.50 0.15 280 / 0.07)`, border: `1.5px solid ${C.border}`, marginBottom: 18 }}>
        <div style={{ fontSize: 10.5, fontWeight: 700, color: C.p500, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 11 }}>Add New Resource</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 130px auto', gap: 9, marginBottom: 9 }}>
          <input
            type="text"
            value={state.newResTitle}
            onChange={e => dispatch({ type: 'SET_RES_TITLE', v: e.target.value })}
            placeholder="Resource title..."
            className="lms-input"
            style={{ border: `1.5px solid ${C.border}`, borderRadius: 10, padding: '9px 13px', fontSize: 13, outline: 'none', color: C.txt, background: C.p50 }}
          />
          <select
            value={state.newResType}
            onChange={e => dispatch({ type: 'SET_RES_TYPE', v: e.target.value })}
            style={{ border: `1.5px solid ${C.border}`, borderRadius: 10, padding: '9px 11px', fontSize: 13, fontFamily: 'inherit', outline: 'none', color: C.txt, background: '#fff', cursor: 'pointer' }}
          >
            {Object.keys(RES_TYPE).map(t => <option key={t} value={t}>{t}</option>)}
          </select>
          <Btn onClick={() => dispatch({ type: 'ADD_RES' })}>+ Add</Btn>
        </div>
        <input
          type="text"
          value={state.newResLink}
          onChange={e => dispatch({ type: 'SET_RES_LINK', v: e.target.value })}
          placeholder="Optional URL link..."
          className="lms-input"
          style={{ width: '100%', border: `1.5px solid ${C.border}`, borderRadius: 10, padding: '9px 13px', fontSize: 13, outline: 'none', color: C.txt, background: C.p50 }}
        />
      </div>

      {/* Resources grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 13 }}>
        {state.resources.map(res => {
          const rt = RES_TYPE[res.type] || RES_TYPE.Document;
          return (
            <div key={res.id} className="lms-card" style={{ background: '#fff', borderRadius: 14, padding: 16, boxShadow: `0 2px 12px oklch(0.50 0.15 280 / 0.07)`, border: `1.5px solid ${C.borderLight}`, transition: 'all 0.25s' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 11 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                  <div style={{ width: 34, height: 34, borderRadius: 10, background: rt.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, flexShrink: 0 }}>{rt.emoji}</div>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 700, color: C.p700, marginBottom: 2, textWrap: 'pretty' }}>{res.title}</div>
                    <span style={{ fontSize: 10, fontWeight: 700, color: rt.c, background: rt.bg, padding: '1px 6px', borderRadius: 5 }}>{res.type}</span>
                  </div>
                </div>
                <button onClick={() => dispatch({ type: 'RM_RES', id: res.id })} style={{ width: 26, height: 26, borderRadius: '50%', border: 'none', background: '#fef2f2', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.2s', flexShrink: 0 }}>
                  <Svg size={10} color="#dc2626"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></Svg>
                </button>
              </div>
              <input
                type="text"
                value={res.link}
                onChange={e => dispatch({ type: 'UPD_RES_LINK', id: res.id, v: e.target.value })}
                placeholder="Paste link URL..."
                className="lms-input"
                style={{ width: '100%', border: `1.5px solid ${C.border}`, borderRadius: 9, padding: '7px 11px', fontSize: 12, outline: 'none', color: C.txtSub, background: C.p50 }}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
