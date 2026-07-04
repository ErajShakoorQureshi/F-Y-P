import AdvancedFaceEnhancer from '../models/AdvancedFaceEnhancer.js';
import fs from 'fs';

if (process.env.NODE_ENV === 'development') {
    process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';
}

const faceEnhancer = new AdvancedFaceEnhancer();

class ImageEnhancerController {
    
    constructor() {
        // Initialize with SSL handling
        this.setupSSL();
    }

    setupSSL() {
        if (process.env.NODE_ENV === 'development') {
            // Remove the await - import is synchronous
            import('https').then(https => {
                https.globalAgent.options.rejectUnauthorized = false;
                console.log('🔓 SSL verification disabled for development');
            }).catch(error => {
                console.warn('⚠️ Could not disable SSL verification:', error.message);
            });
        }
    }
    
    healthCheck = (req, res) => {
        const memoryUsage = process.memoryUsage();
        
        res.json({
            status: 'healthy',
            server: 'Advanced Face Enhancement Server',
            version: '2.0.0',
            memory: {
                rss: Math.round(memoryUsage.rss / 1024 / 1024) + 'MB',
                heap: Math.round(memoryUsage.heapUsed / 1024 / 1024) + 'MB'
            },
            uptime: Math.round(process.uptime()) + 's',
            timestamp: new Date().toISOString(),
            ssl: process.env.NODE_TLS_REJECT_UNAUTHORIZED === '0' ? 'development_mode' : 'secure'
        });
    };
    
    getEnhancementTypes = (req, res) => {
        res.json({
            enhancementTypes: [
                {
                    id: 'realistic_blend',
                    name: 'Realistic Blend',
                    description: 'Natural skin blending and color harmonization',
                    variations: [
                        'Natural Finish',
                        'Soft Glow',
                        'Warm Tones',
                        'Cool Tones',
                        'Matte Finish',
                        'Dewy Look'
                    ]
                },
                {
                    id: 'skin_smoothing', 
                    name: 'Skin Smoothing',
                    description: 'Professional skin retouching and smoothing',
                    variations: [
                        'Light Smoothing',
                        'Professional Retouch',
                        'Pore Refining',
                        'Blemish Removal',
                        'Even Skin Tone',
                        'Glass Skin Effect'
                    ]
                },
                {
                    id: 'feature_enhancement',
                    name: 'Feature Enhancement',
                    description: 'Enhanced facial features and clarity',
                    variations: [
                        'Eye Enhancement',
                        'Lip Definition',
                        'Facial Contouring',
                        'Detail Sharpening',
                        'Natural Makeup Look',
                        'Professional Makeover'
                    ]
                },
                {
                    id: 'super_resolution',
                    name: 'Super Resolution',
                    description: '2x upscaling with detail preservation',
                    variations: [
                        'Detail Enhancement',
                        'Texture Recovery',
                        'Noise Reduction',
                        'Edge Sharpening',
                        'Artifact Removal',
                        'Crisp Upscaling'
                    ]
                },
                {
                    id: 'professional_portrait',
                    name: 'Professional Portrait',
                    description: 'Studio-quality portrait enhancement',
                    variations: [
                        'Studio Lighting',
                        'Background Blur',
                        'Professional Retouch',
                        'Color Grading',
                        'Dramatic Lighting',
                        'Natural Studio'
                    ]
                },
                {
                    id: 'gan_style',
                    name: 'GAN Style',
                    description: 'AI-style neural enhancement',
                    variations: [
                        'Neural Artistic',
                        'Digital Painting',
                        'Anime Style',
                        'Oil Painting',
                        'Sketch Effect',
                        'Cyberpunk Style'
                    ]
                }
            ]
        });
    };

    enhanceFace = async (req, res) => {
        let tempFileCleaned = false;
        
        try {
            if (!req.file) {
                return res.status(400).json({ error: 'No image file provided' });
            }

            const { enhancementType = 'realistic_blend' } = req.body;
            
            console.log(`📨 Processing image with ${enhancementType} and generating variations...`);
            
            const imageBuffer = fs.readFileSync(req.file.path);
            
            // Generate variations with timeout protection
            const variations = await Promise.race([
                this.generateVariations(imageBuffer, enhancementType),
                new Promise((_, reject) => 
                    setTimeout(() => reject(new Error('Processing timeout after 30 seconds')), 30000)
                )
            ]);
            
            // Clean up uploaded file
            this.safeFileDelete(req.file.path);
            tempFileCleaned = true;
            
            res.json({
                success: true,
                enhancementType,
                variations: variations.length,
                results: variations
            });
            
        } catch (error) {
            console.error('❌ Enhancement error:', error);
            
            if (!tempFileCleaned && req.file && fs.existsSync(req.file.path)) {
                this.safeFileDelete(req.file.path);
            }
            
            // Handle specific error types
            if (error.message.includes('timeout')) {
                return res.status(408).json({ 
                    error: 'Processing timeout',
                    details: 'Image processing took too long. Try a smaller image or different enhancement type.'
                });
            }
            
            if (error.message.includes('SSL') || error.message.includes('EPROTO')) {
                return res.status(500).json({ 
                    error: 'Network configuration issue',
                    details: 'SSL error encountered. Please try again.',
                    code: 'NETWORK_ERROR'
                });
            }
            
            res.status(500).json({ 
                error: 'Failed to enhance image',
                details: error.message 
            });
        }
    };

    // Add safe file deletion helper
    safeFileDelete(filePath) {
        try {
            if (fs.existsSync(filePath)) {
                fs.unlinkSync(filePath);
                console.log(`✅ Temporary file cleaned: ${filePath}`);
            }
        } catch (deleteError) {
            console.warn(`⚠️ Could not delete temp file: ${deleteError.message}`);
        }
    }

    generateVariations = async (imageBuffer, enhancementType) => {
        const variations = [];
        const variationConfigs = this.getVariationConfigs(enhancementType);
        
        console.log(`🔄 Generating ${variationConfigs.length} variations for ${enhancementType}...`);
        
        for (const config of variationConfigs) {
            try {
                console.log(`🎨 Processing: ${config.name}`);
                
                const enhancedBuffer = await faceEnhancer.enhanceFace(
                    imageBuffer, 
                    enhancementType,
                    config.parameters
                );
                
                variations.push({
                    name: config.name,
                    description: config.description,
                    image: enhancedBuffer.toString('base64'),
                    format: 'png',
                    size: enhancedBuffer.length
                });
                
                // Small delay to prevent system overload
                await new Promise(resolve => setTimeout(resolve, 100));
                
            } catch (error) {
                console.error(`❌ Failed to generate variation ${config.name}:`, error.message);
                // Continue with other variations even if one fails
            }
        }

        if (variations.length === 0) {
            throw new Error('All variations failed to process');
        }
        
        return variations;
    };

    getVariationConfigs = (enhancementType) => {
        const configs = {
            realistic_blend: [
                {
                    name: 'Natural Finish',
                    description: 'Balanced skin tones with natural texture preservation',
                    parameters: { intensity: 0.6, saturation: 1.0, contrast: 1.1 }
                },
                {
                    name: 'Soft Glow',
                    description: 'Subtle glow effect with smooth skin texture',
                    parameters: { intensity: 0.8, glow: 0.3, smoothness: 0.4 }
                },
                {
                    name: 'Warm Tones',
                    description: 'Warm color temperature with golden undertones',
                    parameters: { intensity: 0.7, warmth: 0.6, saturation: 1.2 }
                },
                {
                    name: 'Cool Tones',
                    description: 'Cool color temperature with porcelain finish',
                    parameters: { intensity: 0.7, coolness: 0.6, brightness: 1.1 }
                },
                {
                    name: 'Matte Finish',
                    description: 'Matte skin texture with reduced shine',
                    parameters: { intensity: 0.5, matte: 0.8, detail: 0.9 }
                },
                {
                    name: 'Dewy Look',
                    description: 'Fresh dewy skin with natural highlight',
                    parameters: { intensity: 0.9, dewy: 0.7, glow: 0.4 }
                }
            ],
            skin_smoothing: [
                {
                    name: 'Light Smoothing',
                    description: 'Subtle smoothing while preserving natural texture',
                    parameters: { smoothness: 0.3, preserveDetail: 0.9 }
                },
                {
                    name: 'Professional Retouch',
                    description: 'Professional-grade skin retouching',
                    parameters: { smoothness: 0.6, blemishRemoval: 0.8 }
                },
                {
                    name: 'Pore Refining',
                    description: 'Pore minimization with texture refinement',
                    parameters: { smoothness: 0.5, poreRefining: 0.7 }
                },
                {
                    name: 'Blemish Removal',
                    description: 'Advanced blemish and spot removal',
                    parameters: { smoothness: 0.4, blemishRemoval: 0.9 }
                },
                {
                    name: 'Even Skin Tone',
                    description: 'Color correction and tone evening',
                    parameters: { smoothness: 0.5, evenTone: 0.8 }
                },
                {
                    name: 'Glass Skin Effect',
                    description: 'Korean glass skin aesthetic',
                    parameters: { smoothness: 0.7, glow: 0.6, clarity: 0.8 }
                }
            ],
            feature_enhancement: [
                {
                    name: 'Eye Enhancement',
                    description: 'Brighten and enhance eye details',
                    parameters: { eyeEnhance: 0.8, brightness: 1.2 }
                },
                {
                    name: 'Lip Definition',
                    description: 'Sharpen and enhance lip details',
                    parameters: { lipEnhance: 0.7, saturation: 1.3 }
                },
                {
                    name: 'Facial Contouring',
                    description: 'Subtle facial contour enhancement',
                    parameters: { contour: 0.6, structure: 0.5 }
                },
                {
                    name: 'Detail Sharpening',
                    description: 'Overall detail and clarity enhancement',
                    parameters: { sharpness: 0.8, clarity: 0.7 }
                },
                {
                    name: 'Natural Makeup Look',
                    description: 'Subtle digital makeup enhancement',
                    parameters: { makeup: 0.5, natural: 0.9 }
                },
                {
                    name: 'Professional Makeover',
                    description: 'Complete feature enhancement',
                    parameters: { overallEnhance: 0.8, professional: 0.9 }
                }
            ],
            super_resolution: [
                {
                    name: 'Detail Enhancement',
                    description: 'Maximum detail preservation',
                    parameters: { scale: 2, detail: 0.9 }
                },
                {
                    name: 'Texture Recovery',
                    description: 'Texture and pattern recovery',
                    parameters: { scale: 2, texture: 0.8 }
                },
                {
                    name: 'Noise Reduction',
                    description: 'Clean upscaling with noise removal',
                    parameters: { scale: 2, denoise: 0.7 }
                },
                {
                    name: 'Edge Sharpening',
                    description: 'Enhanced edge definition',
                    parameters: { scale: 2, sharpness: 0.8 }
                },
                {
                    name: 'Artifact Removal',
                    description: 'Remove compression artifacts',
                    parameters: { scale: 2, clean: 0.9 }
                },
                {
                    name: 'Crisp Upscaling',
                    description: 'Balanced crisp upscaling',
                    parameters: { scale: 2, balanced: 0.8 }
                }
            ],
            professional_portrait: [
                {
                    name: 'Studio Lighting',
                    description: 'Professional studio lighting effect',
                    parameters: { lighting: 0.8, professional: 0.9 }
                },
                {
                    name: 'Background Blur',
                    description: 'Portrait mode with bokeh effect',
                    parameters: { bokeh: 0.7, focus: 0.8 }
                },
                {
                    name: 'Professional Retouch',
                    description: 'High-end professional retouch',
                    parameters: { retouch: 0.9, quality: 1.0 }
                },
                {
                    name: 'Color Grading',
                    description: 'Cinematic color grading',
                    parameters: { colorGrade: 0.8, cinematic: 0.7 }
                },
                {
                    name: 'Dramatic Lighting',
                    description: 'Dramatic portrait lighting',
                    parameters: { drama: 0.8, contrast: 1.3 }
                },
                {
                    name: 'Natural Studio',
                    description: 'Natural studio portrait look',
                    parameters: { natural: 0.9, clean: 0.8 }
                }
            ],
            gan_style: [
                {
                    name: 'Neural Artistic',
                    description: 'AI artistic style transfer',
                    parameters: { style: 'artistic', intensity: 0.7 }
                },
                {
                    name: 'Digital Painting',
                    description: 'Digital painting effect',
                    parameters: { style: 'painting', intensity: 0.8 }
                },
                {
                    name: 'Anime Style',
                    description: 'Anime/Manga style transformation',
                    parameters: { style: 'anime', intensity: 0.9 }
                },
                {
                    name: 'Oil Painting',
                    description: 'Classic oil painting effect',
                    parameters: { style: 'oil_paint', intensity: 0.7 }
                },
                {
                    name: 'Sketch Effect',
                    description: 'Pencil sketch style',
                    parameters: { style: 'sketch', intensity: 0.6 }
                },
                {
                    name: 'Cyberpunk Style',
                    description: 'Cyberpunk neon aesthetic',
                    parameters: { style: 'cyberpunk', intensity: 0.8 }
                }
            ]
        };

        return configs[enhancementType] || configs.realistic_blend;
    };

    batchEnhance = async (req, res) => {
        try {
            if (!req.files || req.files.length === 0) {
                return res.status(400).json({ error: 'No images provided' });
            }

            const enhancementType = req.body.enhancementType || 'realistic_blend';
            const results = [];
            
            for (const file of req.files) {
                try {
                    const imageBuffer = fs.readFileSync(file.path);
                    const variations = await this.generateVariations(imageBuffer, enhancementType);
                    
                    results.push({
                        filename: file.originalname,
                        success: true,
                        variations: variations.length,
                        results: variations
                    });
                    
                    // Clean up file
                    this.safeFileDelete(file.path);
                    
                } catch (error) {
                    console.error(`❌ Failed to process ${file.originalname}:`, error);
                    results.push({
                        filename: file.originalname,
                        success: false,
                        error: error.message
                    });
                    this.safeFileDelete(file.path);
                }
            }
            
            res.json({
                success: true,
                processed: results.filter(r => r.success).length,
                failed: results.filter(r => !r.success).length,
                enhancementType,
                results
            });
            
        } catch (error) {
            console.error('❌ Batch enhancement error:', error);
            
            if (req.files) {
                req.files.forEach(file => {
                    this.safeFileDelete(file.path);
                });
            }
            
            res.status(500).json({ 
                error: 'Batch processing failed',
                details: error.message 
            });
        }
    };
}

export default new ImageEnhancerController();