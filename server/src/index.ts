import express from 'express';
import cors from 'cors';
import authRoutes from './routes/auth';
import recordRoutes from './routes/records';
import userRoutes from './routes/users';
import { seedDatabase } from './data/db';

const app = express();
const PORT = process.env['PORT'] || 3000;

// ✅ CORS — allow all origins (fixes localhost vs IP issues)
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request logger
app.use((req, _res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.path} ${req.query['delay'] ? `(delay: ${req.query['delay']}ms)` : ''}`);
  next();
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/records', recordRoutes);
app.use('/api/users', userRoutes);

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString(), service: 'NexusApp API' });
});

// 404 handler
app.use((_req, res) => {
  res.status(404).json({ message: 'Endpoint not found' });
});

// Error handler
app.use((err: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error('Unhandled error:', err.message);
  res.status(500).json({ message: 'Internal server error' });
});

// Boot
seedDatabase().then(() => {
  app.listen(PORT, () => {
    console.log(`\n🚀 NexusApp API running on http://localhost:${PORT}`);
    console.log(`📋 Health: http://localhost:${PORT}/api/health\n`);
  });
});
