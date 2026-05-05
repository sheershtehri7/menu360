"use client";

import Script from "next/script";
import { useState, useEffect, useRef } from "react";
import { Loader2, ChevronLeft, ChevronRight, Hand, Cuboid } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const models = [
  {
    id: "indian_thali",
    src: "/models/indian_thali.glb",
    name: "Indian Thali",
    price: "₹340"
  },
  {
    id: "dish_2",
    src: "/models/dish_2.glb",
    name: "Signature Dish",
    price: "₹280"
  }
];

// Bypass strict TypeScript JSX checking for the custom web component
const ModelViewer = "model-viewer" as any;

export default function ARScene() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isClient, setIsClient] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsClient(true);
  }, []);

  // FIX: Capture wheel events on the wrapper and prevent them from
  // bubbling up to the page. { passive: false } is required so we
  // can call preventDefault() and block the outer page from scrolling
  // or zooming while the user is interacting with the model.
  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;

    const stopWheel = (e: WheelEvent) => {
      e.stopPropagation();
      e.preventDefault();
    };

    el.addEventListener("wheel", stopWheel, { passive: false });
    return () => el.removeEventListener("wheel", stopWheel);
  }, [isClient]); // re-attach after client mounts

  const nextModel = () => {
    setCurrentIndex((prev) => (prev + 1) % models.length);
  };

  const prevModel = () => {
    setCurrentIndex((prev) => (prev - 1 + models.length) % models.length);
  };

  const currentModel = models[currentIndex];

  if (!isClient) return <div className="scene-loading">Loading 360°...</div>;

  return (
    <div className="ar-model-container group">
      {/* Load the Google model-viewer web component */}
      <Script
        type="module"
        src="https://ajax.googleapis.com/ajax/libs/model-viewer/3.4.0/model-viewer.min.js"
      />

      {/*
        FIX: touch-action="none" on the wrapper div tells the browser to
        hand ALL touch gestures (including pinch-zoom) directly to the
        model-viewer instead of the page scroll/zoom handler.
        The wheel listener above covers trackpad / mouse-wheel zoom.
      */}
      <div
        className="model-viewer-wrapper"
        ref={wrapperRef}
        style={{ touchAction: "none", width: "100%", height: "100%" }}
      >
        <ModelViewer
          key={currentModel.id}
          src={currentModel.src}
          alt={`A 3D model of ${currentModel.name}`}
          auto-rotate
          rotation-per-second="30deg"
          camera-controls
          min-camera-orbit="auto auto 40%"
          max-camera-orbit="auto auto 300%"
          // FIX: "none" lets model-viewer own ALL touch gestures including
          // pinch-zoom. "pan-y" was telling the browser to reserve vertical
          // swipes for page scrolling, which broke zoom on mobile.
          touch-action="none"
          interaction-prompt="none"
          ar
          ar-modes="webxr scene-viewer quick-look"
          shadow-intensity="1.5"
          exposure="1.1"
          environment-image="neutral"
          style={{
            width: "100%",
            height: "100%",
            outline: "none",
            zIndex: 20,
            display: "block"
          }}
        >
          {/* Native loading poster */}
          <div slot="poster" className="ar-loading-overlay">
            <Loader2 className="spinner" size={36} />
            <span>Loading {currentModel.name}...</span>
          </div>

          <div slot="progress-bar" style={{ display: "none" }} />

          {/* AR Button (visible on AR-capable mobile devices) */}
          <button slot="ar-button" className="ar-native-btn">
            <Cuboid size={16} /> View in your space
          </button>
        </ModelViewer>
      </div>

      {/* Carousel UI Layer */}
      <div className="ar-ui-layer">

        {/* Interaction Hint (Top right) */}
        <div className="ar-interaction-hint">
          <Hand size={14} className="hint-icon" /> Drag to spin
        </div>

        {/* Carousel Controls (Bottom) */}
        <div className="ar-carousel-controls">
          <button onClick={prevModel} className="carousel-btn" aria-label="Previous dish">
            <ChevronLeft size={22} />
          </button>

          <div className="ar-dish-info">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentModel.id}
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -10, opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <h4 className="dish-name">{currentModel.name}</h4>
                <span className="dish-price">{currentModel.price}</span>
              </motion.div>
            </AnimatePresence>
          </div>

          <button onClick={nextModel} className="carousel-btn" aria-label="Next dish">
            <ChevronRight size={22} />
          </button>
        </div>

        {/* Carousel Indicators */}
        <div className="ar-carousel-dots">
          {models.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`dot ${idx === currentIndex ? "active" : ""}`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}