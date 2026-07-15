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
    <div className="w-full h-100 lg:h-150 border-t border-black bg-[#f3f3f4]">
      <div className="relative text-[30px] lg:text-[40px] flex justify-between h-full w-full">
        <div className="w-full hidden lg:block px-5 py-2">{label} y.o.</div>
        <div className="relative flex justify-center items-center h-full w-full">
          <CircleProgress percentage={percentage} />
          <div className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 lg:left-auto lg:right-32 lg:bottom-43 lg:top-auto lg:translate-x-0 lg:translate-y-0 lg:m-5">
            {label ? (percentage ?? 0).toFixed(2) + "%" : ""}
          </div>
        </div>
      </div>
    </div>
  );
}
