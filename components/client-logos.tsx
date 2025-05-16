import Image from "next/image"

export function ClientLogos() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center justify-items-center">
      {[...Array(12)].map((_, i) => (
        <div key={i} className="grayscale hover:grayscale-0 transition-all">
          <Image
            src="/placeholder-logo.svg"
            alt={`Client ${i + 1}`}
            width={120}
            height={60}
            className="max-w-[120px]"
          />
        </div>
      ))}
    </div>
  )
}

