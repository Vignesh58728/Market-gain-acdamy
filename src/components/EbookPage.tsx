const EBOOK_BOXES = [1, 2, 3, 4]

export function EbookPage() {
  return (
    <div className="bg-white">
      {/* 1. E-Books Hero Banner */}
      <section className="relative overflow-hidden bg-[#0a1324] py-20 text-center text-white sm:py-24">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -bottom-20 right-0 h-80 w-96 rounded-full bg-emerald-500/20 blur-3xl" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#060c18]/70 via-[#0a152a]/75 to-[#050a14]/90" />
          <div
            className="absolute inset-0 opacity-15"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.12) 1px, transparent 1px)',
              backgroundSize: '80px 80px',
            }}
          />
        </div>

        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-medium uppercase tracking-[0.26em] text-emerald-300 sm:text-sm">
            Market Gain Academy
          </p>
          <h1 className="mt-3 text-3xl font-medium tracking-tight text-white sm:text-4xl lg:text-[42px]">
            E-Books
          </h1>
        </div>
      </section>

      {/* 2. Empty E-Book Boxes */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {EBOOK_BOXES.map((box) => (
              <div
                key={box}
                className="min-h-[340px] rounded-md border border-slate-200 bg-slate-50 shadow-xs"
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
