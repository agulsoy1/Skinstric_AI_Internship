type CircleProgressProps = {
  percentage: number;
};

export default function CircleProgress({ percentage }: CircleProgressProps) {
  return (
    <div className="relative lg:absolute lg:right-0 bottom-0 m-5 w-85 h-85 lg:w-100 lg:h-100">
      <svg className="w-full h-full -rotate-90">
        <circle
          cx="50%"
          cy="50%"
          r="45%"
          stroke="#e1e1e2"
          strokeWidth="6"
          fill="none"
        />

        <circle
          cx="50%"
          cy="50%"
          r="45%"
          stroke="#1a1b1c"
          strokeWidth="6"
          fill="none"
          strokeLinecap="round"
          strokeDasharray="1131"
          strokeDashoffset={1131 - ((percentage ?? 0) / 100) * 1131}
          className="transition-[stroke-dashoffset] duration-700 ease-out"
        />
      </svg>
    </div>
  );
}
