import Image from 'next/image'
import Link from 'next/link'

export default function ProceedButton() {
  return (
    <div className="h-full flex justify-end items-end mb-4">
      <Link
        href="../analysis/analysisChoice"
        className="relative cursor-pointer flex items-center gap-3 ml-7"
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
  )
}