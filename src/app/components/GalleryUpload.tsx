import React from "react";
import Gallery from "./gallery";
import RotatingBackground from "./rotatingBackground";
import Image from "next/image";

export default function GalleryUpload({setLoading}: {setLoading: (loading: boolean) => void}) {
  return (
    <div className="relative flex items-center justify-center w-125 h-125">
      <RotatingBackground />
      <Image
        src="/assets/gallery-access.svg"
        alt="Gallery Access"
        width={200}
        height={200}
        className="absolute top-70 left-5"
      />
      <Gallery setLoading={setLoading} />
    </div>
  );
}