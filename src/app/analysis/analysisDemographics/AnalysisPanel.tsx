import CircleProgress from "./CircleProgress";

interface AnalysisPanelProps {
  label: string;
  percentage: number;
}

export default function AnalysisPanel({
  label,
  percentage,
}: AnalysisPanelProps) {
  return (
    <div className="w-full h-150 border-t border-black bg-[#f3f3f4]">
      <div className="relative text-[40px] flex justify-between h-full w-full">
        <div className="px-5 py-2">{label}</div>
        <CircleProgress percentage={percentage} />
        <div className="absolute right-32 bottom-43 m-5">
          {label ? (percentage ?? 0).toFixed(2) + "%" : ""}
        </div>
      </div>
    </div>
  );
}
