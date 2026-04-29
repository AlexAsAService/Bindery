import { describe, it, expect } from 'vitest';
import request from 'supertest';
import { app } from '@/app';

describe('POST /render/html', () => {
  it('returns 501 not implemented', async () => {
    const res = await request(app)
      .post('/render/html')
      .send({ html: '<p>hello</p>' });
    expect(res.status).toBe(501);
  });
});

describe('POST /render/url', () => {
  it('returns 501 not implemented', async () => {
    const res = await request(app)
      .post('/render/url')
      .send({ url: 'https://example.com' });
    expect(res.status).toBe(501);
  });
});

describe('POST /render/markdown', () => {
  it('returns 501 not implemented', async () => {
    const res = await request(app)
      .post('/render/markdown')
      .send({ markdown: '# Hello' });
    expect(res.status).toBe(501);
  });
});
