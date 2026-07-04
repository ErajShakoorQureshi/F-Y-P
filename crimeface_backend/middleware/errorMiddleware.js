
import { UPLOAD_LIMITS } from '../config/constants.js';
const errorMiddleware = (error, req, res, next) => {
    console.error('Error:', error);

    
    if (error instanceof multer.MulterError) {
        if (error.code === 'LIMIT_FILE_SIZE') {
            return res.status(400).json({
                status: 'error',
                message: `File too large. Maximum size is ${UPLOAD_LIMITS.fileSize / (1024 * 1024)}MB.`
            });
        }
        if (error.code === 'LIMIT_FILE_COUNT') {
            return res.status(400).json({
                status: 'error',
                message: `Too many files. Maximum ${UPLOAD_LIMITS.files} files allowed.`
            });
        }
    }

    
    if (error.isAxiosError) {
        return res.status(502).json({
            status: 'error',
            message: 'Flask server is not responding'
        });
    }

    
    res.status(error.status || 500).json({
        status: 'error',
        message: error.message || 'Internal server error'
    });
};

module.exports = errorMiddleware;