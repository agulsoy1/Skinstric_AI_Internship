"use client";
import analyzeImage from "@/app/services/analyzeImage";
import { useEffect, useRef, useState } from "react";
import { useSkinstric } from "../context/SkinstricContext";
import { useRouter } from "next/navigation";

export default function useCamera({setLoading}: {setLoading: (loading: boolean) => void}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [cameraOpen, setCameraOpen] = useState(false);
  const { setField } = useSkinstric();
  const router = useRouter();
  const [cameraClicked, setCameraClicked] = useState(false);
//   const [loading, setLoading] = useState(false);

  const openCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
      });

      streamRef.current = stream;

      setCameraOpen(true);
    } catch (error) {
      console.error("Camera access denied: ", error);
    }
  };

  const closeCamera = () => {
    streamRef.current?.getTracks().forEach((track) => {
      track.stop();
    });

    streamRef.current = null;
    setCameraOpen(false);
  };

  const capturePhoto = async () => {
    if (!videoRef.current) return;

    const canvas = document.createElement("canvas");

    canvas.width = videoRef.current.videoWidth;
    canvas.height = videoRef.current.videoHeight;

    const context = canvas.getContext("2d");

    if (!context) return;

    context.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);

    const base64Image = canvas.toDataURL("image/jpeg").split(",")[1];

    try {
      setLoading(true);
      await analyzeImage(base64Image, setField);
      closeCamera();
      router.push("../analysis/analysisResults");
    } catch (error) {
      console.error("Error analyzing image: ", error);
    } finally {
      setLoading(false);
      setCameraClicked(false);
    }
  };

  useEffect(() => {
    if (cameraOpen && videoRef.current && streamRef.current) {
      videoRef.current.srcObject = streamRef.current;
    }
  }, [cameraOpen]);

  useEffect(() => {
    return () => {
      streamRef.current?.getTracks().forEach((track) => {
        track.stop();
      });

      setCameraOpen(false);
    };
  }, []);

  return {
    videoRef,
    cameraOpen,
    cameraClicked,
    openCamera,
    closeCamera,
    capturePhoto,
    setCameraClicked,
  };
}
