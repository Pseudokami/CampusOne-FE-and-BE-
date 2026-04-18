import express from 'express';
import cors from 'cors';
import * as dotenv from 'dotenv';
import * as path from 'path';
dotenv.config({ path: path.resolve(process.cwd(), '.env') });

const app = express();
app.use(cors());
app.use(express.json());

// Health check
app.get('/health', (_req, res) => {
  res.json({ status: 'ok', message: 'Campus Portal Backend running' });
});

// Import routes
import enrollmentRouter from './routes/enrollment';
import authRouter from './routes/auth';
import profileRouter from './routes/profile';
import gradesRouter from './routes/grades';
import dashboardRouter from './routes/dashboard';
import subjectsRouter from './routes/subjects';
import coursesRouter from './routes/courses';
import alumniRouter from './routes/alumni';

app.use('/api/enrollment', enrollmentRouter);
app.use('/api/auth', authRouter);
app.use('/api/profile', profileRouter);
app.use('/api/grades', gradesRouter);
app.use('/api/dashboard', dashboardRouter);
app.use('/api/subjects', subjectsRouter);
app.use('/api/courses', coursesRouter);
app.use('/api/alumni', alumniRouter);

const PORT = process.env.PORT ?? 3000;
app.listen(PORT, () => {
  console.log(`Campus Portal Backend running on http://localhost:${PORT}`);
  console.log(`Health check: http://localhost:${PORT}/health`);
});

export default app;
