import Image from "next/image";

export default function RotatingBackground() {
  return (
    <>
      <Image
        src="/assets/inner-rombus.svg"
        alt="Option 2"
        width={600}
        height={600}
        className="absolute w-150 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-spin [animation-duration:45s]"
      />
      <Image
        src="/assets/mid-rombus.svg"
        alt="Option 2"
        width={650}
        height={650}
        className="absolute w-160 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-spin [animation-duration:50s]"
      />
      <Image
        src="/assets/outer-rombus.svg"
        alt="Option 2"
        width={700}
        height={700}
        className="absolute w-170 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-spin [animation-duration:55s]"
      />
    </>
  );
}