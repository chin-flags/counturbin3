import Image from "next/image";

export default function Logo() {
  return (
    <div className="mb-4 md:mb-6 w-full max-w-[288px] md:max-w-md mx-auto">
      <Image
        src="/logo.svg"
        alt="Counturbin3 logo"
        width={400}
        height={200}
        layout="responsive"
        className="rounded-lg"
        priority
      />
    </div>
  );
}
