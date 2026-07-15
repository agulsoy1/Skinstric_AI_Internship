import Image from 'next/image'
import Link from 'next/link'

type ProceedButtonProps = {
  buttonLabel?: string
  proceedOption: string
}

export default function ProceedButton({buttonLabel, proceedOption}: ProceedButtonProps) {
  return (
    <div className="h-full flex justify-end items-end mb-4">
      <Link
        href={proceedOption}
        className="relative cursor-pointer flex items-center gap-3 ml-7"
      >
        {buttonLabel}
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