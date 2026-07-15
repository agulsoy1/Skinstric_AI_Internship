"use client";
import Nav from "@/app/components/nav";
import TextInputStep from "@/app/components/textInputStep";
import BackButton from "@/app/components/backButton";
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
  backOption,
}: TextInputPageProps) {
  const { setField } = useSkinstric();
  const router = useRouter();
  return (
    <div className="w-full h-screen flex flex-col flex-1 overflow-hidden">
      <Nav />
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
      <BackButton backOption={backOption} />
    </div>
  );
}