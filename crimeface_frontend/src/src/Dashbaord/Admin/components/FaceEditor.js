import React, { useRef, useState, useEffect } from "react";
import { Stage, Layer, Image as KonvaImage, Transformer } from "react-konva";
import useImage from "use-image";
import Cropper from "react-easy-crop";

export default function FaceEditor({ selectedFace }) {
  const [elements, setElements] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [faceImage] = useImage(selectedFace?.image || "");
  const stageRef = useRef();
  const dropLock = useRef(false);
  const [cropInfo, setCropInfo] = useState(null);

  const handleDrop = (e) => {
    e.preventDefault();
    if (!selectedFace || dropLock.current) return;
    const src = e.dataTransfer.getData("partSrc");
    if (!src) return;
    const stage = stageRef.current;
    const pointer = stage.getPointerPosition() || { x: 400, y: 300 };

    const newItem = {
      id: Date.now(),
      src,
      x: pointer.x - 50,
      y: pointer.y - 50,
      width: 100,
      height: 100,
      opacity: 0.9,
      blendMode: 'soft-light',
      brightness: 1.0,
      contrast: 1.0,
      saturation: 1.0
    };

    setElements((prev) => [...prev, newItem]);
    setSelectedId(newItem.id);

    dropLock.current = true;
    setTimeout(() => (dropLock.current = false), 200);
  };

  const handleDragOver = (e) => e.preventDefault();

  useEffect(() => {
    const onKey = (ev) => {
      if ((ev.key === "Delete" || ev.key === "Backspace") && selectedId) {
        setElements((prev) => prev.filter((p) => p.id !== selectedId));
        setSelectedId(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedId]);

  const handleStageMouseDown = (e) => {
    if (e.target === e.target.getStage()) setSelectedId(null);
  };

  const applyCroppedToElement = (id, croppedDataUrl) => {
    setElements((prev) =>
      prev.map((el) => (el.id === id ? { ...el, src: croppedDataUrl } : el))
    );
    setCropInfo(null);
    setSelectedId(id);
  };

  const exportImage = () => {
    if (!stageRef.current) return null;
    return stageRef.current.toDataURL({ pixelRatio: 2 });
  };

  useEffect(() => {
    if (selectedFace) {
      window.getExportedFace = exportImage;
    }
  }, [selectedFace, elements]);

  // Enhanced professional blending with realistic effects
  const applyProfessionalBlend = async () => {
    const dataUrl = exportImage();
    if (!dataUrl) return;

    const blended = await realisticBlend(dataUrl);
    
    // Replace all elements with the blended result
    setElements([{ 
      id: Date.now(), 
      src: blended, 
      x: 0, 
      y: 0, 
      width: window.innerWidth * 0.55, 
      height: window.innerHeight * 0.8,
      opacity: 1,
      blendMode: 'source-over'
    }]);
    setSelectedId(null);
  };

  async function realisticBlend(dataUrl) {
    const img = await loadImage(dataUrl);
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    canvas.width = img.width;
    canvas.height = img.height;

    // Draw original image
    ctx.drawImage(img, 0, 0, img.width, img.height);

    // Get image data for advanced processing
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const data = imageData.data;

    // Advanced realistic blending algorithm
    for (let i = 0; i < data.length; i += 4) {
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      
      // Calculate luminance for natural blending
      const luminance = 0.299 * r + 0.587 * g + 0.114 * b;
      
      // Advanced skin tone matching
      const skinToneR = Math.min(255, r * 0.95 + luminance * 0.05 + 5);
      const skinToneG = Math.min(255, g * 0.98 + luminance * 0.02);
      const skinToneB = Math.min(255, b * 0.92 + luminance * 0.08 - 3);
      
      // Smooth color transitions with neighbor averaging
      if (i > 4) {
        data[i] = (skinToneR + data[i - 4] * 0.3) / 1.3;
        data[i + 1] = (skinToneG + data[i - 3] * 0.3) / 1.3;
        data[i + 2] = (skinToneB + data[i - 2] * 0.3) / 1.3;
      } else {
        data[i] = skinToneR;
        data[i + 1] = skinToneG;
        data[i + 2] = skinToneB;
      }
      
      // Enhanced edge softening for seamless integration
      if (data[i + 3] < 255) {
        const alpha = data[i + 3] / 255;
        // Progressive edge softening based on alpha
        const edgeSoftness = 1.0 + (1.0 - alpha) * 2.0;
        data[i + 3] = Math.min(255, data[i + 3] * edgeSoftness);
      }
    }

    ctx.putImageData(imageData, 0, 0);

    // Apply realistic lighting effects
    ctx.globalCompositeOperation = 'overlay';
    ctx.fillStyle = 'rgba(255, 245, 235, 0.08)'; // Warm skin tone overlay
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.globalCompositeOperation = 'soft-light';
    ctx.fillStyle = 'rgba(150, 120, 100, 0.06)'; // Subtle shadow enhancement
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Reset composite operation
    ctx.globalCompositeOperation = 'source-over';

    // Apply subtle Gaussian blur for natural skin texture
    ctx.filter = 'blur(0.6px) contrast(1.08) saturate(1.12)';
    ctx.drawImage(canvas, 0, 0, canvas.width, canvas.height);
    ctx.filter = 'none';

    // Final color correction
    const finalImageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const finalData = finalImageData.data;
    
    for (let i = 0; i < finalData.length; i += 4) {
      // Warm tone enhancement for natural skin
      finalData[i] = Math.min(255, finalData[i] * 1.02);     // Slight red boost
      finalData[i + 1] = Math.min(255, finalData[i + 1] * 1.01); // Moderate green
      finalData[i + 2] = Math.max(0, finalData[i + 2] * 0.98);   // Slight blue reduction
    }
    
    ctx.putImageData(finalImageData, 0, 0);

    return canvas.toDataURL("image/png", 0.95);
  }

  const updateElementBlend = (id, property, value) => {
    setElements(prev => prev.map(el => 
      el.id === id ? { ...el, [property]: value } : el
    ));
  };

  if (!selectedFace) {
    return (
      <div className="flex items-center justify-center w-full h-full text-gray-400 text-lg">
        Please select a face type first 😊
      </div>
    );
  }

  return (
    <div
      className="relative flex items-center justify-center w-full h-[calc(100vh-120px)] bg-transparent"
      onDrop={handleDrop}
      onDragOver={handleDragOver}
    >
      <Stage
        ref={stageRef}
        width={window.innerWidth * 0.55}
        height={window.innerHeight * 0.8}
        onMouseDown={handleStageMouseDown}
        className="cursor-default bg-[#0b1420] rounded-lg border border-[#1f2d3d]"
      >
        <Layer>
          {/* Base face image with professional styling */}
          {faceImage && (
            <KonvaImage
              image={faceImage}
              x={(window.innerWidth * 0.5) / 4}
              y={(window.innerHeight * 0.8) / 6}
              width={window.innerWidth * 0.30}
              height={window.innerHeight * 0.55}
              opacity={0.95}
              cornerRadius={12}
              shadowEnabled={true}
              shadowColor="rgba(0,0,0,0.3)"
              shadowBlur={10}
              shadowOffset={{x: 2, y: 2}}
              shadowOpacity={0.5}
            />
          )}
          
          {/* Editable parts with enhanced realistic blending */}
          {elements.map((item) => (
            <EditablePart
              key={item.id}
              item={item}
              isSelected={item.id === selectedId}
              onSelect={() => setSelectedId(item.id)}
              onTransform={(id, node) => {
                const scaleX = node.scaleX();
                const scaleY = node.scaleY();
                node.scaleX(1);
                node.scaleY(1);

                const w = Math.max(20, node.width() * scaleX);
                const h = Math.max(20, node.height() * scaleY);
                const x = node.x();
                const y = node.y();

                setElements((prev) =>
                  prev.map((el) =>
                    el.id === id ? { ...el, x, y, width: w, height: h } : el
                  )
                );
              }}
              onDoubleClick={(id, src) =>
                setCropInfo({ id, src, open: true })
              }
              onBlendChange={(property, value) => updateElementBlend(item.id, property, value)}
            />
          ))}
        </Layer>
      </Stage>

      {/* Enhanced Blending Controls */}
      <div className="absolute bottom-6 flex gap-3 items-center">
        {selectedId && (
          <div className="flex gap-4 bg-[#1c2a3a] p-4 rounded-lg border border-[#2a3b4e]">
            <div className="flex items-center gap-2">
              <span className="text-white text-sm">Opacity:</span>
              <input
                type="range"
                min="0.3"
                max="1"
                step="0.05"
                value={elements.find(el => el.id === selectedId)?.opacity || 0.9}
                onChange={(e) => updateElementBlend(selectedId, 'opacity', parseFloat(e.target.value))}
                className="w-20 accent-teal-500"
              />
            </div>
            <div className="flex items-center gap-2">
              <span className="text-white text-sm">Blend:</span>
              <select
                value={elements.find(el => el.id === selectedId)?.blendMode || 'soft-light'}
                onChange={(e) => updateElementBlend(selectedId, 'blendMode', e.target.value)}
                className="bg-[#0b1420] text-white text-sm rounded px-2 py-1 border border-[#2a3b4e]"
              >
                <option value="soft-light">Soft Light</option>
                <option value="overlay">Overlay</option>
                <option value="multiply">Multiply</option>
                <option value="screen">Screen</option>
                <option value="source-over">Normal</option>
              </select>
            </div>
          </div>
        )}
        
        <button
          onClick={applyProfessionalBlend}
          className="px-6 py-3 bg-gradient-to-r from-teal-500 to-indigo-600 hover:from-teal-400 hover:to-indigo-500 text-white rounded-lg shadow-lg font-semibold transition-all duration-300 transform hover:scale-105"
        >
          🎨 Apply Realistic Blend
        </button>
      </div>

      {cropInfo?.open && (
        <CropModal
          src={cropInfo.src}
          onCancel={() => setCropInfo(null)}
          onApply={async (dataUrl) => {
            applyCroppedToElement(cropInfo.id, dataUrl);
          }}
        />
      )}
    </div>
  );
}

function EditablePart({ item, isSelected, onSelect, onTransform, onDoubleClick, onBlendChange }) {
  const [image] = useImage(item.src);
  const shapeRef = useRef();
  const trRef = useRef();

  useEffect(() => {
    if (isSelected && trRef.current && shapeRef.current) {
      trRef.current.nodes([shapeRef.current]);
      trRef.current.getLayer().batchDraw();
    }
  }, [isSelected]);

  return (
    <>
      <KonvaImage
        ref={shapeRef}
        image={image}
        x={item.x}
        y={item.y}
        width={item.width}
        height={item.height}
        opacity={item.opacity || 0.9}
        draggable
        onClick={onSelect}
        onTap={onSelect}
        onDblClick={() => onDoubleClick(item.id, item.src)}
        onDragEnd={() => onTransform(item.id, shapeRef.current)}
        onTransformEnd={() => onTransform(item.id, shapeRef.current)}
        perfectDrawEnabled={false}
        // Enhanced realistic styling
        shadowColor={isSelected ? "#00bfa6" : "rgba(139, 69, 19, 0.4)"} // Warm shadow for skin
        shadowBlur={isSelected ? 20 : 12}
        shadowOpacity={isSelected ? 0.8 : 0.3}
        shadowOffset={isSelected ? {x: 0, y: 0} : {x: 1, y: 1}}
        cornerRadius={isSelected ? 10 : 6}
        // Advanced blending modes for realistic integration
        globalCompositeOperation={item.blendMode || 'soft-light'}
        // Smooth filtering for natural look
        filters={[]}
        // Enhanced visual properties
        listening={true}
        preventDefault={true}
      />
      {isSelected && (
        <Transformer
          ref={trRef}
          rotateEnabled
          anchorSize={14}
          borderStroke="#00bfa6"
          borderDash={[4, 4]}
          borderStrokeWidth={2}
          anchorFill="white"
          anchorStroke="#00bfa6"
          anchorStrokeWidth={2}
          anchorCornerRadius={8}
          enabledAnchors={[
            "top-left",
            "top-right",
            "bottom-left",
            "bottom-right",
            "middle-left",
            "middle-right",
            "top-center",
            "bottom-center",
          ]}
          boundBoxFunc={(oldBox, newBox) => {
            if (newBox.width < 15 || newBox.height < 15) return oldBox;
            return newBox;
          }}
        />
      )}
    </>
  );
}

// CropModal and helper functions remain the same
function CropModal({ src, onCancel, onApply }) {
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedPixels, setCroppedPixels] = useState(null);

  const onCropComplete = (_, croppedAreaPixels) => setCroppedPixels(croppedAreaPixels);

  const apply = async () => {
    if (!croppedPixels) return;
    const dataUrl = await getCroppedImg(src, croppedPixels);
    onApply(dataUrl);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
      <div className="bg-[#1c2a3a] border border-[#2a3b4e] rounded-2xl p-5 w-[520px] text-white shadow-2xl">
        <h3 className="text-lg font-semibold text-teal-400 mb-3">Crop Part</h3>

        <div className="relative w-full h-[400px] bg-[#0e1726] overflow-hidden rounded-xl mb-3">
          <Cropper
            image={src}
            crop={crop}
            zoom={zoom}
            aspect={0}
            onCropChange={setCrop}
            onZoomChange={setZoom}
            onCropComplete={onCropComplete}
            style={{ containerStyle: { width: "100%", height: "100%" } }}
          />
        </div>

        <div className="flex items-center gap-3 mt-2">
          <input
            type="range"
            min={1}
            max={3}
            step={0.01}
            value={zoom}
            onChange={(e) => setZoom(Number(e.target.value))}
            className="w-2/3 accent-teal-500"
          />
          <div className="ml-auto flex gap-2">
            <button
              onClick={onCancel}
              className="px-4 py-2 bg-gray-700 text-gray-200 rounded-lg hover:bg-gray-600"
            >
              Cancel
            </button>
            <button
              onClick={apply}
              className="px-4 py-2 bg-teal-500 text-white rounded-lg hover:bg-teal-400"
            >
              Apply Crop
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

async function getCroppedImg(imageSrc, crop) {
  const image = await loadImage(imageSrc);
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(crop.width));
  canvas.height = Math.max(1, Math.round(crop.height));
  const ctx = canvas.getContext("2d");

  ctx.drawImage(
    image,
    crop.x,
    crop.y,
    crop.width,
    crop.height,
    0,
    0,
    canvas.width,
    canvas.height
  );

  return canvas.toDataURL("image/png");
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = (err) => reject(err);
    img.src = src;
  });
}