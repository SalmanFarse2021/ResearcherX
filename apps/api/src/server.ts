import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import * as dotenv from 'dotenv';
import path from 'path';
import { connectDB } from './config/db';
import jobRoutes from './routes/jobRoutes';
// Worker runs separately now
import rateLimit from 'express-rate-limit'; // Add rate limit

dotenv.config();

connectDB();

const app = express();
const PORT = parseInt(process.env.PORT || '4000', 10);

app.use(cors({
    origin: ['http://localhost:3000', 'http://127.0.0.1:3000'],
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(helmet({
    crossOriginResourcePolicy: { policy: "cross-origin" }
} as any));
app.use(express.json());

// Request logger
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} ${req.method} ${req.url}`);
    next();
});

const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
});
app.use(limiter);

// Static folder for reports
app.use('/reports', express.static(path.join(process.cwd(), 'public/reports')));

app.get('/health', (req, res) => {
    res.json({ ok: true });
});

// Routes
app.use('/api/jobs', jobRoutes);

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
});
