import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import connectDB from './src/config/db.js';
import authRoutes from './src/routes/authRoutes.js';
import productRoutes from './src/routes/productRoutes.js';
import orderRoutes from './src/routes/orderRoutes.js';

const app = express();
app.use(cors({ origin: process.env.CLIENT_URL?.split(',') || 'http://localhost:5173' }));
app.use(express.json({ limit: '2mb' }));
app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to Flipmart API',
    status: 'Server is running'
  });
});
app.get('/api/health', (_req, res) => res.json({ status: 'ok', app: 'Flipmart API' }));
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use((req, res) => res.status(404).json({ message: `Route not found: ${req.method} ${req.originalUrl}` }));
app.use((error, _req, res, _next) => { console.error(error); res.status(500).json({ message: 'Internal server error' }); });
const port = process.env.PORT || 5000;
connectDB().then(() => app.listen(port, () => console.log(`Flipmart API running on http://localhost:${port}`)));
