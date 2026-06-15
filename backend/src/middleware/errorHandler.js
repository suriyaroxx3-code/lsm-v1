// ── GLOBAL ERROR HANDLER ─────────────────────────────────────
export function errorHandler(err, req, res, _next) {
  console.error('[Error]', err.stack || err.message);
  const status = err.status || err.statusCode || 500;
  res.status(status).json({
    error: err.message || 'Internal server error',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
}

// ── 404 HANDLER ──────────────────────────────────────────────
export function notFound(req, res) {
  res.status(404).json({ error: `Route ${req.method} ${req.path} not found` });
}
