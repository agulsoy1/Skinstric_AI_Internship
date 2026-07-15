"use client";
import analyzeImage from "../services/analyzeImage";
import Image from "next/image";
import { useRef } from "react";
import { useSkinstric } from "../context/SkinstricContext";
import { useRouter } from "next/navigation";

type GalleryProps = {
  setLoading: (loading: boolean) => void;
  setHoveredOption: (value: "camera" | "gallery" | null) => void;
};

const Gallery = ({
  setLoading,
  setHoveredOption,
}: GalleryProps) => {
  const { setField } = useSkinstric();
  const router = useRouter();
  const galleryInputRef = useRef<HTMLInputElement>(null);
  const handleClick = () => {
    galleryInputRef.current?.click();
  };

  return (
    <>
      <button
        onMouseEnter={() => setHoveredOption("gallery")}
        onMouseLeave={() => setHoveredOption(null)}
        className="absolute z-10 cursor-pointer transition-transform duration-300 hover:scale-110"
        onClick={handleClick}
      >
        <Image
          src="/assets/gallery-icon.svg"
          alt="Gallery"
          width={125}
          height={125}
        />
      </button>
      <input
        type="file"
        accept="image/*"
        ref={galleryInputRef}
        style={{ display: "none" }}
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (!file) return;

          const reader = new FileReader();

          reader.onload = async () => {
            try {
              const base64 = reader.result as string;

              setLoading(true);

              await analyzeImage(base64, setField);

              setLoading(false);

              if (galleryInputRef.current) {
                galleryInputRef.current.value = "";
              }

              router.push("/analysis/analysisResults");
            } catch (error) {
              console.error("Image analysis failed: ", error);
            }
          };
          reader.readAsDataURL(file);
        }}
      />
    </>
  );
};

export default Gallery;
