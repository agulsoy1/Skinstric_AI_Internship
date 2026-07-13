"use client";
import AnalysisPanel from "@/app/analysis/analysisDemographics/AnalysisPanel";
import BackButton from "@/app/components/backButton";
import ConfidenceList from "@/app/analysis/analysisDemographics/ConfidenceList";
import Nav from "@/app/components/nav";
import { useSkinstric } from "@/app/context/SkinstricContext";
import { useState } from "react";
import { capitalizeFirstLetter, getHighest } from "./utils";
import { Defaults, SelectedOptions, Tab } from "./types";
import DemographicTabs from "./DemographicTabs";

export default function AnalysisDemographics() {
  const { data } = useSkinstric();
  const [tab, setTab] = useState<Tab>("race");
  const [selected, setSelected] = useState<SelectedOptions>({
    race: "",
    age: "",
    gender: "",
  });

  if (!data.analysis) return null;

  const defaults: Defaults = {
    race: selected.race || getHighest(data.analysis.race),
    age: selected.age || getHighest(data.analysis.age),
    gender: selected.gender || getHighest(data.analysis.gender),
  };

  return (
    <div className="flex flex-col">
      <Nav />
      <div className=" flex-1 flex flex-col px-10">
        <div className="text-[16px]">A.I. ANALYSIS</div>
        <h1 className="text-[72px]">DEMOGRAPHICS</h1>
        <h2 className="text-[14px]">PREDICTED RACE & AGE</h2>
        <div className="flex-1 flex gap-4 w-full">
          <DemographicTabs tab={tab} setTab={setTab} defaults={defaults} />

          <AnalysisPanel
            label={capitalizeFirstLetter(defaults[tab])}
            percentage={data.analysis[tab][defaults[tab]] * 100}
          />

          <ConfidenceList
            tab={tab}
            data={data.analysis[tab]}
            selected={defaults[tab]}
            onSelect={(value) =>
              setSelected((prev) => ({
                ...prev,
                [tab]: value,
              }))
            }
          />
        </div>
        <div className="flex justify-between py-10">
          <BackButton backOption="analysis/analysisResults" />
        </div>
      </div>
    </div>
  );
}