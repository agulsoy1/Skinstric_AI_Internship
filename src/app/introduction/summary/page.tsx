"use client";
import Nav from "@/app/components/nav";
import { submitSkinstricData } from "@/app/services/skinstric";
import { useSkinstric } from "@/app/context/SkinstricContext";
import Image from "next/image";
import { useEffect, useState } from "react";
import Link from "next/link";
import RotatingBackground from "@/app/components/rotatingBackground";
import BackButton from "@/app/components/backButton";
import ProceedButton from "@/app/components/proceedButton";

interface SubmitResult {
  success: boolean;
  message: string;
}

const SummaryPage = () => {
  const [result, setResult] = useState<SubmitResult | null>(null);
  const { data } = useSkinstric();

  useEffect(() => {
    const run = async () => {
      if (!data.name || !data.location) return;

      const res = await submitSkinstricData({
        name: data.name,
        location: data.location,
      });

      setResult(res);
    };
    run();
  }, [data]);

  return (
    <>
      <div className="w-full h-screen flex flex-col px-10">
        <Nav></Nav>
        <div className="h-full flex flex-col px-10 justify-center items-center">
          <RotatingBackground />
          <Image
            src="/assets/small_rectangle.svg"
            alt="decoration"
            width={200}
            height={200}
            className="mb-4 invert"
          />
          {result ? (
            result.success ? (
              <div className="w-full h-full flex flex-col">
                <div className="h-full flex flex-col items-center justify-center pt-50">
                  <div className="text-[24px] pb-4">Thank you!</div>
                  <div className="text-[18px] text-gray-600">
                    {result.message}
                  </div>
                </div>
                <div className="flex justify-between h-full w-full mb-4">
                  <BackButton backOption="/"/>
                  <ProceedButton buttonLabel="Proceed" proceedOption="../analysis/analysisChoice"/>
                </div>
              </div>
            ) : (
              <>
                <div className="text-[24px] pb-4">Submission Failed</div>
                <div className="text-[18px] text-gray-600">
                  {result.message}
                </div>
                <Link
                  href="/"
                  className="relative cursor-pointer flex items-center gap-3 ml-7"
                >
                  <Image
                    src="/assets/buttin-icon-shrunk.svg"
                    width={60}
                    height={60}
                    className="rotate-180"
                    alt="Description"
                  />
                  Back
                </Link>
              </>
            )
          ) : (
            <div className="flex flex-col items-center n gap-3">
              <div className="text-[18px] text-gray-600">
                Processing Submission
              </div>
              <div className="pb-50 flex gap-3">
                <div className="w-3 h-3 rounded-[50px] bg-gray-400 animate-bounce [animation-delay:-0.3s]" />
                <div className="w-3 h-3 rounded-[50px] bg-gray-400 animate-bounce [animation-delay:-0.15s]" />
                <div className="w-3 h-3 rounded-[50px] bg-gray-400 animate-bounce [animation-delay:0s]" />
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};
export default SummaryPage;
