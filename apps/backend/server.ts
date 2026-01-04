import express from 'express';
import cors from 'cors';
import authRouter from './routes/auth';
import expensesRouter from './routes/expenses';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
  credentials: true
}));

app.use(express.json());

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Routes
app.use('/api/auth', authRouter);
app.use('/api/expenses', expensesRouter);

// 404 handler
app.use('/api/*', (req, res) => {
  res.status(404).json({ error: 'Endpoint not found' });
});

app.listen(PORT, () => {
  console.log(`🚀 ExpenseTrack Backend: http://localhost:${PORT}`);
  console.log(`📊 Health: http://localhost:${PORT}/api/health`);
  console.log(`💰 Expenses: http://localhost:${PORT}/api/expenses`);
  console.log(`🔐 Auth: http://localhost:${PORT}/api/auth`);
});
