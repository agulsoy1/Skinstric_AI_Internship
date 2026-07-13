import React from "react";
import RotatingBackground from "./rotatingBackground";

export default function LoadingScreen() {
  return (
    <div className="relative h-screen flex flex-col justify-center items-center gap-3">
      <RotatingBackground />
      <div className="absolute flex flex-col justify-center items-center pt-50 text-center">
        <div className="text-[18px] text-gray-600">Processing Submission</div>
        <div className="pt-5 pb-50 flex gap-3">
          <div className="w-3 h-3 rounded-[50px] bg-gray-400 animate-bounce [animation-delay:-0.3s]" />
          <div className="w-3 h-3 rounded-[50px] bg-gray-400 animate-bounce [animation-delay:-0.15s]" />
          <div className="w-3 h-3 rounded-[50px] bg-gray-400 animate-bounce [animation-delay:0s]" />
        </div>
      </div>
    </div>
  );
}