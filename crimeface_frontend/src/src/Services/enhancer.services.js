
import axios from "axios";

const BASE_URL = "http://localhost:5000/api/enhancer"; 

class ImageEnhancerService {
    constructor() {
        this.client = axios.create({
            baseURL: BASE_URL,
            timeout: 30000, 
            headers: {
                'Content-Type': 'multipart/form-data',
            }
        });
    }

   
    async getEnhancementTypes() {
        try {
            const response = await this.client.get('/enhancement-types');
            return response.data;
        } catch (error) {
            throw this.handleError(error, 'Failed to fetch enhancement types');
        }
    }

    async enhanceFace(imageFile, enhancementType = 'realistic_blend') {
        try {
            const formData = new FormData();
            formData.append('image', imageFile);
            formData.append('enhancementType', enhancementType);

            const response = await this.client.post('/enhance-face', formData, {
                responseType: 'blob', 
                headers: {
                    'Content-Type': 'multipart/form-data',
                }
            });

            return {
                success: true,
                imageBlob: response.data,
                enhancementType: response.headers['x-enhancement-type'],
                contentType: response.headers['content-type'],
                contentLength: response.headers['content-length']
            };
        } catch (error) {
            throw this.handleError(error, 'Image enhancement failed');
        }
    }

    
    async batchEnhance(imageFiles, enhancementType = 'realistic_blend') {
        try {
            const formData = new FormData();
            
            
            imageFiles.forEach((file, index) => {
                formData.append('images', file);
            });
            
            formData.append('enhancementType', enhancementType);

            const response = await this.client.post('/batch-enhance', formData);

            return response.data;
        } catch (error) {
            throw this.handleError(error, 'Batch enhancement failed');
        }
    }

  
    async blobToDataURL(blob) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result);
            reader.onerror = reject;
            reader.readAsDataURL(blob);
        });
    }

   
    downloadEnhancedImage(blob, filename = 'enhanced-image.png') {
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    }

   
    handleError(error, defaultMessage) {
        if (error.response) {
          
            const serverError = error.response.data;
            throw new Error(serverError.message || serverError.error || defaultMessage);
        } else if (error.request) {
            
            throw new Error('Server is not responding. Please check if the server is running.');
        } else {
            
            throw new Error(error.message || defaultMessage);
        }
    }
}


const imageEnhancerService = new ImageEnhancerService();
export default imageEnhancerService;