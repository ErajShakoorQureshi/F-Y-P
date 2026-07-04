import React, { useState, useEffect, useRef } from "react";
import { Header } from "../components/Header";
import { motion, AnimatePresence } from "framer-motion";

export default function Finalization() {
  const [imageData, setImageData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [processedImage, setProcessedImage] = useState(null);
  const [activeEnhancement, setActiveEnhancement] = useState("realistic");
  const [enhancementTypes, setEnhancementTypes] = useState([
    {
      id: 'realistic',
      value: 'realistic',
      name: 'Realistic Enhancement',
      description: 'GFPGAN face restoration with quality improvements',
      icon: '✨',
      color: 'from-teal-500 to-blue-500'
    }
  ]);
  const [serverStatus, setServerStatus] = useState("checking");
  const [recognitionActive, setRecognitionActive] = useState(false);
  const [recognitionStage, setRecognitionStage] = useState("");
  const canvasRef = useRef(null);
  const progressIntervalRef = useRef(null);

  // Direct API configuration
  const API_BASE_URL = 'http://localhost:8000';

  useEffect(() => {
    initializePage();
    return () => {
      if (progressIntervalRef.current) {
        clearInterval(progressIntervalRef.current);
      }
    };
  }, []);

  const initializePage = async () => {
    try {
      const savedImage = localStorage.getItem("processedImage");
      if (savedImage) {
        try {
          const parsedData = JSON.parse(savedImage);
          setImageData(parsedData);
          setProcessedImage(parsedData.dataUrl);
        } catch (error) {
          console.error("Error parsing image data:", error);
          setImageData({ dataUrl: savedImage });
          setProcessedImage(savedImage);
        }
      }

      await checkServerStatus();
      
    } catch (error) {
      console.error("Initialization error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const checkServerStatus = async () => {
    try {
      setServerStatus("checking");
      
      // Direct check of Flask server
      const response = await fetch(`${API_BASE_URL}/enhance`, {
        method: 'OPTIONS',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      
      if (response.ok) {
        setServerStatus("online");
        console.log("✅ Flask server is online");
      } else {
        setServerStatus("offline");
        console.log("❌ Flask server is offline");
      }
      
    } catch (error) {
      console.error("Server check failed:", error);
      setServerStatus("offline");
    }
  };

  const handleBack = () => {
    window.history.back();
  };

  const startRecognitionEffect = () => {
    setRecognitionActive(true);
    setProgress(0);
    
    const stages = [
      "Uploading Image...",
      "Analyzing Features...",
      "Processing Enhancements...",
      "Applying Neural Filters...",
      "Finalizing Results..."
    ];
    
    let stageIndex = 0;
    setRecognitionStage(stages[stageIndex]);
    
    progressIntervalRef.current = setInterval(() => {
      setProgress(prev => {
        // Simulate realistic progress
        let increment;
        if (prev < 20) increment = 3; // Faster at start
        else if (prev < 60) increment = 1.5; // Slower in middle
        else if (prev < 90) increment = 0.8; // Even slower near end
        else increment = 0.3; // Very slow at the end
        
        const newProgress = Math.min(99, prev + increment); // Stop at 99%
        
        // Update stage based on progress
        if (newProgress >= 20 && stageIndex < 1) {
          stageIndex = 1;
          setRecognitionStage(stages[stageIndex]);
        } else if (newProgress >= 40 && stageIndex < 2) {
          stageIndex = 2;
          setRecognitionStage(stages[stageIndex]);
        } else if (newProgress >= 60 && stageIndex < 3) {
          stageIndex = 3;
          setRecognitionStage(stages[stageIndex]);
        } else if (newProgress >= 80 && stageIndex < 4) {
          stageIndex = 4;
          setRecognitionStage(stages[stageIndex]);
        }
        
        return newProgress;
      });
    }, 200);
  };

  const stopRecognitionEffect = () => {
    if (progressIntervalRef.current) {
      clearInterval(progressIntervalRef.current);
      progressIntervalRef.current = null;
    }
    setRecognitionActive(false);
    setRecognitionStage("");
  };

  // Direct API call to Flask server
  const applyAIEnhancement = async () => {
    if (!imageData?.dataUrl) {
      alert("Please wait for image to load");
      return;
    }

    if (serverStatus === "offline") {
      alert("Enhancement server is offline. Please try again later.");
      return;
    }

    setIsProcessing(true);
    setActiveEnhancement("realistic");
    startRecognitionEffect();

    try {
      // Convert data URL to file
      const imageFile = await dataURLtoFile(imageData.dataUrl, "face-image.png");
      
      // Create FormData for the request
      const formData = new FormData();
      formData.append('image', imageFile);
      
      console.log("📤 Sending image to Flask API...");
      
      // Direct API call to Flask
      const response = await fetch(`${API_BASE_URL}/enhance`, {
        method: 'POST',
        body: formData,
        // Don't set Content-Type header for FormData
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error("❌ API Error Response:", errorText);
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      console.log("✅ API Success Response:", { 
        status: result.status, 
        message: result.message,
        hasImage: !!result.image 
      });
      
      if (result && result.status === "success" && result.image) {
        // Create data URL from base64 image
        const enhancedDataUrl = `data:image/jpeg;base64,${result.image}`;
        setProcessedImage(enhancedDataUrl);

        // Save to localStorage
        const enhancedImageData = {
          dataUrl: enhancedDataUrl,
          timestamp: Date.now(),
          enhancementType: "realistic",
          isAIEnhanced: true
        };
        localStorage.setItem("processedImage", JSON.stringify(enhancedImageData));

        // Complete the progress simulation
        setProgress(100);
        setTimeout(() => {
          stopRecognitionEffect();
          setRecognitionStage("Complete!");
        }, 500);

        showNotification(`✅ Realistic Enhancement applied successfully!`, "success");
        
      } else {
        throw new Error(result?.message || "Enhancement failed");
      }

    } catch (error) {
      console.error("❌ Direct API Enhancement error:", error);
      stopRecognitionEffect();
      showNotification(`❌ Enhancement failed: ${error.message || 'Unknown error'}`, "error");
      
      // Fallback to local filters if server fails
      applyLocalEnhancement();
      
    } finally {
      setIsProcessing(false);
    }
  };

  const applyLocalEnhancement = async () => {
    try {
      setRecognitionStage("Applying Local Enhancement...");
      
      // Simulate progress for local enhancement
      let localProgress = 0;
      const progressInterval = setInterval(() => {
        localProgress += 10;
        setProgress(localProgress);
        
        if (localProgress >= 100) {
          clearInterval(progressInterval);
          
          // Apply actual local enhancement
          const canvas = canvasRef.current || document.createElement('canvas');
          const ctx = canvas.getContext('2d');
          const img = new Image();

          img.onload = () => {
            canvas.width = img.width;
            canvas.height = img.height;
            ctx.drawImage(img, 0, 0);

            // Apply basic local enhancement
            const imageDataObj = ctx.getImageData(0, 0, canvas.width, canvas.height);
            const data = imageDataObj.data;

            // Apply basic color enhancement
            for (let i = 0; i < data.length; i += 4) {
              // Enhance reds slightly
              data[i] = Math.min(255, data[i] * 1.1);
              // Keep greens
              data[i + 1] = data[i + 1];
              // Reduce blues slightly for warmer tone
              data[i + 2] = Math.max(0, data[i + 2] * 0.95);
              // Slight contrast boost
              data[i] = data[i] < 128 ? data[i] * 0.9 : data[i] * 1.1;
              data[i + 1] = data[i + 1] < 128 ? data[i + 1] * 0.9 : data[i + 1] * 1.1;
              data[i + 2] = data[i + 2] < 128 ? data[i + 2] * 0.9 : data[i + 2] * 1.1;
            }

            ctx.putImageData(imageDataObj, 0, 0);
            const enhancedDataUrl = canvas.toDataURL('image/png', 0.95);
            setProcessedImage(enhancedDataUrl);

            showNotification("⚠️ Using local enhancement (server unavailable)", "info");
            stopRecognitionEffect();
          };
          
          img.src = imageData.dataUrl;
        }
      }, 150);
      
    } catch (error) {
      console.error("Local enhancement error:", error);
      showNotification("❌ Enhancement failed completely", "error");
      stopRecognitionEffect();
    }
  };

  const dataURLtoFile = (dataurl, filename) => {
    return new Promise((resolve) => {
      const arr = dataurl.split(',');
      const mime = arr[0].match(/:(.*?);/)[1];
      const bstr = atob(arr[1]);
      let n = bstr.length;
      const u8arr = new Uint8Array(n);
      
      while (n--) {
        u8arr[n] = bstr.charCodeAt(n);
      }
      
      resolve(new File([u8arr], filename, { type: mime }));
    });
  };

  const showNotification = (message, type = "info") => {
    console.log(`${type}: ${message}`);
    
    // Create a temporary notification
    const notification = document.createElement('div');
    notification.className = `fixed top-4 right-4 px-4 py-3 rounded-lg shadow-lg z-50 transition-all duration-300 transform ${
      type === 'success' 
        ? 'bg-green-500 text-white' 
        : type === 'error' 
        ? 'bg-red-500 text-white' 
        : 'bg-blue-500 text-white'
    }`;
    notification.textContent = message;
    notification.style.opacity = '0';
    notification.style.transform = 'translateY(-20px)';
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
      notification.style.opacity = '1';
      notification.style.transform = 'translateY(0)';
    }, 10);
    
    // Animate out and remove
    setTimeout(() => {
      notification.style.opacity = '0';
      notification.style.transform = 'translateY(-20px)';
      setTimeout(() => {
        document.body.removeChild(notification);
      }, 300);
    }, 3000);
  };

  const handleDownload = async () => {
    if (!processedImage) return;

    try {
      const timestamp = Date.now();
      const filename = `ai-enhanced-portrait-${timestamp}.png`;
      
      // Create a temporary link element
      const link = document.createElement('a');
      link.href = processedImage;
      link.download = filename;
      link.style.display = 'none';
      
      // Add to page, click, and remove
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      showNotification("✅ Image downloaded successfully!", "success");
    } catch (error) {
      console.error("Download error:", error);
      showNotification("❌ Download failed. Please try again.", "error");
    }
  };

  const resetToOriginal = () => {
    if (imageData?.dataUrl) {
      setProcessedImage(imageData.dataUrl);
    }
    setActiveEnhancement("realistic");
    stopRecognitionEffect();
    showNotification("🔄 Reset to original image", "info");
  };

  const retryServerConnection = async () => {
    setIsProcessing(true);
    await checkServerStatus();
    setIsProcessing(false);
  };

  const testApiConnection = async () => {
    try {
      showNotification("🔍 Testing API connection...", "info");
      const response = await fetch(`${API_BASE_URL}/enhance`, {
        method: 'OPTIONS',
      });
      
      if (response.ok) {
        showNotification("✅ API connection successful!", "success");
      } else {
        showNotification("❌ API connection failed", "error");
      }
    } catch (error) {
      showNotification(`❌ Connection error: ${error.message}`, "error");
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen bg-[#0b1420] text-white">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-400 mx-auto mb-4"></div>
          <p>Loading your image...</p>
        </div>
      </div>
    );
  }

  if (!imageData?.dataUrl) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-[#0b1420] text-white p-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <h1 className="text-2xl font-semibold text-red-400 mb-4">
            No Image Found
          </h1>
          <p className="text-gray-400 mb-6">
            Please go back and create an image first.
          </p>
          <button
            onClick={handleBack}
            className="px-6 py-3 bg-teal-500 text-white rounded-lg hover:bg-teal-400 transition-colors"
          >
            Go Back
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0b1420] text-white p-6">
      <Header />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="max-w-7xl mx-auto pt-10"
      >
        {/* Server Status Indicator */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className={`mb-6 p-4 rounded-lg border ${
            serverStatus === "online" 
              ? "bg-green-500/10 border-green-500/30 text-green-400"
              : serverStatus === "offline"
              ? "bg-red-500/10 border-red-500/30 text-red-400"
              : "bg-yellow-500/10 border-yellow-500/30 text-yellow-400"
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`w-3 h-3 rounded-full ${
                serverStatus === "online" ? "bg-green-500 animate-pulse" :
                serverStatus === "offline" ? "bg-red-500" : "bg-yellow-500 animate-pulse"
              }`} />
              <span className="font-semibold">
                {serverStatus === "online" ? "Flask API Server Online" :
                 serverStatus === "offline" ? "Flask API Server Offline" : "Checking Server..."}
              </span>
              <span className="text-sm text-gray-400">
                {API_BASE_URL}
              </span>
            </div>
            <div className="flex gap-2">
              <button
                onClick={testApiConnection}
                className="px-3 py-1 bg-blue-500/20 text-blue-400 rounded text-sm hover:bg-blue-500/30 transition-colors"
              >
                Test Connection
              </button>
              {serverStatus === "offline" && (
                <button
                  onClick={retryServerConnection}
                  disabled={isProcessing}
                  className="px-3 py-1 bg-yellow-500/20 text-yellow-400 rounded text-sm hover:bg-yellow-500/30 transition-colors disabled:opacity-50"
                >
                  Retry Connection
                </button>
              )}
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {/* Image Preview with Recognition Effect */}
          <div className="lg:col-span-2 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="bg-[#111a2b] rounded-2xl p-6 shadow-2xl relative"
            >
              <div className="relative">
                <img
                  src={processedImage || imageData.dataUrl}
                  alt="Enhanced face"
                  className="max-w-full max-h-[60vh] rounded-xl shadow-lg mx-auto"
                />
                
                {/* Recognition Overlay */}
                <AnimatePresence>
                  {recognitionActive && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 bg-black/70 rounded-xl flex flex-col items-center justify-center"
                    >
                      <div className="text-center mb-6">
                        <div className="w-16 h-16 border-4 border-teal-400 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                        <h3 className="text-xl font-semibold text-teal-400 mb-2">
                          AI Processing...
                        </h3>
                        <p className="text-gray-300">{recognitionStage}</p>
                      </div>
                      
                      {/* Recognition Progress Bar */}
                      <div className="w-3/4 max-w-md">
                        <div className="flex justify-between text-sm text-gray-400 mb-2">
                          <span>{recognitionStage}</span>
                          <span>{Math.round(progress)}%</span>
                        </div>
                        <div className="w-full bg-gray-700 rounded-full h-2.5 overflow-hidden">
                          <motion.div
                            className="h-2.5 rounded-full bg-gradient-to-r from-teal-400 via-blue-400 to-purple-500"
                            initial={{ width: 0 }}
                            animate={{ width: `${progress}%` }}
                            transition={{ duration: 0.3 }}
                          />
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="mt-4 text-center text-gray-400">
                <p>Image created on: {new Date(imageData.timestamp || Date.now()).toLocaleString()}</p>
                {activeEnhancement && (
                  <p className="text-teal-400 font-semibold">
                    Enhancement: {enhancementTypes.find(e => e.id === activeEnhancement)?.name || "Realistic"}
                    {serverStatus === "offline" && " (Local)"}
                  </p>
                )}
              </div>
            </motion.div>
          </div>

          {/* AI Enhancement Panel */}
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-[#131d2e] rounded-2xl p-6 shadow-lg"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold text-teal-400 flex items-center gap-2">
                  <span>✨</span> Realistic Enhancement
                </h3>
                <span className={`text-xs px-2 py-1 rounded-full ${
                  serverStatus === "online" 
                    ? "bg-green-500/20 text-green-400" 
                    : "bg-red-500/20 text-red-400"
                }`}>
                  {serverStatus === "online" ? "DIRECT API" : "OFFLINE"}
                </span>
              </div>

              {/* Enhancement Info */}
              <div className="mb-6 p-4 bg-teal-500/10 border border-teal-500/30 rounded-lg">
                <p className="text-sm text-teal-300 mb-2">
                  <strong>Direct GFPGAN Processing:</strong>
                </p>
                <ul className="text-sm text-gray-300 space-y-1">
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-teal-400 rounded-full mr-2"></span>
                    Face restoration via GFPGAN
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-teal-400 rounded-full mr-2"></span>
                    Color correction & sharpening
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-teal-400 rounded-full mr-2"></span>
                    Noise reduction
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-teal-400 rounded-full mr-2"></span>
                    Direct Flask API connection
                  </li>
                </ul>
                <p className="text-xs text-gray-400 mt-2">
                  Endpoint: <code className="bg-gray-800 px-1 rounded">POST {API_BASE_URL}/enhance</code>
                </p>
              </div>

              {/* Single Enhancement Button */}
              <button
                onClick={applyAIEnhancement}
                disabled={isProcessing || serverStatus === "offline"}
                className={`w-full py-4 rounded-xl font-semibold transition-all transform hover:scale-[1.02] ${
                  isProcessing || serverStatus === "offline"
                    ? 'opacity-50 cursor-not-allowed' 
                    : 'hover:shadow-lg active:scale-95'
                } bg-gradient-to-r from-teal-500 to-blue-500`}
              >
                {isProcessing ? (
                  <div className="flex items-center justify-center gap-3">
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Processing... {Math.round(progress)}%</span>
                  </div>
                ) : serverStatus === "offline" ? (
                  "Server Offline"
                ) : (
                  "✨ Apply Realistic Enhancement"
                )}
              </button>

              {/* Progress Indicator */}
              {isProcessing && (
                <div className="mt-4">
                  <div className="flex justify-between text-sm text-gray-400 mb-2">
                    <span>Enhancing image...</span>
                    <span>{Math.round(progress)}%</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <motion.div
                      className={`h-2 rounded-full ${
                        serverStatus === "online" 
                          ? "bg-gradient-to-r from-teal-400 to-blue-400" 
                          : "bg-gradient-to-r from-yellow-400 to-orange-400"
                      }`}
                      initial={{ width: 0 }}
                      animate={{ width: `${progress}%` }}
                      transition={{ duration: 0.3 }}
                    />
                  </div>
                  <p className="text-xs text-gray-500 mt-2 text-center">
                    {recognitionStage}
                  </p>
                </div>
              )}

              {/* API Status */}
              <div className="mt-4 p-3 rounded-lg bg-gray-800/50">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-400">API Status:</span>
                  <span className={`text-sm font-medium ${
                    serverStatus === "online" ? "text-green-400" : "text-red-400"
                  }`}>
                    {serverStatus === "online" ? "Connected" : "Disconnected"}
                  </span>
                </div>
                {serverStatus === "offline" && (
                  <p className="text-xs text-gray-500 mt-1">
                    Ensure Flask server is running on port 8000
                  </p>
                )}
              </div>
            </motion.div>

            {/* Actions Panel */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-[#131d2e] rounded-2xl p-6 shadow-lg space-y-4"
            >
              <h3 className="text-lg font-semibold text-gray-300 mb-4">Image Actions</h3>
              
              <button
                onClick={resetToOriginal}
                disabled={isProcessing || !processedImage || processedImage === imageData.dataUrl}
                className="w-full py-3 bg-gray-700 text-gray-200 rounded-xl hover:bg-gray-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                <span>↺</span>
                {processedImage === imageData.dataUrl ? "Already Original" : "Reset to Original"}
              </button>

              <button
                onClick={handleDownload}
                disabled={isProcessing || !processedImage}
                className="w-full py-3 bg-gradient-to-r from-green-500 to-emerald-400 text-white font-semibold rounded-xl hover:from-green-400 hover:to-emerald-300 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                <span>⬇</span>
                Download Enhanced Image
              </button>

              <button
                onClick={handleBack}
                className="w-full py-3 bg-gradient-to-r from-purple-500 to-pink-400 text-white font-semibold rounded-xl hover:from-purple-400 hover:to-pink-300 transition-all"
              >
                ← Back to Previous Step
              </button>

              <div className="pt-4 border-t border-gray-700">
                <p className="text-xs text-gray-400 text-center">
                  {serverStatus === "online" 
                    ? `Connected to: ${API_BASE_URL}` 
                    : "Working in offline mode"}
                </p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Debug Information (Optional - can be hidden) */}
        <details className="mt-8 bg-gray-900/30 rounded-lg p-4">
          <summary className="cursor-pointer text-gray-400 text-sm">Debug Information</summary>
          <div className="mt-2 text-xs text-gray-500 space-y-1">
            <div>Server Status: {serverStatus}</div>
            <div>Processing: {isProcessing ? "Yes" : "No"}</div>
            <div>Progress: {progress}%</div>
            <div>Has Image Data: {imageData ? "Yes" : "No"}</div>
            <div>Has Processed Image: {processedImage ? "Yes" : "No"}</div>
            <div>API URL: {API_BASE_URL}</div>
          </div>
        </details>

        <canvas ref={canvasRef} className="hidden" />
      </motion.div>
    </div>
  );
}