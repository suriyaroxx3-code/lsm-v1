import { useLMS } from '../../store/context';
import { C } from '../../constants/tokens';
import { fmtRel } from '../../utils/formatters';
import { Svg } from '../ui/Svg';
import { Btn } from '../ui/Btn';

// ── ANNOUNCEMENTS VIEW ───────────────────────────────────────
export function AnnouncementsView() {
  const { state, dispatch } = useLMS();

  return (
    <div className="lms-page" style={{ padding: 30, maxWidth: 700, margin: '0 auto' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 13, marginBottom: 24 }}>
        <div style={{ width: 46, height: 46, borderRadius: 14, background: 'oklch(0.90 0.08 310)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <Svg size={22} color="oklch(0.50 0.22 310)">
            <polyline points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
            <path d="M15.54 8.46a5 5 0 010 7.07"/>
            <path d="M19.07 4.93a10 10 0 010 14.14"/>
          </Svg>
        </div>
        <div>
          <h2 style={{ fontSize: 22, fontWeight: 800, color: C.p800 }}>Announcements</h2>
          <p style={{ fontSize: 13, color: C.txtSub }}>{state.announcements.length} posts · Newest first</p>
        </div>
      </div>

      {/* Post form */}
      <div style={{ background: '#fff', borderRadius: 18, padding: 18, boxShadow: `0 2px 16px oklch(0.50 0.15 280 / 0.07)`, border: `1.5px solid ${C.border}`, marginBottom: 20 }}>
        <div style={{ display: 'flex', gap: 11, alignItems: 'flex-start' }}>
          <div style={{ width: 36, height: 36, borderRadius: '50%', background: C.gradBtn, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 12, fontWeight: 700, flexShrink: 0 }}>AR</div>
          <div style={{ flex: 1 }}>
            <textarea
              value={state.announceDraft}
              onChange={e => dispatch({ type: 'SET_ANN_DRAFT', v: e.target.value })}
              placeholder="What do you want to share with your students?"
              className="lms-input"
              style={{ width: '100%', border: `1.5px solid ${C.border}`, borderRadius: 11, padding: '11px 13px', fontSize: 14, resize: 'none', height: 82, background: C.p50, lineHeight: 1.6, display: 'block', color: C.txt }}
            />
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 9 }}>
              <Btn onClick={() => dispatch({ type: 'POST_ANN' })} size="lg">Post Announcement</Btn>
            </div>
          </div>
        </div>
      </div>

      {/* Feed */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
        {state.announcements.map(ann => (
          <div key={ann.id} className="lms-card" style={{ background: '#fff', borderRadius: 16, padding: '16px 18px', boxShadow: `0 2px 12px oklch(0.50 0.15 280 / 0.07)`, border: `1.5px solid ${C.borderLight}`, display: 'flex', gap: 12, transition: 'all 0.2s' }}>
            <div style={{ width: 38, height: 38, borderRadius: '50%', background: 'linear-gradient(135deg,oklch(0.52 0.22 310),oklch(0.62 0.22 300))', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Svg size={14} color="#fff"><path d="M3 11l19-9-9 19-2-8-8-2z"/></Svg>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
                <span style={{ fontSize: 13, fontWeight: 700, color: C.p600 }}>{state.course.mentor}</span>
                <span style={{ fontSize: 11, color: C.txtMut, background: C.p50, padding: '2px 9px', borderRadius: 8, fontWeight: 500 }}>{fmtRel(ann.ts)}</span>
              </div>
              <p style={{ fontSize: 14, color: C.txt, lineHeight: 1.65, textWrap: 'pretty' }}>{ann.msg}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
