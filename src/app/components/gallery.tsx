"use client";
import analyzeImage from "../services/analyzeImage";
import Image from "next/image";
import { useRef } from "react";
import { useSkinstric } from "../context/SkinstricContext";
import { useRouter } from "next/navigation";

type GalleryProps = {
  setLoading: (loading: boolean) => void;
};

const Gallery = ({ setLoading }: GalleryProps) => {
  const { setField } = useSkinstric();
  const router = useRouter();
  const galleryInputRef = useRef<HTMLInputElement>(null);
  const handleClick = () => {
    galleryInputRef.current?.click();
  };

  return (
    <>
      <button className="absolute z-10 cursor-pointer" onClick={handleClick}>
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

              router.push("/analysis/analysisResults");

              galleryInputRef.current!.value = "";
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
