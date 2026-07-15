type DemographicType = {
  title: string;
  value: string | null;
  active: boolean;
  onClick: () => void;
}

export default function DemographicCard({
  title,
  value,
  active,
  onClick,
}: DemographicType) {
  return (
    <button
      onClick={onClick}
      className={`border-t border-black text-[16px] w-full lg:w-50 h-20 lg:h-25 transition-colors duration-300 cursor-pointer 
        ${active 
            ? "bg-[#1a1b1c] hover:bg-black text-white" 
            : "bg-[#f3f3f4] hover:bg-[#e1e1e2]"}`}
    >
      <div className="h-full p-3 flex flex-col justify-between items-start">
        <div>
          {value &&
            value.charAt(0).toUpperCase() + value.slice(1)}
        </div>
        <div>{title}</div>
      </div>
    </button>
  );
}