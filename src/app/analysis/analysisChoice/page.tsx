"use client";
import Nav from "@/app/components/nav";
import BackButton from "@/app/components/backButton";
import CameraCapture from "@/app/components/CameraCapture";
import GalleryUpload from "@/app/components/GalleryUpload";
import LoadingScreen from "@/app/components/LoadingScreen";
import { useState } from "react";

export default function AnalysisChoice() {
  const [loading, setLoading] = useState(false);

  if (loading) {
    return <LoadingScreen />;
  }

  return (
    <div className="w-full h-screen flex flex-col">
      <Nav />
      <div className="flex-1 px-10 flex flex-col">
        <h1>TO START ANALYSIS</h1>
        <div className="flex-1 flex justify-evenly items-center">
          <CameraCapture setLoading={setLoading} />
          <GalleryUpload setLoading={setLoading} />
        </div>
        <div className="flex justify-between mb-4">
          <BackButton backOption="/" />
        </div>
      </div>
    </div>
  );
}
