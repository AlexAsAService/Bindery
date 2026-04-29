import { Router, Request, Response } from 'express';

export const healthRouter = Router();

/**
 * GET /healthz
 * Liveness probe — confirms the process is alive.
 */
healthRouter.get('/healthz', (_req: Request, res: Response) => {
  res.status(200).json({ status: 'ok' });
});

/**
 * GET /readyz
 * Readiness probe — validates the rendering pipeline is operational.
 * TODO: wire in a real renderer ping before returning 200.
 */
healthRouter.get('/readyz', (_req: Request, res: Response) => {
  // Stub: always ready until renderer is wired
  res.status(200).json({ status: 'ready' });
});
