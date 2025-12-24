import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import path from 'path';
import { connectDB } from './config/db';
import jobRoutes from './routes/jobRoutes';

dotenv.config();

connectDB();

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(helmet({
    crossOriginResourcePolicy: { policy: "cross-origin" }
}));
app.use(express.json());

// Static folder for reports
app.use('/reports', express.static(path.join(process.cwd(), 'public/reports')));

app.get('/health', (req, res) => {
    res.json({ ok: true });
});

// Routes
app.use('/api/jobs', jobRoutes);

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
