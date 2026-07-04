import axios from "axios";

const BASE_URL = "http://localhost:5000/api/gap-gan"; 

const api = axios.create({
  baseURL: BASE_URL,
});

export const enhanceImage = async (file, onProgress) => {
  try {
    const formData = new FormData();
    formData.append("image", file);

   
    if (onProgress) {
      onProgress(0);
    }

    const response = await api.post(`/enhance`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
      onUploadProgress: (progressEvent) => {
        if (onProgress) {
          const percentCompleted = Math.round(
            (progressEvent.loaded * 50) / (progressEvent.total || 1000000)
          );
          onProgress(percentCompleted);
        }
      },
      onDownloadProgress: (progressEvent) => {
        if (onProgress) {
          const percentCompleted = 50 + Math.round(
            (progressEvent.loaded * 50) / (progressEvent.total || 1000000)
          );
          onProgress(percentCompleted);
        }
      }
    });

    if (onProgress) {
      onProgress(100);
    }

    return response.data;
  } catch (error) {
    throw error?.response?.data || error;
  }
};

// Batch enhancement with progress tracking
export const enhanceBatch = async (files, onProgress) => {
  try {
    const formData = new FormData();

    files.forEach((file) => {
      formData.append("images", file);
    });

    if (onProgress) {
      onProgress(0);
    }

    const response = await api.post(`/enhance-batch`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
      onUploadProgress: (progressEvent) => {
        if (onProgress) {
          const percentCompleted = Math.round(
            (progressEvent.loaded * 60) / (progressEvent.total || 1000000)
          );
          onProgress(percentCompleted);
        }
      },
      onDownloadProgress: (progressEvent) => {
        if (onProgress) {
          const percentCompleted = 60 + Math.round(
            (progressEvent.loaded * 40) / (progressEvent.total || 1000000)
          );
          onProgress(Math.min(percentCompleted, 99));
        }
      }
    });

    if (onProgress) {
      onProgress(100);
    }

    return response.data;
  } catch (error) {
    throw error?.response?.data || error;
  }
};

// Enhancement types - simplified (only realistic)
export const getEnhancementTypes = async () => {
  try {
    const response = await api.get(`/enhancement-types`);
    return response.data;
  } catch (error) {
    // Fallback if endpoint not available
    return {
      status: 'success',
      data: [{
        value: 'realistic',
        label: 'Realistic Enhancement',
        description: 'GFPGAN face restoration with quality improvements'
      }]
    };
  }
};

// Helper function to convert blob to data URL
export const blobToDataURL = (blob) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
};

// Helper function to download image
export const downloadEnhancedImage = (dataUrl, filename = 'enhanced-image.jpg') => {
  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

// Helper to process enhanced image response
export const processEnhancedResponse = (response) => {
  try {
    if (response.data && response.data.image) {
      // If response contains base64 image
      return `data:image/jpeg;base64,${response.data.image}`;
    }
    
    // If response is already a data URL
    if (typeof response === 'string' && response.startsWith('data:')) {
      return response;
    }
    
    // If response contains base64 directly
    if (typeof response === 'string') {
      return `data:image/jpeg;base64,${response}`;
    }
    
    throw new Error('Invalid response format');
  } catch (error) {
    console.error('Error processing response:', error);
    throw error;
  }
};

// Example usage:
/*
// Single image enhancement
enhanceImage(file, (progress) => {
  console.log(`Progress: ${progress}%`);
})
.then(response => {
  const imageUrl = processEnhancedResponse(response);
  // Display image
})
.catch(error => {
  console.error('Enhancement failed:', error);
});

// Batch enhancement
enhanceBatch(files, (progress) => {
  console.log(`Batch progress: ${progress}%`);
})
.then(responses => {
  responses.forEach(response => {
    const imageUrl = processEnhancedResponse(response);
    // Process each image
  });
});

// Get available enhancement types
getEnhancementTypes()
.then(types => {
  console.log('Available types:', types);
});
*/