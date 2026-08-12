"use client";
import Image from "next/image";
import Link from "next/link";
import Nav from "./components/nav";
import { useState } from "react";

export default function Home() {
  const [hoveredButton, setHoveredButton] = useState<"left" | "right" | null>(
    null,
  );

  return (
    <header className="relative flex flex-col w-full h-screen text-center">
      <Nav />
      <main className="h-full flex flex-col justify-center text-[#1A1B1C] text-center overflow-hidden">
        <div className="h-full flex justify-between items-center">
          <div
            className={`hidden lg:block ${hoveredButton === "right" ? "animate-fade-out" : "animate-fade-in"} transition-transform`}
          >
            <Image
              src="/assets/Rectangle 2779.svg"
              className="absolute top-86 left-0"
              width={350}
              height={350}
              alt="Description"
            />
            <Link
              href="/"
              onMouseEnter={() => {
                console.log("left hovered");
                setHoveredButton("left");
              }}
              onMouseLeave={() => setHoveredButton(null)}
              className="relative cursor-not-allowed flex items-center gap-3 ml-7"
            >
              <Image
                src="/assets/buttin-icon-shrunk.svg"
                width={40}
                height={40}
                className="rotate-180"
                alt="Description"
              />
              DISCOVER A.I.
            </Link>
          </div>
          <div className="relative w-full flex flex-col items-center lg:block ">
            <div className="lg:hidden">
              <div className="absolute md:w-125 md:h-125 w-85 h-85 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <Image
                  src="/assets/mid-rombus.svg"
                  alt="Description"
                  fill
                  className={`object-contain`}
                />
              </div>
              <div className="absolute md:w-150 md:h-150 w-105 h-105 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <Image
                  src="/assets/mid-rombus.svg"
                  alt="Description"
                  fill
                  className={`object-contain`}
                />
              </div>
            </div>
            <h1
              className={`text-[50px] md:text-[60px] lg:text-[128px] font-light tracking-[-7%] leading-12 md:leading-15 lg:leading-30 animate-fade-in transition-all duration-700 
              ${
                hoveredButton === "left"
                  ? "translate-x-70"
                  : hoveredButton === "right"
                    ? "-translate-x-70"
                    : "translate-x-0"
              }
                `}
            >
              <span>Sophisticated</span>
              <br />
              <span
                className={` inline-block transition-transform duration-700
              ${
                hoveredButton === "left"
                  ? "translate-x-35"
                  : hoveredButton === "right"
                    ? "-translate-x-35"
                    : "translate-x-0"
              }
                `}
              >
                skincare
              </span>
            </h1>
            <div className="my-6 text-center text-[14px] md:text-[16px] text-[#1a1b1c83] lg:hidden">
              Skinstric developed an A.I. that creates a <br />
              highly-personalized routine tailored to <br />
              what your skin needs.
            </div>
            <Link
              href="/introduction/name"
              className="lg:hidden relative cursor-pointer flex items-center gap-3"
            >
              <span className="text-[12px]">ENTER EXPERIENCE</span>
              <Image
                src="/assets/buttin-icon-shrunk.svg"
                alt="Description"
                width={30}
                height={30}
              />
            </Link>
          </div>
          <div
            className={`hidden lg:block ${hoveredButton === "left" ? "animate-fade-out" : "animate-fade-in"} transition-transform`}
          >
            <Image
              src="/assets/Rectangle 2779.svg"
              className="absolute top-86 right-0 rotate-180"
              width={350}
              height={350}
              alt="Description"
            />
            <Link
              href="/introduction/name"
              onMouseEnter={() => {
                console.log("right hovered");
                setHoveredButton("right");
              }}
              onMouseLeave={() => setHoveredButton(null)}
              className="relative cursor-pointer flex items-center gap-3 mr-7"
            >
              TAKE TEST
              <Image
                src="/assets/buttin-icon-shrunk.svg"
                width={40}
                height={40}
                alt="Description"
              />
            </Link>
          </div>
        </div>
        <div className="hidden lg:block absolute bottom-0 left-0 pb-20 pl-35 text-left">
          SKINSTRIC DEVELOPED AN A.I. THAT CREATES A <br />
          HIGHLY-PERSONALIZED ROUTINE TAILORED TO <br />
          WHAT YOUR SKIN NEEDS.
        </div>
      </main>
    </header>
  );
}
