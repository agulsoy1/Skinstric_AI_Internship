import Image from "next/image";
import { useRouter } from "next/navigation";

type BackButtonsProps = {
  backOption: string;
  onClick?: () => void;
  cameraOpen?: boolean;
};

export default function BackButton({
  backOption,
  onClick,
  cameraOpen,
}: BackButtonsProps) {
  const router = useRouter();
  const handleClick = () => {
    onClick?.();
    router.push(`/${backOption}`);
  };
  return (
    <div className="h-full flex justify-start items-end mb-4">
      <button
        className="relative cursor-pointer flex items-center gap-3 ml-7"
        onClick={handleClick}
      >
        <Image
          src={
            cameraOpen
              ? "/assets/back_button_white.svg"
              : "/assets/buttin-icon-shrunk.svg"
          }
          width={60}
          height={60}
          className="rotate-180"
          alt="Description"
        />
        Back
      </button>
    </div>
  );
}
