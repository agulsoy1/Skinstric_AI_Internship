import Image from "next/image";
import Link from "next/link";

export default function TransitionButtons() {
  return (
    <div className="h-full flex justify-between items-end mb-4">
      <Link
        href="/"
        className="absolute bottom-0 left-10 cursor-pointer flex items-center gap-3 lg:ml-7"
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
      <Link
        href="../analysis/analysisChoice"
        className="absolute bottom-0 right-10 cursor-pointer flex items-center gap-3 lg:mr-7"
      >
        Proceed
        <Image
          src="/assets/buttin-icon-shrunk.svg"
          width={60}
          height={60}
          alt="Description"
        />
      </Link>
    </div>
  );
}