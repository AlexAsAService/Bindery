import { Router, Request, Response } from 'express';

export const renderRouter: Router = Router();

/**
 * POST /render/html
 * Accept raw HTML body and return a PDF.
 *
 * Expected body: { html: string, options?: RenderOptions }
 * Response: application/pdf
 *
 * TODO: pipe body.html through rendering engine and stream PDF back.
 */
renderRouter.post('/html', (_req: Request, res: Response) => {
  // Stub
  res.status(501).json({
    error: 'Not implemented',
    endpoint: 'POST /render/html',
  });
});

/**
 * POST /render/url
 * Fetch and render a remote URL into a PDF.
 *
 * Expected body: { url: string, options?: RenderOptions }
 * Response: application/pdf
 *
 * TODO: validate URL, fetch via headless browser, return PDF.
 */
renderRouter.post('/url', (_req: Request, res: Response) => {
  // Stub
  res.status(501).json({
    error: 'Not implemented',
    endpoint: 'POST /render/url',
  });
});

/**
 * POST /render/markdown
 * Convert a Markdown string into a styled PDF.
 *
 * Expected body: { markdown: string, options?: RenderOptions }
 * Response: application/pdf
 *
 * TODO: parse markdown → HTML, then render to PDF.
 */
renderRouter.post('/markdown', (_req: Request, res: Response) => {
  // Stub
  res.status(501).json({
    error: 'Not implemented',
    endpoint: 'POST /render/markdown',
  });
});
