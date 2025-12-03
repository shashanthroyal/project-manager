import express from 'express';
import authMiddleware from '../middlewares/auth.js';
import { createWorkspace , getWorkspace } from '../controllers/workspaceController.js';

const router = express.Router();

router.post('/', authMiddleware, createWorkspace);
router.get('/:id', authMiddleware , getWorkspace);

export default router;