
import express from 'express';
import multer from 'multer';
import imageEnhancerController from '../controllers/imageEnhancerController.js';

const router = express.Router();
const upload = multer({ 
    dest: 'uploads/',
    limits: {
        fileSize: 10 * 1024 * 1024, 
    },
    fileFilter: (req, file, cb) => {
        if (file.mimetype.startsWith('image/')) {
            cb(null, true);
        } else {
            cb(new Error('Only image files are allowed!'), false);
        }
    }
});


router.get('/health', imageEnhancerController.healthCheck);


router.get('/enhancement-types', imageEnhancerController.getEnhancementTypes);


router.post('/enhance-face', 
    upload.single('image'), 
    imageEnhancerController.enhanceFace
);


router.post('/batch-enhance',
    upload.array('images', 10), 
    imageEnhancerController.batchEnhance
);


router.use((error, req, res, next) => {
    if (error instanceof multer.MulterError) {
        if (error.code === 'LIMIT_FILE_SIZE') {
            return res.status(400).json({
                error: 'File too large',
                message: 'File size must be less than 10MB'
            });
        }
        if (error.code === 'LIMIT_FILE_COUNT') {
            return res.status(400).json({
                error: 'Too many files',
                message: 'Maximum 10 files allowed for batch processing'
            });
        }
    }
    res.status(400).json({
        error: 'Upload error',
        message: error.message
    });
});

export default router;