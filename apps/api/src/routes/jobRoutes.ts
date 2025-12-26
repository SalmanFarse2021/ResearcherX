import { Router } from 'express';
import { createJob, getJob, listJobs, downloadReport } from '../controllers/jobController'; // Added downloadReport
import { verifyFirebaseToken } from '../middleware/auth';

const router = Router();

router.post('/', verifyFirebaseToken, createJob);
router.get('/:id', verifyFirebaseToken, getJob);
router.get('/:id/report', verifyFirebaseToken, downloadReport);
router.get('/', verifyFirebaseToken, listJobs);

export default router;
