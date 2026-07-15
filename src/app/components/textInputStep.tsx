"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import RotatingBackground from "./rotatingBackground";

type inputProps = {
  label: string;
  placeholder: string;
  storageKey: string;
  nextRoute: string;
  autoFocus?: boolean;
  onSubmit: (value: string | null) => Promise<void>;
};

const TextInputStep = ({
  placeholder,
  storageKey,
  nextRoute,
  onSubmit,
  autoFocus,
}: inputProps) => {
  const router = useRouter();
  const [inputValue, setInputValue] = useState<string>("");

  const handleSubmit = async () => {
    localStorage.setItem(storageKey, inputValue);
    await onSubmit(inputValue || null);
    router.push(nextRoute);
  };

  return (
    <div className="h-full flex-1 flex flex-col w-full px-10">
      <div className="flex justify-start">
        <p>TO START ANALYSIS</p>
      </div>
      <div className="flex-1 flex items-center justify-center">
        <RotatingBackground />
        <div className="z-10 flex flex-col items-center">
          <div className="text-[14px]">CLICK TO TYPE</div>
          <input
            className="border-b text-center text-[30px] lg:text-[60px] w-65 lg:w-125 focus:outline-none"
            placeholder={placeholder}
            autoFocus={autoFocus}
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleSubmit();
              }
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default TextInputStep;
