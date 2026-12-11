
type BrandLogoProps = {
  compact?: boolean
}

function BrandLogo({ compact = false }: BrandLogoProps) {
  return (
    <div className="flex items-center gap-2.5">
      <div className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-[#174B35] shadow-md">
        <span className="font-serif text-2xl font-black tracking-tighter text-white">
          KB
        </span>

        <span className="absolute right-1 top-0.5 text-xs text-[#D6B45C]">
          ✦
        </span>
      </div>

      {!compact && (
        <div className="flex flex-col">
          <span className="text-2xl font-extrabold tracking-tight text-[#174B35]">
            Krushi<span className="text-[#B99442]">Bazar</span>
          </span>

          <span className="text-[8px] font-bold tracking-[2px] text-gray-500">
            CONNECTING FARMERS & MARKETS
          </span>
        </div>
      )}
    </div>
  )
}

export default BrandLogo
