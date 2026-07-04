from flask import Flask, request, jsonify, render_template
from gfpgan import GFPGANer
import cv2
import base64
import numpy as np
from flask_cors import CORS
import torch
import torchvision.transforms as transforms
from PIL import Image, ImageFilter
import io
import os
import tensorflow as tf
from tensorflow import keras
import logging
from datetime import datetime

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = Flask(__name__)
CORS(app, resources={r"/*": {"origins": "*"}}, supports_credentials=True)

# Global variables for models
restorer = None
recognition_model = None
label_encoder = None

def load_models():
    """Load all ML models on startup"""
    global restorer, recognition_model, label_encoder
    
    try:
        # Load GFPGAN model for image enhancement
        logger.info("Loading GFPGAN model...")
        restorer = GFPGANer(
            model_path='gfpgan/weights/GFPGANv1.4.pth',
            upscale=2,
            arch='clean',
            channel_multiplier=2
        )
        logger.info("GFPGAN model loaded successfully")
        
        # Load Face Recognition model
        logger.info("Loading Face Recognition model...")
        recognition_model_path = 'models/trained_models/final_model.h5'
        label_encoder_path = 'models/trained_models/label_encoder.npy'
        
        if os.path.exists(recognition_model_path):
            recognition_model = keras.models.load_model(recognition_model_path)
            logger.info("Face Recognition model loaded successfully")
            
            # Load label encoder if exists
            if os.path.exists(label_encoder_path):
                label_encoder = np.load(label_encoder_path, allow_pickle=True).item()
                logger.info(f"Label encoder loaded with {len(label_encoder.classes_)} classes")
            else:
                logger.warning("Label encoder not found")
        else:
            logger.warning("Face Recognition model not found. Recognition features disabled.")
            
    except Exception as e:
        logger.error(f"Error loading models: {str(e)}")
        raise e

# Load models when app starts
load_models()

# Image enhancement functions (existing)
def apply_sketch_effect(img):
    """Convert image to pencil sketch effect using traditional CV"""
    try:
        # Convert to grayscale
        gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
        
        # Invert the grayscale image
        inverted = 255 - gray
        
        # Apply Gaussian blur
        blurred = cv2.GaussianBlur(inverted, (21, 21), 0)
        
        # Invert the blurred image
        inverted_blurred = 255 - blurred
        
        # Create pencil sketch effect
        sketch = cv2.divide(gray, inverted_blurred, scale=256.0)
        
        # Enhance contrast for better sketch effect
        sketch = cv2.convertScaleAbs(sketch, alpha=1.5, beta=0)
        
        return sketch
    except Exception as e:
        logger.error(f"Sketch effect error: {str(e)}")
        return img

def apply_ml_sketch_effect(img):
    """Apply machine learning based sketch effect"""
    try:
        # Convert BGR to RGB
        img_rgb = cv2.cvtColor(img, cv2.COLOR_BGR2RGB)
        
        # Convert to PIL Image
        pil_img = Image.fromarray(img_rgb)
        
        # Apply various filters to simulate sketch effect
        # 1. Convert to grayscale
        gray_img = pil_img.convert('L')
        
        # 2. Apply edge enhancement
        edge_enhance = pil_img.filter(ImageFilter.EDGE_ENHANCE_MORE)
        
        # 3. Find edges
        edges = pil_img.filter(ImageFilter.FIND_EDGES)
        
        # 4. Combine effects
        sketch_pil = Image.blend(gray_img, edges, 0.7)
        
        # Convert back to numpy
        sketch_np = np.array(sketch_pil)
        
        return sketch_np
        
    except Exception as e:
        logger.error(f"ML sketch failed: {str(e)}")
        return apply_sketch_effect(img)

def apply_true_black_white(img):
    """Convert image to true black and white (binary)"""
    try:
        # Convert to grayscale
        gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
        
        # Apply Otsu's thresholding for automatic optimal threshold
        _, black_white = cv2.threshold(gray, 0, 255, cv2.THRESH_BINARY + cv2.THRESH_OTSU)
        
        return black_white
    except Exception as e:
        logger.error(f"Black & white effect error: {str(e)}")
        return img

def apply_adaptive_black_white(img):
    """Apply adaptive thresholding for better black & white"""
    try:
        # Convert to grayscale
        gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
        
        # Apply adaptive threshold
        black_white = cv2.adaptiveThreshold(gray, 255, cv2.ADAPTIVE_THRESH_GAUSSIAN_C, 
                                           cv2.THRESH_BINARY, 11, 2)
        
        return black_white
    except Exception as e:
        logger.error(f"Adaptive B&W effect error: {str(e)}")
        return apply_true_black_white(img)

def apply_cartoon_effect(img):
    """Apply cartoon effect using bilateral filter"""
    try:
        # Convert to RGB
        img_rgb = cv2.cvtColor(img, cv2.COLOR_BGR2RGB)
        
        # Apply bilateral filter multiple times to get cartoon effect
        color = cv2.bilateralFilter(img_rgb, 9, 300, 300)
        
        # Convert to grayscale
        gray = cv2.cvtColor(color, cv2.COLOR_RGB2GRAY)
        
        # Apply median blur
        gray = cv2.medianBlur(gray, 7)
        
        # Detect edges
        edges = cv2.adaptiveThreshold(gray, 255, cv2.ADAPTIVE_THRESH_MEAN_C, 
                                     cv2.THRESH_BINARY, 9, 2)
        
        # Convert edges to color
        edges_color = cv2.cvtColor(edges, cv2.COLOR_GRAY2RGB)
        
        # Combine color image with edges
        cartoon = cv2.bitwise_and(color, edges_color)
        
        # Convert back to BGR
        cartoon_bgr = cv2.cvtColor(cartoon, cv2.COLOR_RGB2BGR)
        
        return cartoon_bgr
    except Exception as e:
        logger.error(f"Cartoon effect error: {str(e)}")
        return img

def enhance_realism(img):

    try:

        # Skin smoothing
        smooth = cv2.bilateralFilter(img, 9, 75, 75)

        # Convert to LAB color space
        lab = cv2.cvtColor(smooth, cv2.COLOR_BGR2LAB)
        l, a, b = cv2.split(lab)

        # Improve lighting using CLAHE
        clahe = cv2.createCLAHE(clipLimit=3.0, tileGridSize=(8,8))
        l = clahe.apply(l)

        lab = cv2.merge((l,a,b))
        color_corrected = cv2.cvtColor(lab, cv2.COLOR_LAB2BGR)

        # Edge smoothing
        blur = cv2.GaussianBlur(color_corrected,(3,3),0)

        # Sharpen
        kernel = np.array([
            [-1,-1,-1],
            [-1,9,-1],
            [-1,-1,-1]
        ])

        sharpened = cv2.filter2D(blur,-1,kernel)

        # Noise reduction
        final = cv2.fastNlMeansDenoisingColored(
            sharpened,
            None,
            10,
            10,
            7,
            21
        )

        return final

    except Exception as e:
        print("Realism error:", e)
        return img


def blend_face(base, part, x, y):

    h, w = part.shape[:2]

    center = (x + w // 2, y + h // 2)

    mask = 255 * np.ones(part.shape, part.dtype)

    output = cv2.seamlessClone(
        part,
        base,
        mask,
        center,
        cv2.NORMAL_CLONE
    )

    return output

def apply_style_transfer_sketch(img):
    """Apply style transfer for sketch-like effect"""
    try:
        # Convert to grayscale first
        gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
        
        # Apply detail enhancement
        detail_enhanced = cv2.detailEnhance(img, sigma_s=10, sigma_r=0.15)
        
        # Convert to sketch-like using stylization
        stylized = cv2.stylization(detail_enhanced, sigma_s=60, sigma_r=0.07)
        
        # Blend with original grayscale for better sketch effect
        stylized_gray = cv2.cvtColor(stylized, cv2.COLOR_BGR2GRAY)
        
        # Final blend
        final_sketch = cv2.addWeighted(gray, 0.7, stylized_gray, 0.3, 0)
        
        return final_sketch
        
    except Exception as e:
        logger.error(f"Style transfer failed: {str(e)}")
        return apply_sketch_effect(img)

# Face Recognition functions
def preprocess_face_for_recognition(face_image):
    """Preprocess face image for recognition model"""
    try:
        # Resize to model input size (assuming 224x224)
        face_resized = cv2.resize(face_image, (224, 224))
        
        # Convert BGR to RGB
        face_rgb = cv2.cvtColor(face_resized, cv2.COLOR_BGR2RGB)
        
        # Normalize pixel values
        face_normalized = face_rgb.astype(np.float32) / 255.0
        
        # Add batch dimension
        face_batch = np.expand_dims(face_normalized, axis=0)
        
        return face_batch
    except Exception as e:
        logger.error(f"Face preprocessing error: {str(e)}")
        return None

def detect_faces(image):
    """Detect faces in image using Haar Cascade"""
    try:
        # Convert to grayscale for face detection
        gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
        
        # Load Haar cascade for face detection
        face_cascade = cv2.CascadeClassifier(cv2.data.haarcascades + 'haarcascade_frontalface_default.xml')
        
        # Detect faces
        faces = face_cascade.detectMultiScale(
            gray,
            scaleFactor=1.1,
            minNeighbors=5,
            minSize=(30, 30),
            flags=cv2.CASCADE_SCALE_IMAGE
        )
        
        return faces
    except Exception as e:
        logger.error(f"Face detection error: {str(e)}")
        return []

def recognize_face(face_image):
    """Recognize face using trained model"""
    try:
        if recognition_model is None:
            return None, "Recognition model not loaded"
        
        # Preprocess face
        processed_face = preprocess_face_for_recognition(face_image)
        if processed_face is None:
            return None, "Face preprocessing failed"
        
        # Make prediction
        predictions = recognition_model.predict(processed_face, verbose=0)
        predicted_class_idx = np.argmax(predictions[0])
        confidence = np.max(predictions[0])
        
        # Get class name
        if label_encoder is not None:
            predicted_class = label_encoder.inverse_transform([predicted_class_idx])[0]
        else:
            predicted_class = f"Class_{predicted_class_idx}"
        
        return predicted_class, confidence
        
    except Exception as e:
        logger.error(f"Face recognition error: {str(e)}")
        return None, str(e)

# Routes
@app.route('/')
def index():
    """Home page"""
    return jsonify({
        "status": "success",
        "message": "Flask Image Enhancement & Recognition API",
        "endpoints": {
            "enhance": "/enhance (POST)",
            "recognize": "/recognize (POST)",
            "enhance_and_recognize": "/enhance-and-recognize (POST)",
            "health": "/health (GET)"
        }
    })

@app.route('/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    models_loaded = {
        "gfpgan": restorer is not None,
        "recognition": recognition_model is not None
    }
    
    return jsonify({
        "status": "success",
        "message": "Server is running",
        "timestamp": datetime.now().isoformat(),
        "models_loaded": models_loaded
    })

@app.route('/enhance', methods=['POST', 'OPTIONS'])
def enhance_image():
    """Image enhancement endpoint"""
    if request.method == "OPTIONS":
        return jsonify({"status": "ok"})

    try:
        if 'image' not in request.files:
            return jsonify({"status": "error", "message": "No image uploaded"}), 400

        file = request.files['image']
        img_bytes = file.read()

        nparr = np.frombuffer(img_bytes, np.uint8)
        img = cv2.imdecode(nparr, cv2.IMREAD_COLOR)

        if img is None:
            return jsonify({"status": "error", "message": "Invalid image format"}), 400

        # Get enhancement type from request
        enhancement_type = request.form.get('type', 'realistic')
        
        if enhancement_type == 'sketch':
            # Apply traditional sketch effect
            processed_img = apply_sketch_effect(img)
            _, buffer = cv2.imencode('.jpg', processed_img)
            
        elif enhancement_type == 'ml_sketch':
            # Apply ML-based sketch effect
            processed_img = apply_ml_sketch_effect(img)
            _, buffer = cv2.imencode('.jpg', processed_img)
            
        elif enhancement_type == 'style_sketch':
            # Apply style transfer sketch
            processed_img = apply_style_transfer_sketch(img)
            _, buffer = cv2.imencode('.jpg', processed_img)
            
        elif enhancement_type == 'black_white':
            # True black and white effect
            processed_img = apply_true_black_white(img)
            _, buffer = cv2.imencode('.jpg', processed_img)
            
        elif enhancement_type == 'adaptive_bw':
            # Adaptive black & white
            processed_img = apply_adaptive_black_white(img)
            _, buffer = cv2.imencode('.jpg', processed_img)
            
        elif enhancement_type == 'cartoon':
            # Cartoon effect
            processed_img = apply_cartoon_effect(img)
            _, buffer = cv2.imencode('.jpg', processed_img)
            
        elif enhancement_type == 'realistic':
            # First restore with GFPGAN, then enhance realism
            cropped_faces, restored_faces, restored_img = restorer.enhance(
                img,
                has_aligned=False,
                only_center_face=False,
                paste_back=True
                )
                
            if restored_img is not None:
                processed_img = enhance_realism(restored_img)
            else:
                processed_img = enhance_realism(img)
            _, buffer = cv2.imencode('.jpg', processed_img)
        else:
            # Default: GFPGAN restoration only
            cropped_faces, restored_faces, restored_img = restorer.enhance(
                img, has_aligned=False)
            if restored_img is not None:
                processed_img = restored_img
            else:
                processed_img = img
            _, buffer = cv2.imencode('.jpg', processed_img)

        img_base64 = base64.b64encode(buffer).decode('utf-8')

        return jsonify({
            "status": "success",
            "message": "Image processed successfully!",
            "image": img_base64,
            "type": enhancement_type
        })

    except Exception as e:
        logger.error(f"Enhancement error: {str(e)}")
        return jsonify({"status": "error", "message": str(e)}), 500

@app.route('/recognize', methods=['POST', 'OPTIONS'])
def recognize_faces():
    """Face recognition endpoint"""
    if request.method == "OPTIONS":
        return jsonify({"status": "ok"})

    try:
        if 'image' not in request.files:
            return jsonify({"status": "error", "message": "No image uploaded"}), 400

        file = request.files['image']
        img_bytes = file.read()

        nparr = np.frombuffer(img_bytes, np.uint8)
        img = cv2.imdecode(nparr, cv2.IMREAD_COLOR)

        if img is None:
            return jsonify({"status": "error", "message": "Invalid image format"}), 400

        # Detect faces
        faces = detect_faces(img)
        
        if len(faces) == 0:
            return jsonify({
                "status": "success",
                "message": "No faces detected",
                "faces_detected": 0,
                "recognitions": []
            })

        recognition_results = []
        
        # Process each detected face
        for i, (x, y, w, h) in enumerate(faces):
            # Extract face region
            face_img = img[y:y+h, x:x+w]
            
            # Recognize face
            identity, confidence = recognize_face(face_img)
            
            recognition_results.append({
                "face_id": i + 1,
                "bounding_box": {
                    "x": int(x),
                    "y": int(y),
                    "width": int(w),
                    "height": int(h)
                },
                "identity": identity,
                "confidence": float(confidence) if confidence else 0.0
            })

        return jsonify({
            "status": "success",
            "message": f"Recognized {len(recognition_results)} faces",
            "faces_detected": len(faces),
            "recognitions": recognition_results
        })

    except Exception as e:
        logger.error(f"Recognition error: {str(e)}")
        return jsonify({"status": "error", "message": str(e)}), 500

@app.route('/enhance-and-recognize', methods=['POST', 'OPTIONS'])
def enhance_and_recognize():
    """Combine enhancement and recognition in one endpoint"""
    if request.method == "OPTIONS":
        return jsonify({"status": "ok"})

    try:
        if 'image' not in request.files:
            return jsonify({"status": "error", "message": "No image uploaded"}), 400

        file = request.files['image']
        img_bytes = file.read()

        nparr = np.frombuffer(img_bytes, np.uint8)
        img = cv2.imdecode(nparr, cv2.IMREAD_COLOR)

        if img is None:
            return jsonify({"status": "error", "message": "Invalid image format"}), 400

        # Get enhancement type (optional)
        enhancement_type = request.form.get('enhancement_type', 'realistic')
        
        # Enhance image first
        enhanced_img = img
        if restorer is not None:
            cropped_faces, restored_faces, restored_img = restorer.enhance(
                img, has_aligned=False)
            if restored_img is not None:
                enhanced_img = restored_img

        # Detect and recognize faces
        faces = detect_faces(enhanced_img)
        recognition_results = []
        
        for i, (x, y, w, h) in enumerate(faces):
            face_img = enhanced_img[y:y+h, x:x+w]
            identity, confidence = recognize_face(face_img)
            
            recognition_results.append({
                "face_id": i + 1,
                "bounding_box": {
                    "x": int(x),
                    "y": int(y),
                    "width": int(w),
                    "height": int(h)
                },
                "identity": identity,
                "confidence": float(confidence) if confidence else 0.0
            })

        # Convert enhanced image to base64
        _, buffer = cv2.imencode('.jpg', enhanced_img)
        enhanced_img_base64 = base64.b64encode(buffer).decode('utf-8')

        return jsonify({
            "status": "success",
            "message": "Image enhanced and faces recognized",
            "enhancement_type": enhancement_type,
            "faces_detected": len(faces),
            "recognitions": recognition_results,
            "enhanced_image": enhanced_img_base64
        })

    except Exception as e:
        logger.error(f"Enhance and recognize error: {str(e)}")
        return jsonify({"status": "error", "message": str(e)}), 500

@app.route('/enhance_sketch', methods=['POST', 'OPTIONS'])
def enhance_sketch():
    """Dedicated endpoint for sketch enhancement"""
    if request.method == "OPTIONS":
        return jsonify({"status": "ok"})

    try:
        if 'image' not in request.files:
            return jsonify({"status": "error", "message": "No image uploaded"}), 400

        file = request.files['image']
        img_bytes = file.read()

        nparr = np.frombuffer(img_bytes, np.uint8)
        img = cv2.imdecode(nparr, cv2.IMREAD_COLOR)

        # Apply style transfer sketch (most advanced)
        sketch_img = apply_style_transfer_sketch(img)
        
        _, buffer = cv2.imencode('.jpg', sketch_img)

        img_base64 = base64.b64encode(buffer).decode('utf-8')

        return jsonify({
            "status": "success", 
            "message": "Sketch image created successfully!",
            "image": img_base64
        })

    except Exception as e:
        logger.error(f"Sketch enhancement error: {str(e)}")
        return jsonify({"status": "error", "message": str(e)})

@app.route('/enhance_black_white', methods=['POST', 'OPTIONS'])
def enhance_black_white():
    """Dedicated endpoint for pure black & white"""
    if request.method == "OPTIONS":
        return jsonify({"status": "ok"})

    try:
        if 'image' not in request.files:
            return jsonify({"status": "error", "message": "No image uploaded"}), 400

        file = request.files['image']
        img_bytes = file.read()

        nparr = np.frombuffer(img_bytes, np.uint8)
        img = cv2.imdecode(nparr, cv2.IMREAD_COLOR)

        
        bw_img = apply_adaptive_black_white(img)
        
        _, buffer = cv2.imencode('.jpg', bw_img)

        img_base64 = base64.b64encode(buffer).decode('utf-8')

        return jsonify({
            "status": "success", 
            "message": "Black & White image created successfully!",
            "image": img_base64
        })

    except Exception as e:
        logger.error(f"Black & white enhancement error: {str(e)}")
        return jsonify({"status": "error", "message": str(e)})

@app.route('/enhance_cartoon', methods=['POST', 'OPTIONS'])
def enhance_cartoon():
    """Dedicated endpoint for cartoon effect"""
    if request.method == "OPTIONS":
        return jsonify({"status": "ok"})

    try:
        if 'image' not in request.files:
            return jsonify({"status": "error", "message": "No image uploaded"}), 400

        file = request.files['image']
        img_bytes = file.read()

        nparr = np.frombuffer(img_bytes, np.uint8)
        img = cv2.imdecode(nparr, cv2.IMREAD_COLOR)

        
        cartoon_img = apply_cartoon_effect(img)
        
        _, buffer = cv2.imencode('.jpg', cartoon_img)

        img_base64 = base64.b64encode(buffer).decode('utf-8')

        return jsonify({
            "status": "success", 
            "message": "Cartoon effect applied successfully!",
            "image": img_base64
        })

    except Exception as e:
        logger.error(f"Cartoon enhancement error: {str(e)}")
        return jsonify({"status": "error", "message": str(e)})

@app.after_request
def after_request(response):
    response.headers.add('Access-Control-Allow-Origin', '*')
    response.headers.add('Access-Control-Allow-Headers', '*')
    response.headers.add('Access-Control-Allow-Methods', 'GET,POST,OPTIONS')
    return response

if __name__ == '__main__':
    print("🚀 Starting Flask Image Enhancement & Recognition API...")
    print("📡 Endpoints:")
    print("   - POST /enhance - Image enhancement")
    print("   - POST /recognize - Face recognition")
    print("   - POST /enhance-and-recognize - Combined")
    print("   - GET /health - Health check")
    
app.run(
    host='0.0.0.0',
    port=5000,
    debug=True,
    threaded=True
)