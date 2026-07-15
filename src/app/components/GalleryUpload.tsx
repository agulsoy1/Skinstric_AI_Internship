import Gallery from "./gallery";
import RotatingBackground from "./rotatingBackground";
import Image from "next/image";

interface GalleryUploadProps {
  setLoading: (loading: boolean) => void;
  hoveredOption: "camera" | "gallery" | null;
  setHoveredOption: (value: "camera" | "gallery" | null) => void;
}

export default function GalleryUpload({setLoading, hoveredOption, setHoveredOption}: GalleryUploadProps) {
  return (
    <div className={`relative flex items-center justify-center w-100 h-100 lg:w-125 lg:h-125 transition-opacity duration-300 ${
      hoveredOption === "camera" ? "opacity-50" : "opacity-100"
    }`}>
      <RotatingBackground />
      <Image
        src="/assets/Allow A.I. access Gallery.svg"
        alt="Gallery Access"
        width={140}
        height={140}
        className="lg:hidden block absolute bottom-22 right-20"
      />
      <Image
        src="/assets/gallery-access.svg"
        alt="Gallery Access"
        width={200}
        height={200}
        className="hidden lg:block absolute top-70 left-5"
      />
      <Gallery setLoading={setLoading} setHoveredOption={setHoveredOption} />
    </div>
  );
}