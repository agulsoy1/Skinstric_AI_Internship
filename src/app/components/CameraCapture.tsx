"use client";
import Image from "next/image";
import BackButton from "./backButton";
import useCamera from "../hook/useCamera";
import RotatingBackground from "./rotatingBackground";
import { useState } from "react";

interface CameraCaptureProps {
  setLoading: (loading: boolean) => void;
  hoveredOption: "camera" | "gallery" | null;
  setHoveredOption: (value: "camera" | "gallery" | null) => void;
}

export default function CameraCapture({
  setLoading,
  hoveredOption,
  setHoveredOption,
}: CameraCaptureProps) {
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
  const [allowCamera, setAllowCamera] = useState(false);

  return (
    <div className="relative flex items-center justify-center w-100 h-100 lg:w-125 lg:h-125">
      {cameraOpen ? (
        <div className="fixed inset-0 z-50 bg-black flex items-center justify-center">
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className="w-full h-full object-cover"
          />

          <div className="absolute bottom-10 text-white text-[12px] lg:text-[14px] flex flex-col items-center gap-5">
            <span>TO GET BETTER RESULTS MAKE SURE TO HAVE</span>
            <div className="flex items-center gap-10 lg:gap-15 mt-1">
              <div className="flex gap-2">
                <Image
                  src="/assets/white_diamond.svg"
                  alt="Diamond Icon"
                  width={20}
                  height={20}
                  className="mb-1"
                />
                <span>
                  NEUTRAL <br /> EXPRESSION
                </span>
              </div>
              <div className="flex gap-2">
                <Image
                  src="/assets/white_diamond.svg"
                  alt="Diamond Icon"
                  width={20}
                  height={20}
                  className="mb-1"
                />
                <span>
                  FRONTAL <br /> POSE
                </span>
              </div>
              <div className="flex gap-2">
                <Image
                  src="/assets/white_diamond.svg"
                  alt="Diamond Icon"
                  width={20}
                  height={20}
                  className="mb-1"
                />
                <span>
                  ADEQUATE <br /> LIGHTING
                </span>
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
          <div className="absolute bottom-35 lg:bottom-10 left-0 lg:left-5 text-white">
            <BackButton
              backOption="analysis/analysisChoice"
              cameraOpen={cameraOpen}
              onClick={closeCamera}
            />
          </div>
        </div>
      ) : (
        <div
          className={`relative flex items-center justify-center w-100 h-100 lg:w-125 lg:h-125 transition-opacity duration-300 ${
            hoveredOption === "gallery" ? "opacity-50" : "opacity-100"
          }`}
        >
          <RotatingBackground />

          <Image
            src="/assets/Allow A.I. to Scan Your Face.svg"
            alt="Allow A.I. to Scan Your Face"
            width={150}
            height={150}
            className="lg:hidden block absolute bottom-25 left-20"
          />
          <Image
            src="/assets/camera-access.svg"
            alt="Camera Access"
            width={200}
            height={200}
            className="hidden lg:block absolute top-40 right-5"
          />
          <button
            onMouseEnter={() => setHoveredOption("camera")}
            onMouseLeave={() => setHoveredOption(null)}
            className="absolute z-20 cursor-pointer transition-transform duration-300 hover:scale-110"
            onClick={() => {
              setAllowCamera(true);
            }}
          >
            <Image
              src="/assets/camera-icon.svg"
              alt="Option 1"
              width={125}
              height={125}
            />
          </button>
          {allowCamera && (
            <div className="absolute bottom-1/2 translate-y-1/2 lg:left-85 lg:top-35 text-white z-50 bg-black w-90 h-35 flex flex-col justify-between items-center">
              <span className="pt-5">ALLOW A.I. TO ACCESS YOUR CAMERA</span>
              <div className="py-3 flex items-end justify-evenly w-full gap-10 mt-5 border-t border-white">
                <button
                  onClick={() => setAllowCamera(false)}
                  className="cursor-pointer"
                >
                  Deny
                </button>
                <button onClick={() => openCamera()} className="cursor-pointer">
                  Allow
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
