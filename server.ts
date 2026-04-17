import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const JWT_SECRET = process.env.JWT_SECRET || 'fallback-secret-for-dev';

// Mock Database
const USERS = [
  { id: '1', email: 'user@example.com', password: '$2a$10$393.R27m0m2m.Z3C2iB9uO' }, // password: password123
];

const TRANSACTIONS = [
  { id: '1', userId: '1', amount: 1200, category: 'Salary', date: '2024-03-01', type: 'income', description: 'Monthly Pay' },
  { id: '2', userId: '1', amount: 50, category: 'Food', date: '2024-03-02', type: 'expense', description: 'Lunch' },
  { id: '3', userId: '1', amount: 150, category: 'Shopping', date: '2024-03-05', type: 'expense', description: 'New Shoes' },
  { id: '4', userId: '1', amount: 80, category: 'Utilities', date: '2024-03-10', type: 'expense', description: 'Electric Bill' },
  { id: '5', userId: '1', amount: 200, category: 'Salary', date: '2024-03-15', type: 'income', description: 'Freelance Gig' },
  { id: '6', userId: '1', amount: 45, category: 'Transport', date: '2024-03-20', type: 'expense', description: 'Bus Pass' },
];

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Auth Middleware
  const authenticateToken = (req: any, res: any, next: any) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) return res.status(401).json({ error: 'Access token required' });

    jwt.verify(token, JWT_SECRET, (err: any, user: any) => {
      if (err) return res.status(403).json({ error: 'Invalid or expired token' });
      req.user = user;
      next();
    });
  };

  // API Routes
  app.post('/api/auth/login', async (req, res) => {
    const { email, password } = req.body;
    const user = USERS.find(u => u.email === email);

    if (!user) return res.status(401).json({ error: 'Invalid credentials' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json({ error: 'Invalid credentials' });

    const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: '1h' });
    res.json({ token, user: { id: user.id, email: user.email } });
  });

  app.get('/api/dashboard/stats', authenticateToken, (req: any, res) => {
    const userTransactions = TRANSACTIONS.filter(t => t.userId === req.user.id);
    const totalIncome = userTransactions.filter(t => t.type === 'income').reduce((acc, t) => acc + t.amount, 0);
    const totalExpenses = userTransactions.filter(t => t.type === 'expense').reduce((acc, t) => acc + t.amount, 0);
    const balance = totalIncome - totalExpenses;

    res.json({
      totalIncome,
      totalExpenses,
      balance,
      transactionCount: userTransactions.length
    });
  });

  app.get('/api/dashboard/transactions', authenticateToken, (req: any, res) => {
    const userTransactions = TRANSACTIONS.filter(t => t.userId === req.user.id);
    res.json(userTransactions);
  });

  // Vite integration
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
  });
}

startServer();
