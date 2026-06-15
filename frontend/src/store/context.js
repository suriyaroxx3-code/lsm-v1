import { createContext, useContext } from 'react';

// ── CONTEXT ──────────────────────────────────────────────────
export const LMSCtx = createContext(null);

export const useLMS = () => useContext(LMSCtx);
