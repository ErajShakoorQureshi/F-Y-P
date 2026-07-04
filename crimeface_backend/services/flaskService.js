import axios from 'axios';
import FormData from 'form-data';
import { FLASK_SERVER_URL, TIMEOUT, ENHANCEMENT_TYPES } from '../config/constants.js';

class FlaskService {
    constructor() {
        this.baseURL = FLASK_SERVER_URL;
        this.timeout = TIMEOUT;
    }

    async callFlaskAPI(imageBuffer) {
        try {
            const formData = new FormData();
            formData.append('image', imageBuffer, {
                filename: 'image.jpg',
                contentType: 'image/jpeg'
            });

            const url = `${this.baseURL}/enhance`;

            const response = await axios.post(url, formData, {
                headers: {
                    ...formData.getHeaders(),
                },
                timeout: this.timeout
            });

            return response.data;
        } catch (error) {
            console.error('Flask API Error:', error.response?.data || error.message);
            throw new Error(error.response?.data?.message || 'Failed to process image');
        }
    }
}

export default new FlaskService();