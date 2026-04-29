import express, { type Express } from 'express';
import { renderRouter } from '@/routes/render';
import { healthRouter } from '@/routes/health';

const app: Express = express();

app.use(express.json({ limit: '10mb' }));
app.use(express.text({ type: 'text/html', limit: '10mb' }));

// Routes
app.use('/render', renderRouter);
app.use('/', healthRouter);

export { app };
