
import multer from 'multer';
import { UPLOAD_LIMITS } from '../config/constants.js';
const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
        cb(null, true);
    } else {
        cb(new Error('Only image files are allowed!'), false);
    }
};

const upload = multer({
    storage: storage,
    limits: {
        fileSize: UPLOAD_LIMITS.fileSize
    },
    fileFilter: fileFilter
});


export const uploadSingle = upload.single('image');


export const uploadMultiple = upload.array('images', UPLOAD_LIMITS.files);

