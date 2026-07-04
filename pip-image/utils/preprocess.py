import cv2
import numpy as np
import albumentations as A

class Preprocessor:
    def __init__(self, target_size=(224, 224), augment=False):
        self.target_size = target_size
        self.augment = augment
        
        
        if self.augment:
            self.augmentation_pipeline = A.Compose([
                A.HorizontalFlip(p=0.5),
                A.RandomBrightnessContrast(p=0.2),
                A.Rotate(limit=15, p=0.3),
                A.GaussianBlur(blur_limit=3, p=0.2),
                A.HueSaturationValue(p=0.3),
            ])
    
    def preprocess_image(self, image):
        """Preprocess a single image"""
        
        image = cv2.resize(image, self.target_size)
        
        
        image = cv2.cvtColor(image, cv2.COLOR_BGR2RGB)
        
        
        image = image.astype(np.float32) / 255.0
        
        return image
    
    def augment_image(self, image):
        """Apply data augmentation to image"""
        if self.augment:
            augmented = self.augmentation_pipeline(image=image)
            return augmented['image']
        return image
    
    def preprocess_batch(self, images, labels=None, augment=False):
        """Preprocess a batch of images"""
        processed_images = []
        
        for image in images:
            
            processed_image = self.preprocess_image(image)
            
           
            if augment and self.augment:
                processed_image = self.augment_image(processed_image)
            
            processed_images.append(processed_image)
        
        processed_images = np.array(processed_images)
        
        if labels is not None:
            return processed_images, np.array(labels)
        return processed_images