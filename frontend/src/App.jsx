import { useReducer, useMemo } from 'react';
import { LMSCtx } from './store/context';
import { lmsReducer } from './store/reducer';
import { INITIAL_STATE } from './data/initialState';
import { calcProgress } from './utils/formatters';
import { C } from './constants/tokens';
import { GlobalStyles } from './styles/GlobalStyles';
import { Sidebar } from './components/layout/Sidebar';
import { TopBar } from './components/layout/TopBar';
import { Dashboard } from './components/views/Dashboard';
import { CourseView } from './components/views/CourseView';
import { ResourcesView } from './components/views/ResourcesView';
import { AnnouncementsView } from './components/views/AnnouncementsView';
import { DayModal } from './components/modals/DayModal';

// ── ROOT APP ─────────────────────────────────────────────────
export function App() {
  const [state, dispatch] = useReducer(lmsReducer, INITIAL_STATE);
  const progress = useMemo(() => calcProgress(state.weeks), [state.weeks]);

  return (
    <LMSCtx.Provider value={{ state, dispatch, progress }}>
      <GlobalStyles />
      <div style={{ display: 'flex', minHeight: '100vh', background: C.bg }}>
        <Sidebar />
        <div style={{ flex: 1, marginLeft: 256, display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
          <TopBar />
          <main style={{ flex: 1, overflowY: 'auto' }}>
            {state.currentView === 'dashboard'     && <Dashboard />}
            {state.currentView === 'course'        && <CourseView />}
            {state.currentView === 'resources'     && <ResourcesView />}
            {state.currentView === 'announcements' && <AnnouncementsView />}
          </main>
        </div>
        {state.dayModalOpen && <DayModal />}
      </div>
    </LMSCtx.Provider>
  );
}
