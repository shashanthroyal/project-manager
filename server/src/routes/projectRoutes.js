import express from 'express';
import { createProject , getProject } from '../controllers/projectController.js';
import authMiddleware from '../middlewares/auth.js';

const router = express.Router();

router.post('/', authMiddleware , createProject)
router.post('/:id', authMiddleware , getProject)

export default router