import DemographicCard from "./DemographicCard";
import { Defaults, Tab } from "./types";

interface DemographicTabsProps {
  tab: Tab;
  setTab: (tab: Tab) => void;
  defaults: Defaults;
}

export default function DemographicTabs({
  tab,
  setTab,
  defaults,
}: DemographicTabsProps) {
  return (
    <div className="flex flex-col gap-3 w-full lg:w-50">
      <DemographicCard
        title="RACE"
        value={defaults.race}
        active={tab === "race"}
        onClick={() => setTab("race")}
      />
      <DemographicCard
        title="AGE"
        value={defaults.age}
        active={tab === "age"}
        onClick={() => setTab("age")}
      />
      <DemographicCard
        title="GENDER"
        value={defaults.gender}
        active={tab === "gender"}
        onClick={() => setTab("gender")}
      />
    </div>
  );
}