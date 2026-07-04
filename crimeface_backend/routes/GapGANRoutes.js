import express from 'express';
import GapGANController from '../controllers/GapGANController.js';
import { uploadSingle, uploadMultiple } from '../middleware/uploadMiddleware.js';

const router = express.Router();

router.post('/enhance', uploadSingle, GapGANController.enhanceImage);

router.post('/enhance-batch', uploadMultiple, GapGANController.enhanceBatch);

router.get('/enhancement-types', GapGANController.getEnhancementTypes);

export default router;