"use client";
import Nav from "@/app/components/nav";
import TextInputStep from "@/app/components/textInputStep";
import BackButton from "@/app/components/backButton";
import RotatingBackground from "@/app/components/rotatingBackground";
import { useSkinstric } from "@/app/context/SkinstricContext";
import { useRouter } from "next/navigation";

interface TextInputPageProps {
    label: "name" | "location";
    placeholder: string;
    nextRoute: string;
    backOption: string;
}

export default function TextInputPage({ 
    label,
    placeholder, 
    nextRoute, 
    backOption 
}: TextInputPageProps) {
        const { setField } = useSkinstric();
        const router = useRouter();
  return (
    <div className="w-full h-screen flex flex-col">
        <Nav />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
          <RotatingBackground />
          <div className="relative z-20">
            <TextInputStep
              label={label}
              placeholder={placeholder}
              storageKey={label}
              nextRoute={nextRoute}
              autoFocus
              onSubmit={async (value) => {
                setField(label, value || "");
                router.push(nextRoute);
              }}
            />
          </div>
        </div>
        <BackButton backOption={backOption} />
      </div>
  )
}