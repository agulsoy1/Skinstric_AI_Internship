"use client";
import Image from "next/image";
import BackButton from "./backButton";
import useCamera from "../hook/useCamera";
import RotatingBackground from "./rotatingBackground";
import { useState } from "react";

export default function CameraCapture({
  setLoading,
}: {
  setLoading: (loading: boolean) => void;
}) {
  const {
    videoRef,
    cameraOpen,
    cameraClicked,
    openCamera,
    closeCamera,
    capturePhoto,
    setCameraClicked,
  } = useCamera({ setLoading });
  const [showGreatShot, setShowGreatShot] = useState(false);
  return (
    <div className="relative flex items-center justify-center w-125 h-125">
      <RotatingBackground />

      {cameraOpen && (
        <div className="fixed inset-0 z-50 bg-black flex items-center justify-center">
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className="w-full h-full object-cover"
          />

          <div className="absolute bottom-10 text-white text-[14px] flex flex-col items-center gap-5">
            <span>TO GET BETTER RESULTS MAKE SURE TO HAVE</span>
            <div className="flex items-center gap-15 mt-1">
              <div className="flex gap-2">
                <Image
                  src="/assets/white_diamond.svg"
                  alt="Diamond Icon"
                  width={20}
                  height={20}
                  className="mb-1"
                />
                <span>NEUTRAL EXPRESSION</span>
              </div>
              <div className="flex gap-2">
                <Image
                  src="/assets/white_diamond.svg"
                  alt="Diamond Icon"
                  width={20}
                  height={20}
                  className="mb-1"
                />
                <span>FRONTAL POSE</span>
              </div>
              <div className="flex gap-2">
                <Image
                  src="/assets/white_diamond.svg"
                  alt="Diamond Icon"
                  width={20}
                  height={20}
                  className="mb-1"
                />
                <span>ADEQUATE LIGHTING</span>
              </div>
            </div>
          </div>

          {showGreatShot && (
            <span className="absolute top-50 text-white text-[14px]">
              GREAT SHOT!
            </span>
          )}

          <button
            className={`absolute bottom-1/2 right-10 bg-white rounded-full w-20 h-20 flex justify-center hover:bg-[#e1e1e2] transition-all duration-300 items-center cursor-pointer ${cameraClicked ? "animate-ping" : ""}`}
            onClick={() => {
              setShowGreatShot(true);
              setTimeout(() => {
                capturePhoto();
                setCameraClicked(true);
              }, 1500);
            }}
          >
            <Image
              src="/assets/camera_button_dark.svg"
              alt="Capture"
              width={50}
              height={50}
            />
          </button>
          <div className="absolute bottom-10 left-10 text-white">
            <BackButton
              backOption="analysis/analysisChoice"
              cameraOpen={cameraOpen}
              onClick={closeCamera}
            />
          </div>
        </div>
      )}

      <Image
        src="/assets/camera-access.svg"
        alt="Camera Access"
        width={200}
        height={200}
        className="absolute top-40 right-5"
      />
      {!cameraOpen && (
        <button className="absolute z-20 cursor-pointer" onClick={openCamera}>
          <Image
            src="/assets/camera-icon.svg"
            alt="Option 1"
            width={125}
            height={125}
          />
        </button>
      )}
    </div>
  );
}
