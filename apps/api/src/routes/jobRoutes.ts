import express from 'express';
import { createJob, getJob, listJobs } from '../controllers/jobController';
import { verifyFirebaseToken } from '../middleware/auth';

const router = express.Router();

router.use(verifyFirebaseToken);

router.post('/', createJob);
router.get('/', listJobs);
router.get('/:id', getJob);

export default router;
