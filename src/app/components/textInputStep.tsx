"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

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
    <div className="w-full h-screen flex flex-col">
      <div className="h-full px-10">
        <p>TO START ANALYSIS</p>
        <div className="h-full flex flex-col justify-center items-center">
          <div className="text-[14px]">CLICK TO TYPE</div>
          <input
            className="border-b text-center text-[60px] w-125 focus:outline-none"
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