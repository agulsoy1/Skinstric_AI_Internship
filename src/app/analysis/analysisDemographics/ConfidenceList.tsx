import Image from "next/image";
import { AnalysisCategory, Tab } from "./types";
import { sortAgeEntries, sortProbabilityEntries } from "./utils";

interface ConfidenceProps {
  data: AnalysisCategory;
  tab: Tab;
  selected: string;
  onSelect: (value: string) => void;
}

export default function ConfidenceList({
  data,
  tab,
  selected,
  onSelect,
}: ConfidenceProps) {
  const entries = Object.entries(data);

  if (tab === "age") {
    sortAgeEntries(entries);
  } else {
    sortProbabilityEntries(entries);
  }

  return (
    <div className="w-full lg:w-1/2 h-fit lg:h-150 border-t border-black bg-[#f3f3f4]">
      <div className="text-[16px] flex justify-between px-5 pt-3 pb-3">
        <span>{tab.toUpperCase()} A.I. CONFIDENCE</span>
      </div>

      {entries.map(([key, value]) => (
        <div
          key={key}
          onClick={() => {
            onSelect(key);
          }}
          className="relative overflow-hidden text-[16px] gap-5 flex justify-between items-center w-full px-5 py-3 cursor-pointer duration-300 hover:bg-[#e1e1e2]"
        >
          <div
            className={`absolute inset-y-0 left-0 bg-black transition-all duration-500 
                ${selected === key ? "w-full" : "w-0"}`}
          />
          <div
            className={`relative flex gap-2 z-10 ${
              selected === key ? "text-white" : "text-black"
            }`}
          >
            <Image
              src={
                selected === key
                  ? "/assets/diamond_button_clicked.svg"
                  : "/assets/diamond_button_unclicked.svg"
              }
              width={15}
              height={15}
              alt="Diamond Button"
            />
            <span>{key}</span>
          </div>

          <span
            className={`relative z-10 ${
              selected === key ? "text-white" : "text-black"
            }`}
          >
            {(value * 100).toFixed(2)}%
          </span>
        </div>
      ))}
    </div>
  );
}
