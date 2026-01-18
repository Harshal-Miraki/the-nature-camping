'use client';

import { useEffect, useRef, useState } from 'react';

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [frameIndex, setFrameIndex] = useState(0);

  const frameCount = 126;

  // Preload images
  useEffect(() => {
    const loadedImages: HTMLImageElement[] = [];
    let loadedCount = 0;

    for (let i = 1; i <= frameCount; i++) {
      const img = new Image();
      // Format: ezgif-frame-001.jpg, ezgif-frame-010.jpg, etc.
      const filename = `ezgif-frame-${i.toString().padStart(3, '0')}.jpg`;
      img.src = `/vid/${filename}`;
      img.onload = () => {
        loadedCount++;
        if (loadedCount === frameCount) {
          setImages(loadedImages);
        }
      };
      loadedImages.push(img);
    }
  }, []);

  // Update frame on scroll
  useEffect(() => {
    if (images.length === 0) return;

    const handleScroll = () => {
      if (!containerRef.current) return;

      const container = containerRef.current;
      const rect = container.getBoundingClientRect();
      const scrollProgress = -rect.top / (rect.height - window.innerHeight);

      // Clamp progress between 0 and 1
      const progress = Math.max(0, Math.min(1, scrollProgress));

      const index = Math.min(
        frameCount - 1,
        Math.ceil(progress * (frameCount - 1))
      );

      requestAnimationFrame(() => setFrameIndex(index));
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [images]);

  // Render to canvas
  useEffect(() => {
    if (!canvasRef.current || images.length === 0 || !images[frameIndex]) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = images[frameIndex];

    // Helper to simulate "background-size: cover"
    const drawImageProp = () => {
      const w = canvas.width;
      const h = canvas.height;

      // Calculate aspect ratios
      const imgRatio = img.width / img.height;
      const canvasRatio = w / h;

      let drawWidth, drawHeight, offsetX, offsetY;

      if (imgRatio > canvasRatio) {
        // Image is wider than canvas
        drawHeight = h;
        drawWidth = h * imgRatio;
        offsetX = -(drawWidth - w) / 2;
        offsetY = 0;
      } else {
        // Image is taller than canvas
        drawWidth = w;
        drawHeight = w / imgRatio;
        offsetX = 0;
        offsetY = -(drawHeight - h) / 2;
      }

      ctx.clearRect(0, 0, w, h);
      ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    };

    drawImageProp();

    // Also handle window resize to update canvas dimensions
    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      drawImageProp();
    };

    // Set initial size
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    drawImageProp();

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);

  }, [frameIndex, images]);

  return (
    <div ref={containerRef} className="relative h-[500vh] w-full bg-black">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full object-cover"
        />

        {/* Overlay Content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/30 text-white z-10">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-center tracking-tighter opacity-0 animate-fade-in-up" style={{ animationDelay: '0.5s', animationFillMode: 'forwards' }}>
            Reconnect with Nature
          </h1>
          <p className="mt-4 text-xl md:text-2xl font-sans font-light tracking-wide text-zinc-200 opacity-0 animate-fade-in-up" style={{ animationDelay: '1s', animationFillMode: 'forwards' }}>
            Premium Camping Experiences
          </p>
        </div>
      </div>
    </div>
  );
}
