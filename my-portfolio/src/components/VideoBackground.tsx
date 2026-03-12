"use client";
import { useEffect, useRef } from "react";

export default function VideoBackground() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.load();
      video.play().catch(console.error);
    }
  }, []);

  return (
    <>
      {/* Fallback background coloré */}
      <div 
        className="fixed inset-0 bg-[#141414]" 
        style={{ zIndex: -30 }}
      ></div>
      
      {/* Vidéo en arrière-plan global */}
      <video
        ref={videoRef}
        className="fixed inset-0 w-full h-full object-cover opacity-30"
        style={{ zIndex: -20 }}
        autoPlay
        muted
        loop
        playsInline
        controls={false}
        preload="auto"
        onError={(e) => {
          console.error('Video error:', e);
        }}
        onLoadedData={() => console.log('Video loaded successfully')}
        onCanPlay={() => console.log('Video can play')}
        onLoadStart={() => console.log('Video loading started')}
      >
        <source src="/12421437_1920_1080_30fps.mp4" type="video/mp4" />
      </video>
      
      {/* Léger overlay pour s'assurer que le fond reste sombre */}
      <div className="fixed inset-0 bg-black/40" style={{ zIndex: -10 }}></div>
    </>
  );
}