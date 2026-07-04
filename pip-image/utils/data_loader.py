import os
import cv2
import numpy as np
from sklearn.preprocessing import LabelEncoder

class DataLoader:
    def __init__(self, data_path):
        self.data_path = data_path
        self.label_encoder = LabelEncoder()
    
    def load_images_from_folder(self, folder):
        """Load images from a folder recursively"""
        images = []
        labels = []
        
        for root, dirs, files in os.walk(folder):
            for file in files:
                if file.lower().endswith(('.png', '.jpg', '.jpeg')):
                    
                    img_path = os.path.join(root, file)
                    
                   
                    img = cv2.imread(img_path)
                    if img is not None:
                        images.append(img)
                        
                        
                        label = os.path.basename(root)
                        labels.append(label)
        
        return images, labels
    
    def load_dataset(self, dataset_type):
        """Load specific dataset (train, validation, test)"""
        dataset_path = os.path.join(self.data_path, dataset_type)
        
        if not os.path.exists(dataset_path):
            raise FileNotFoundError(f"Dataset path not found: {dataset_path}")
        
        images, labels = self.load_images_from_folder(dataset_path)
        
        if len(images) == 0:
            raise ValueError(f"No images found in {dataset_path}")
        
        
        images = np.array(images)
        labels = np.array(labels)
        
        
        if labels.dtype == 'object':
            labels = self.label_encoder.fit_transform(labels)
        
        return images, labels
    
    def get_num_classes(self):
        """Get number of classes from label encoder"""
        return len(self.label_encoder.classes_)
    
    def get_class_names(self):
        """Get class names from label encoder"""
        return self.label_encoder.classes_