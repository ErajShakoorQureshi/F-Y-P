import sharp from 'sharp';
import fs from 'fs';

class AdvancedFaceEnhancer {
    constructor() {
        console.log('🚀 Advanced Face Enhancer Initialized');
    }

    async enhanceFace(imageBuffer, enhancementType = 'realistic_blend', parameters = {}) {
        try {
            console.log(`🔄 Enhancing face with: ${enhancementType}`, parameters);
            
            let enhancedBuffer;
            
            switch (enhancementType) {
                case 'realistic_blend':
                    enhancedBuffer = await this.applyRealisticBlending(imageBuffer, parameters);
                    break;
                case 'skin_smoothing':
                    enhancedBuffer = await this.applySkinSmoothing(imageBuffer, parameters);
                    break;
                case 'feature_enhancement':
                    enhancedBuffer = await this.applyFeatureEnhancement(imageBuffer, parameters);
                    break;
                case 'super_resolution':
                    enhancedBuffer = await this.applySuperResolution(imageBuffer, parameters);
                    break;
                case 'professional_portrait':
                    enhancedBuffer = await this.applyProfessionalPortrait(imageBuffer, parameters);
                    break;
                case 'gan_style':
                    enhancedBuffer = await this.applyGANStyle(imageBuffer, parameters);
                    break;
                default:
                    enhancedBuffer = await this.applyRealisticBlending(imageBuffer, parameters);
            }
            
            console.log('✅ Enhancement completed successfully');
            return enhancedBuffer;
            
        } catch (error) {
            console.error('❌ Enhancement error:', error);
            throw error;
        }
    }

    async applyRealisticBlending(imageBuffer, parameters = {}) {
        const intensity = parameters.intensity || 0.7;
        const saturation = parameters.saturation || 1.15;
        const warmth = parameters.warmth || 0;
        const coolness = parameters.coolness || 0;
        const glow = parameters.glow || 0;
        const matte = parameters.matte || 0;
        const dewy = parameters.dewy || 0;

        let sharpInstance = sharp(imageBuffer);

        // Base modulation with parameter adjustments
        sharpInstance = sharpInstance.modulate({
            brightness: 1.05 + (intensity * 0.1),
            saturation: saturation,
            lightness: 1.0 + (glow * 0.1) - (matte * 0.05)
        });

        // Color temperature adjustments
        if (warmth > 0) {
            sharpInstance = sharpInstance.recomb([
                [1.1 + (warmth * 0.2), -0.1, -0.05],
                [-0.05, 1.0, -0.05],
                [-0.1, -0.1, 0.9 - (warmth * 0.1)]
            ]);
        } else if (coolness > 0) {
            sharpInstance = sharpInstance.recomb([
                [1.0, -0.05 - (coolness * 0.1), 0.0],
                [-0.1 - (coolness * 0.1), 1.1 + (coolness * 0.1), -0.05],
                [0.0, -0.05, 1.0]
            ]);
        } else {
            sharpInstance = sharpInstance.recomb([
                [1.15, -0.08, 0.0],
                [0.0, 1.08, 0.0],
                [0.0, -0.08, 1.0]
            ]);
        }

        // Texture and finish adjustments
        if (matte > 0) {
            sharpInstance = sharpInstance.linear(1.1 + (matte * 0.1), -(0.08 * 128));
        } else if (dewy > 0) {
            sharpInstance = sharpInstance.linear(1.2 + (dewy * 0.2), -(0.15 * 128));
        } else {
            sharpInstance = sharpInstance.linear(1.15, -(0.12 * 128));
        }

        // Sharpening based on intensity
        sharpInstance = sharpInstance.sharpen({
            sigma: 1.0 + (intensity * 0.3),
            m1: 1.2 + (intensity * 0.6),
            m2: 0.8 + (intensity * 0.2),
            x1: 2.0 + (intensity * 1.0),
            y2: 12 + (intensity * 8),
            y3: 20 + (intensity * 10)
        });

        // Skin tone adjustments
        if (warmth > 0) {
            sharpInstance = sharpInstance.tint({ r: 255, g: 240 - (warmth * 20), b: 220 - (warmth * 30) });
        } else if (coolness > 0) {
            sharpInstance = sharpInstance.tint({ r: 250 - (coolness * 20), g: 245, b: 255 });
        } else {
            sharpInstance = sharpInstance.tint({ r: 255, g: 245, b: 235 });
        }

        return await sharpInstance.png().toBuffer();
    }

    async applySkinSmoothing(imageBuffer, parameters = {}) {
        const smoothness = parameters.smoothness || 0.5;
        const preserveDetail = parameters.preserveDetail || 0.5;
        const blemishRemoval = parameters.blemishRemoval || 0;
        const poreRefining = parameters.poreRefining || 0;
        const evenTone = parameters.evenTone || 0;
        const glow = parameters.glow || 0;

        let sharpInstance = sharp(imageBuffer);

        // Base smoothing with adjustable intensity
        const medianRadius = Math.floor(1 + (smoothness * 3));
        sharpInstance = sharpInstance.median(medianRadius);

        // Advanced convolution for skin refinement
        if (poreRefining > 0) {
            sharpInstance = sharpInstance.convolve({
                width: 5,
                height: 5,
                kernel: this.createSkinRefinementKernel(poreRefining)
            });
        } else {
            sharpInstance = sharpInstance.convolve({
                width: 5,
                height: 5,
                kernel: [
                    1, 1, 1, 1, 1,
                    1, 2, 2, 2, 1,
                    1, 2, 6 + (smoothness * 4), 2, 1,
                    1, 2, 2, 2, 1,
                    1, 1, 1, 1, 1
                ]
            });
        }

        // Modulation based on parameters
        sharpInstance = sharpInstance.modulate({
            brightness: 1.05 + (glow * 0.1) + (evenTone * 0.05),
            saturation: 0.9 + (evenTone * 0.1) - (smoothness * 0.1),
            lightness: 1.03 + (glow * 0.07)
        });

        // Additional processing for blemish removal
        if (blemishRemoval > 0) {
            sharpInstance = sharpInstance.median(Math.floor(1 + (blemishRemoval * 2)));
        }

        // Detail preservation sharpening
        if (preserveDetail > 0) {
            sharpInstance = sharpInstance.sharpen({
                sigma: 0.5 + (preserveDetail * 0.5),
                m1: 0.5 + (preserveDetail * 1.0),
                m2: 0.3 + (preserveDetail * 0.5)
            });
        }

        // Skin tone correction
        if (glow > 0) {
            sharpInstance = sharpInstance.tint({ r: 255, g: 248, b: 230 });
        } else {
            sharpInstance = sharpInstance.tint({ r: 255, g: 250, b: 240 });
        }

        return await sharpInstance.png().toBuffer();
    }

    async applyFeatureEnhancement(imageBuffer, parameters = {}) {
        const eyeEnhance = parameters.eyeEnhance || 0;
        const lipEnhance = parameters.lipEnhance || 0;
        const contour = parameters.contour || 0;
        const sharpness = parameters.sharpness || 0.5;
        const clarity = parameters.clarity || 0.5;
        const makeup = parameters.makeup || 0;

        let sharpInstance = sharp(imageBuffer);

        // Base sharpening with adjustable intensity
        sharpInstance = sharpInstance.sharpen({
            sigma: 1.2 + (sharpness * 1.2),
            m1: 1.5 + (sharpness * 1.4),
            m2: 0.6 + (sharpness * 0.4),
            x1: 2.5 + (sharpness * 2.0),
            y2: 15 + (sharpness * 15),
            y3: 25 + (sharpness * 25)
        });

        // Contrast and clarity adjustments
        sharpInstance = sharpInstance.linear(1.2 + (clarity * 0.4), -(0.15 * 128));

        // Feature-specific enhancements
        if (eyeEnhance > 0) {
            sharpInstance = sharpInstance.modulate({
                brightness: 1.08 + (eyeEnhance * 0.1)
            });
        }

        if (lipEnhance > 0) {
            sharpInstance = sharpInstance.modulate({
                saturation: 1.2 + (lipEnhance * 0.3)
            });
        }

        // Contouring effect
        if (contour > 0) {
            sharpInstance = sharpInstance.convolve({
                width: 3,
                height: 3,
                kernel: [0, -0.5 - (contour * 0.5), 0, -0.5 - (contour * 0.5), 3 + (contour * 2), -0.5 - (contour * 0.5), 0, -0.5 - (contour * 0.5), 0]
            });
        }

        // Makeup simulation
        if (makeup > 0) {
            sharpInstance = sharpInstance.recomb([
                [1.1 + (makeup * 0.2), -0.05, -0.05],
                [-0.05, 1.05 + (makeup * 0.1), -0.05],
                [-0.1, -0.1, 0.9 - (makeup * 0.1)]
            ]);
        }

        return await sharpInstance.png().toBuffer();
    }

    async applySuperResolution(imageBuffer, parameters = {}) {
        const scale = parameters.scale || 2;
        const detail = parameters.detail || 0.5;
        const texture = parameters.texture || 0.5;
        const denoise = parameters.denoise || 0;
        const sharpness = parameters.sharpness || 0.5;
        const clean = parameters.clean || 0;

        const metadata = await sharp(imageBuffer).metadata();
        
        let sharpInstance = sharp(imageBuffer);

        // Upscaling with quality preservation
        sharpInstance = sharpInstance.resize(
            Math.round(metadata.width * scale), 
            Math.round(metadata.height * scale), 
            {
                kernel: sharp.kernel.lanczos3,
                fastShrinkOnLoad: false
            }
        );

        // Detail enhancement
        sharpInstance = sharpInstance.sharpen({
            sigma: 1.5 + (detail * 1.0),
            m1: 1.5 + (detail * 1.5),
            m2: 0.7 + (detail * 0.5),
            x1: 2.0 + (detail * 2.0),
            y2: 20 + (detail * 20),
            y3: 40 + (detail * 30)
        });

        // Noise reduction
        if (denoise > 0) {
            sharpInstance = sharpInstance.median(Math.floor(denoise * 2));
        }

        // Additional sharpening for crispness
        if (sharpness > 0) {
            sharpInstance = sharpInstance.sharpen({
                sigma: 0.8 + (sharpness * 0.7),
                m1: 1.0 + (sharpness * 1.0),
                m2: 0.5 + (sharpness * 0.5)
            });
        }

        // Artifact cleaning
        if (clean > 0) {
            sharpInstance = sharpInstance.median(Math.floor(clean * 1.5));
        }

        return await sharpInstance.png().toBuffer();
    }

    async applyProfessionalPortrait(imageBuffer, parameters = {}) {
        const lighting = parameters.lighting || 0.5;
        const bokeh = parameters.bokeh || 0;
        const retouch = parameters.retouch || 0.5;
        const colorGrade = parameters.colorGrade || 0;
        const drama = parameters.drama || 0;
        const natural = parameters.natural || 0.5;

        const metadata = await sharp(imageBuffer).metadata();
        
        let sharpInstance = sharp(imageBuffer);

        // Base professional adjustments
        sharpInstance = sharpInstance.modulate({
            brightness: 1.08 + (lighting * 0.1),
            saturation: 1.1 + (colorGrade * 0.2),
            lightness: 1.05 + (retouch * 0.05)
        });

        // Color grading matrix
        if (drama > 0) {
            sharpInstance = sharpInstance.recomb([
                [1.3 + (drama * 0.2), -0.1 - (drama * 0.1), -0.1],
                [-0.1, 1.2 + (drama * 0.1), -0.1],
                [-0.15 - (drama * 0.1), -0.1, 0.9 - (drama * 0.1)]
            ]);
        } else if (natural > 0) {
            sharpInstance = sharpInstance.recomb([
                [1.15 + (natural * 0.1), -0.05, -0.03],
                [-0.03, 1.1 + (natural * 0.05), -0.03],
                [-0.05, -0.05, 0.95]
            ]);
        } else {
            sharpInstance = sharpInstance.recomb([
                [1.25, -0.1, -0.05],
                [-0.05, 1.15, -0.05],
                [-0.1, -0.1, 0.85]
            ]);
        }

        // Vignette effect for bokeh/portrait look
        if (bokeh > 0) {
            sharpInstance = sharpInstance.composite([{
                input: this.createVignetteMask(metadata.width, metadata.height, bokeh),
                blend: 'multiply'
            }]);
        }

        // Professional sharpening
        sharpInstance = sharpInstance.sharpen({
            sigma: 0.6 + (retouch * 0.4),
            m1: 1.0 + (retouch * 0.4),
            m2: 0.5 + (retouch * 0.2)
        });

        return await sharpInstance.png().toBuffer();
    }

    async applyGANStyle(imageBuffer, parameters = {}) {
        const style = parameters.style || 'artistic';
        const intensity = parameters.intensity || 0.7;

        let sharpInstance = sharp(imageBuffer);

        // Base GAN-style transformations
        sharpInstance = sharpInstance.modulate({
            brightness: 1.1 + (intensity * 0.1),
            saturation: 1.2 + (intensity * 0.2),
            hue: intensity * 10
        });

        // Style-specific matrix transformations
        switch (style) {
            case 'artistic':
                sharpInstance = sharpInstance.recomb([
                    [1.4 + (intensity * 0.2), -0.2, -0.15],
                    [-0.15, 1.3 + (intensity * 0.1), -0.15],
                    [-0.2, -0.2, 0.8 - (intensity * 0.1)]
                ]);
                break;
            case 'painting':
                sharpInstance = sharpInstance.recomb([
                    [1.5, -0.25, -0.2],
                    [-0.2, 1.4, -0.2],
                    [-0.25, -0.25, 0.7]
                ]).median(1 + Math.floor(intensity * 2));
                break;
            case 'anime':
                sharpInstance = sharpInstance.recomb([
                    [1.6, -0.3, -0.25],
                    [-0.25, 1.5, -0.25],
                    [-0.3, -0.3, 0.6]
                ]).linear(1.8, -(0.3 * 128));
                break;
            case 'oil_paint':
                sharpInstance = sharpInstance.recomb([
                    [1.3, -0.15, -0.1],
                    [-0.1, 1.25, -0.1],
                    [-0.15, -0.15, 0.85]
                ]).median(2);
                break;
            case 'sketch':
                sharpInstance = sharpInstance.recomb([
                    [0.5, 0.5, 0.5],
                    [0.5, 0.5, 0.5],
                    [0.5, 0.5, 0.5]
                ]).linear(2.0, -(0.5 * 128));
                break;
            case 'cyberpunk':
                sharpInstance = sharpInstance.recomb([
                    [0.8, -0.3, 0.5],
                    [0.2, 1.2, -0.4],
                    [-0.3, 0.1, 1.2]
                ]).modulate({ saturation: 1.8, hue: 30 });
                break;
            default:
                sharpInstance = sharpInstance.recomb([
                    [1.3, -0.15, -0.1],
                    [-0.1, 1.2, -0.1],
                    [-0.15, -0.15, 0.9]
                ]);
        }

        // Aggressive sharpening for GAN effect
        sharpInstance = sharpInstance.sharpen({
            sigma: 2.0 + (intensity * 1.0),
            m1: 2.0 + (intensity * 1.0),
            m2: 0.8 + (intensity * 0.4),
            x1: 3.0 + (intensity * 2.0),
            y2: 25 + (intensity * 20),
            y3: 50 + (intensity * 30)
        });

        return await sharpInstance.png().toBuffer();
    }

    createSkinRefinementKernel(intensity) {
        const base = 4;
        const center = base + Math.floor(intensity * 8);
        return [
            1, 1, 1, 1, 1,
            1, 2, 2, 2, 1,
            1, 2, center, 2, 1,
            1, 2, 2, 2, 1,
            1, 1, 1, 1, 1
        ];
    }

    createVignetteMask(width, height, intensity = 0.5) {
        const centerX = width / 2;
        const centerY = height / 2;
        const maxDistance = Math.sqrt(centerX * centerX + centerY * centerY);
        const vignetteStrength = 0.3 + (intensity * 0.4);
        
        const pixels = new Uint8Array(width * height * 4);
        
        for (let y = 0; y < height; y++) {
            for (let x = 0; x < width; x++) {
                const idx = (y * width + x) * 4;
                const distance = Math.sqrt(
                    Math.pow(x - centerX, 2) + Math.pow(y - centerY, 2)
                );
                const vignette = 1 - (distance / maxDistance) * vignetteStrength;
                const alpha = Math.floor(255 * (1 - (1 - vignette) * 0.7));
                
                pixels[idx] = 255;
                pixels[idx + 1] = 255;
                pixels[idx + 2] = 255;
                pixels[idx + 3] = alpha;
            }
        }
        
        return Buffer.from(pixels);
    }

    async batchEnhance(images, enhancementType = 'realistic_blend') {
        const results = [];
        
        for (const image of images) {
            try {
                const imageBuffer = fs.readFileSync(image.path);
                const enhanced = await this.enhanceFace(imageBuffer, enhancementType);
                results.push({
                    originalName: image.originalname,
                    enhancedBuffer: enhanced,
                    success: true
                });
            } catch (error) {
                results.push({
                    originalName: image.originalname,
                    error: error.message,
                    success: false
                });
            }
        }
        
        return results;
    }
}

export default AdvancedFaceEnhancer;