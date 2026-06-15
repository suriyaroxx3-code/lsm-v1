import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import sequelize from './config/db.js';
import { ENV } from './config/env.js';

// Routes
import courseRoutes       from './routes/courseRoutes.js';
import weekRoutes         from './routes/weekRoutes.js';
import dayRoutes          from './routes/dayRoutes.js';
import announcementRoutes from './routes/announcementRoutes.js';
import resourceRoutes     from './routes/resourceRoutes.js';

// Middleware
import { errorHandler, notFound } from './middleware/errorHandler.js';

const app = express();

// ── CORE MIDDLEWARE ───────────────────────────────────────────
app.use(helmet());
app.use(cors({ origin: ENV.CORS_ORIGIN, credentials: true }));
app.use(morgan(ENV.NODE_ENV === 'development' ? 'dev' : 'combined'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ── ROUTES ────────────────────────────────────────────────────
app.use('/api/courses', courseRoutes);

// Nested: /api/courses/:courseId/weeks
app.use('/api/courses/:courseId/weeks',         weekRoutes);
app.use('/api/courses/:courseId/announcements', announcementRoutes);
app.use('/api/courses/:courseId/resources',     resourceRoutes);

// Nested: /api/weeks/:weekId/days
app.use('/api/weeks/:weekId/days', dayRoutes);

// ── HEALTH CHECK ─────────────────────────────────────────────
app.get('/api/health', (_req, res) => res.json({ status: 'ok', env: ENV.NODE_ENV }));

// ── 404 + ERROR ──────────────────────────────────────────────
app.use(notFound);
app.use(errorHandler);

// ── START ─────────────────────────────────────────────────────
async function start() {
  try {
    await sequelize.authenticate();
    console.log('[DB] Connection established');
    await sequelize.sync({ alter: ENV.NODE_ENV === 'development' });
    console.log('[DB] Models synced');
    app.listen(ENV.PORT, () =>
      console.log(`[Server] Running on http://localhost:${ENV.PORT}`)
    );
  } catch (err) {
    console.error('[Startup] Failed:', err);
    process.exit(1);
  }
}

start();
