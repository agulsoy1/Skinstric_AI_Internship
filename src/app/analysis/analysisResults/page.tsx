"use client";
import BackButton from "@/app/components/backButton";
import Nav from "@/app/components/nav";
import Image from "next/image";
import Link from "next/link";

export default function analysisResults() {
  return (
    <div className="flex flex-col h-screen overflow-hidden">
      <Nav />
      <div className="px-10 flex flex-col items-start gap-2">
        <span className="font-bold">A.I. ANALYSIS</span>
        <span>A.I. HAS ESTIMATED THE FOLLOWING.</span>
        <span>FIX ESTIMATED INFORMATION IF NEEDED.</span>
      </div>
      <div className="flex flex-col items-center justify-center h-screen relative">
        <Link href="/analysis/analysisDemographics" className="-mb-10">
          <button
            className={`group relative bg-[#F3f3f4] p-20 rotate-45 hover:bg-[#e1e1e2] transition-all duration-300 cursor-pointer hover:scale-110`}
          >
            <Image
              src="/assets/inner-rombus.svg"
              alt="Option 2"
              width={200}
              height={200}
              className="absolute -z-10 opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-350 transition-all duration-300 rotate-45"
            />
            <span className="absolute top-[45%] left-0 right-0 -rotate-45">
              DEMOGRAPHICS
            </span>
          </button>
        </Link>

        <div className="flex gap-20 -mb-10">
          <div className="group">
            <Image
              src="/assets/mid-rombus.svg"
              alt="Option 2"
              width={200}
              height={200}
              className="absolute top-1/2 right-1/2 translate-x-1/2 -translate-y-1/2 -z-20 opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-350 transition-all duration-300"
            />
            <button className="relative bg-[#F3f3f4] p-20 rotate-45 hover:bg-[#e1e1e2] transition-colors duration-300 cursor-not-allowed">
              <span className="absolute top-[45%] left-0 right-0 -rotate-45">
                SKIN TYPE DETAILS
              </span>
            </button>
          </div>

          <div className="group">
            <Image
              src="/assets/mid-rombus.svg"
              alt="Option 2"
              width={200}
              height={200}
              className="absolute top-1/2 right-1/2 translate-x-1/2 -translate-y-1/2 -z-30 opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-350 transition-all duration-300"
            />
            <button className="relative bg-[#F3f3f4] p-20 rotate-45 hover:bg-[#e1e1e2] transition-colors duration-300 cursor-not-allowed">
              <span className="absolute top-[35%] left-0 right-0 -rotate-45">
                COSMETIC CONCERNS
              </span>
            </button>
          </div>
        </div>
        <button className="group relative bg-[#F3f3f4] p-20 rotate-45 hover:bg-[#e1e1e2] transition-colors duration-300 cursor-not-allowed">
          <Image
            src="/assets/outer-rombus.svg"
            alt="Option 2"
            width={200}
            height={200}
            className="pointer-events-none absolute top-0 bottom-1/2 -translate-y-1/2 left-0 right-1/2 -translate-x-1/2 -z-50 opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-500 transition-all duration-300 rotate-45"
          />
          <span className="absolute top-[45%] left-0 right-0 -rotate-45">
            WEATHER
          </span>
        </button>
      </div>
      <div className="flex justify-between py-10">
        <BackButton backOption="analysis/analysisChoice" />
      </div>
    </div>
  );
}
