"use client";
import Nav from "@/app/components/nav";
import BackButton from "@/app/components/backButton";
import CameraCapture from "@/app/components/CameraCapture";
import GalleryUpload from "@/app/components/GalleryUpload";
import LoadingScreen from "@/app/components/LoadingScreen";
import { useState } from "react";

export default function AnalysisChoice() {
  const [loading, setLoading] = useState(false);
  const [hoveredOption, setHoveredOption] = useState<"camera" | "gallery" | null>(null);

  if (loading) {
    return <LoadingScreen />;
  }

  return (
    <div className="w-full h-screen flex flex-col">
      <Nav />
      <div className="flex-1 flex flex-col">
        <h1 className="px-10">TO START ANALYSIS</h1>
        <div className="flex-1 flex flex-col lg:flex-row justify-center lg:justify-evenly items-center">
          <CameraCapture setLoading={setLoading} hoveredOption={hoveredOption} setHoveredOption={setHoveredOption} />
          <GalleryUpload setLoading={setLoading} hoveredOption={hoveredOption} setHoveredOption={setHoveredOption} />
        </div>
        <div className="flex justify-between">
          <BackButton backOption="/" />
        </div>
      </div>
    </div>
  );
}