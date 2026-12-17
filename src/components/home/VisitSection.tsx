export default function VisitSection() {
  return (
    <section className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-7 px-6 py-20 sm:px-10 sm:py-24 md:flex-row md:items-center">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9a5739]">Come by for a meal</p>
        <h2 className="mt-3 text-3xl font-medium tracking-[-0.04em] sm:text-4xl">There’s always room at our table.</h2>
        <p className="mt-3 text-sm text-[#76695d]">18 Garden Lane, Your City · Open daily, 11:30 am–10:00 pm</p>
      </div>
      <a href="/contact" className="rounded-full bg-[#7b2f21] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#9a452d]">
        Plan your visit <span aria-hidden="true">↗</span>
      </a>
    </section>
  );
}
