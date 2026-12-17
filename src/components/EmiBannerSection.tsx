import emiBanner from '../assets/emi-banner.jpg'

export function EmiBannerSection() {
  return (
    <section className="w-full bg-white py-8 sm:py-12">
      <div className="w-full overflow-hidden">
        <img
          src={emiBanner}
          alt="Option Available Easy EMI - EMI Option Available All Credit & Debit Cards"
          className="h-auto w-full object-cover"
        />
      </div>
    </section>
  )
}
