"use client";
import { useEffect, useRef } from "react";

export default function EyeCamera() {
  const videoRef = useRef(null);

  useEffect(() => {
    async function setupCamera() {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { width: 640, height: 480 },
          audio: false,
        });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (err) {
        console.error("cam err:", err);
      }
    }
    setupCamera();
  }, []);

  return (
    <div className="flex justify-center mt-4">
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        className="rounded-2xl shadow-xl w-96 h-72 border-2 border-gray-600"
      />
    </div>
  );
}
