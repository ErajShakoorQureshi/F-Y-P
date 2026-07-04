import flaskService from '../services/flaskService.js';
import { ENHANCEMENT_TYPES } from '../config/constants.js';

class GapGANController {
    async enhanceImage(req, res, next) {
        try {
            if (!req.file) {
                return res.status(400).json({
                    status: 'error',
                    message: 'No image file provided'
                });
            }

            console.log('Processing image with realistic enhancement...');

            const result = await flaskService.callFlaskAPI(req.file.buffer);

            res.json({
                status: 'success',
                message: 'Image enhanced successfully',
                data: result
            });

        } catch (error) {
            next(error);
        }
    }

    async enhanceBatch(req, res, next) {
        try {
            if (!req.files || req.files.length === 0) {
                return res.status(400).json({
                    status: 'error',
                    message: 'No image files provided'
                });
            }

            const results = [];

            for (const file of req.files) {
                try {
                    const result = await flaskService.callFlaskAPI(file.buffer);
                    results.push({
                        filename: file.originalname,
                        ...result
                    });
                } catch (error) {
                    results.push({
                        filename: file.originalname,
                        status: 'error',
                        message: error.message
                    });
                }
            }

            res.json({
                status: 'success',
                message: `Processed ${results.length} images`,
                data: results
            });

        } catch (error) {
            next(error);
        }
    }

    getEnhancementTypes(req, res, next) {
        try {
            const enhancementTypes = [
                { 
                    value: ENHANCEMENT_TYPES.REALISTIC, 
                    label: 'Realistic Enhancement', 
                    description: 'GFPGAN face restoration with quality improvements'
                }
            ];

            res.json({
                status: 'success',
                data: enhancementTypes
            });
        } catch (error) {
            next(error);
        }
    }
}

export default new GapGANController();