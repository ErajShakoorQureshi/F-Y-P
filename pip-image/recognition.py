import os
import cv2
import numpy as np
import tensorflow as tf
from tensorflow import keras
from tensorflow.keras import layers
import matplotlib.pyplot as plt
from sklearn.model_selection import train_test_split
from utils.data_loader import DataLoader
from utils.preprocess import Preprocessor
from models.recognition_model import FaceRecognitionModel
import yaml

class RecognitionTrainer:
    def __init__(self, config_path='training_config.yaml'):
        self.load_config(config_path)
        self.model = None
        self.history = None
        
    def load_config(self, config_path):
        """Load training configuration from YAML file"""
        with open(config_path, 'r') as file:
            self.config = yaml.safe_load(file)
        
        print("Training Configuration:")
        for key, value in self.config.items():
            print(f"  {key}: {value}")
    
    def prepare_data(self):
        """Prepare and preprocess training data"""
        print("Loading and preprocessing data...")
        
        
        self.data_loader = DataLoader(self.config['data_path'])
        self.preprocessor = Preprocessor(
            target_size=(self.config['image_size'], self.config['image_size']),
            augment=self.config['data_augmentation']
        )
        
        
        self.train_data, self.train_labels = self.data_loader.load_dataset('train')
        self.val_data, self.val_labels = self.data_loader.load_dataset('validation')
        self.test_data, self.test_labels = self.data_loader.load_dataset('test')
        
        print(f"Training samples: {len(self.train_data)}")
        print(f"Validation samples: {len(self.val_data)}")
        print(f"Test samples: {len(self.test_data)}")
        print(f"Number of classes: {len(np.unique(self.train_labels))}")
    
    def build_model(self):
        """Build the recognition model"""
        print("Building recognition model...")
        
        self.model = FaceRecognitionModel(
            num_classes=len(np.unique(self.train_labels)),
            input_shape=(self.config['image_size'], self.config['image_size'], 3),
            model_type=self.config['model_type']
        ).build_model()
        
        
        self.model.compile(
            optimizer=keras.optimizers.Adam(learning_rate=self.config['learning_rate']),
            loss='sparse_categorical_crossentropy',
            metrics=['accuracy']
        )
        
        print("Model architecture:")
        self.model.summary()
    
    def train_model(self):
        """Train the recognition model"""
        print("Starting model training...")
        
        
        callbacks = [
            keras.callbacks.ModelCheckpoint(
                filepath=os.path.join(self.config['model_save_path'], 'best_model.h5'),
                monitor='val_accuracy',
                save_best_only=True,
                mode='max',
                verbose=1
            ),
            keras.callbacks.ReduceLROnPlateau(
                monitor='val_loss',
                factor=0.2,
                patience=5,
                min_lr=1e-7,
                verbose=1
            ),
            keras.callbacks.EarlyStopping(
                monitor='val_loss',
                patience=10,
                restore_best_weights=True,
                verbose=1
            )
        ]
        
        
        self.history = self.model.fit(
            self.train_data, self.train_labels,
            batch_size=self.config['batch_size'],
            epochs=self.config['epochs'],
            validation_data=(self.val_data, self.val_labels),
            callbacks=callbacks,
            verbose=1
        )
    
    def evaluate_model(self):
        """Evaluate the trained model"""
        print("Evaluating model...")
        
        
        test_loss, test_accuracy = self.model.evaluate(
            self.test_data, self.test_labels, verbose=0
        )
        
        print(f"Test Accuracy: {test_accuracy:.4f}")
        print(f"Test Loss: {test_loss:.4f}")
        
        return test_accuracy, test_loss
    
    def plot_training_history(self):
        """Plot training history"""
        plt.figure(figsize=(12, 4))
        
        
        plt.subplot(1, 2, 1)
        plt.plot(self.history.history['accuracy'], label='Training Accuracy')
        plt.plot(self.history.history['val_accuracy'], label='Validation Accuracy')
        plt.title('Model Accuracy')
        plt.xlabel('Epoch')
        plt.ylabel('Accuracy')
        plt.legend()
        
        
        plt.subplot(1, 2, 2)
        plt.plot(self.history.history['loss'], label='Training Loss')
        plt.plot(self.history.history['val_loss'], label='Validation Loss')
        plt.title('Model Loss')
        plt.xlabel('Epoch')
        plt.ylabel('Loss')
        plt.legend()
        
        plt.tight_layout()
        plt.savefig(os.path.join(self.config['model_save_path'], 'training_history.png'))
        plt.show()
    
    def save_model(self):
        """Save the trained model"""
        model_path = os.path.join(self.config['model_save_path'], 'final_model.h5')
        self.model.save(model_path)
        print(f"Model saved to: {model_path}")
        
        
        model_json = self.model.to_json()
        with open(os.path.join(self.config['model_save_path'], 'model_architecture.json'), 'w') as json_file:
            json_file.write(model_json)
    
    def run_training(self):
        """Complete training pipeline"""
        try:
            self.prepare_data()
            self.build_model()
            self.train_model()
            self.evaluate_model()
            self.plot_training_history()
            self.save_model()
            print("Training completed successfully!")
            
        except Exception as e:
            print(f"Training failed: {str(e)}")
            raise e

if __name__ == "__main__":
    
    trainer = RecognitionTrainer()
    trainer.run_training()