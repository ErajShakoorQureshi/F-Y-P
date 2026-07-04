from flask import Flask, request, jsonify
from gfpgan import GFPGANer
import cv2
import base64
import numpy as np
from flask_cors import CORS
import torch

app = Flask(__name__)
CORS(app, resources={r"/*": {"origins": "*"}}, supports_credentials=True)

# Load GFPGAN model
restorer = GFPGANer(
    model_path='gfpgan/weights/GFPGANv1.4.pth',
    upscale=1,
    arch='clean',
    channel_multiplier=2
)

def enhance_realism(img):
    """Apply enhancements for more realistic look after GFPGAN restoration"""
    # Color correction
    img = cv2.convertScaleAbs(img, alpha=1.1, beta=10)
    
    # Sharpening filter
    kernel = np.array([[-1,-1,-1], 
                       [-1, 9,-1],
                       [-1,-1,-1]])
    sharpened = cv2.filter2D(img, -1, kernel)
    
    # Noise reduction
    denoised = cv2.fastNlMeansDenoisingColored(sharpened, None, 10, 10, 7, 21)
    
    return denoised

@app.route('/enhance', methods=['POST', 'OPTIONS'])
def enhance_image():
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

        # Apply GFPGAN restoration followed by realism enhancement
        cropped_faces, restored_faces, restored_img = restorer.enhance(
            img, has_aligned=False)
        
        if restored_img is not None:
            processed_img = enhance_realism(restored_img)
        else:
            processed_img = enhance_realism(img)
            
        _, buffer = cv2.imencode('.jpg', processed_img)
        img_base64 = base64.b64encode(buffer).decode('utf-8')

        return jsonify({
            "status": "success",
            "message": "Image enhanced successfully!",
            "image": img_base64,
            "type": "realistic"
        })

    except Exception as e:
        return jsonify({"status": "error", "message": str(e)})

@app.after_request
def after_request(response):
    response.headers.add('Access-Control-Allow-Origin', '*')
    response.headers.add('Access-Control-Allow-Headers', '*')
    response.headers.add('Access-Control-Allow-Methods', 'GET,POST,OPTIONS')
    return response

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=8000, debug=True)