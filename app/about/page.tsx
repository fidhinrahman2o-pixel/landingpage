import Footer from "../../src/components/Footer";
import Navbar from "../../src/components/Navbar";

const values = [
  { number: "01", title: "Cook with care", description: "We start with good ingredients, thoughtful preparation, and respect for the recipes that bring comfort." },
  { number: "02", title: "Welcome everyone", description: "A neighborhood restaurant should feel like your place. We make room for celebrations, catch-ups, and everyday meals." },
  { number: "03", title: "Share generously", description: "Our favorite moments happen over a table of dishes passed around and stories that last a little longer." },
];

export default function AboutPage() {
  return (
    <main id="top" className="min-h-screen bg-[#fffaf2] text-[#42271c]">
      <Navbar />
      <section className="mx-auto max-w-7xl px-6 pb-20 pt-14 sm:px-10 sm:pb-28 sm:pt-20">
        <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#e9ddcd] bg-white/70 px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] text-[#765c49]"><span className="size-2 rounded-full bg-[#bd7650]" /> Our story</p>
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <h1 className="max-w-3xl text-5xl font-medium leading-[1.05] tracking-[-0.055em] sm:text-6xl lg:text-7xl">Good food brings us <span className="font-serif italic text-[#a85b3c]">together.</span></h1>
          <p className="max-w-xl text-lg leading-8 text-[#76695d] lg:justify-self-end">Saffron Table is a neighborhood restaurant built around generous plates, familiar flavors, and the simple joy of gathering around a meal.</p>
        </div>
        <div className="mt-16 overflow-hidden rounded-[2rem] bg-[#7b2f21] px-7 py-12 text-[#fff8ed] sm:px-12 sm:py-16 lg:mt-20">
          <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:items-end">
            <div><p className="text-xs font-medium uppercase tracking-[0.16em] text-[#f2c6a2]">From our family to yours</p><p className="mt-5 text-3xl font-medium leading-tight tracking-[-0.04em] sm:text-4xl">A neighborhood table, with a world of flavor.</p></div>
            <div className="max-w-2xl space-y-5 text-base leading-7 text-white/85">
              <p>We opened Saffron Table with a simple idea: a restaurant should feel generous. Generous in flavor, generous in welcome, and generous with time to enjoy the people around you.</p>
              <p>Our kitchen brings together seasonal ingredients and the dishes we love to cook at home. Every plate is prepared with care, served warm, and made better when shared.</p>
              <p>Whether you’re joining us for a quick lunch, a family dinner, or a special evening, we’re glad you’re here.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="border-y border-[#eee3d4] bg-[#f5eddf]">
        <div className="mx-auto max-w-7xl px-6 py-20 sm:px-10 sm:py-28">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9a5739]">What matters to us</p>
          <h2 className="mt-4 max-w-xl text-4xl font-medium leading-tight tracking-[-0.045em] sm:text-5xl">The ingredients of a good welcome.</h2>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {values.map((value) => <article key={value.number} className="rounded-3xl border border-[#e9ddcd] bg-[#fffaf2] p-7 sm:p-8"><span className="text-xs font-medium tracking-[0.14em] text-[#a58e78]">{value.number}</span><h3 className="mt-10 text-xl font-semibold tracking-tight">{value.title}</h3><p className="mt-3 text-sm leading-6 text-[#76695d]">{value.description}</p></article>)}
          </div>
        </div>
      </section>
      <section className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-6 py-20 sm:px-10 sm:py-28 lg:flex-row lg:items-center">
        <div><p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9a5739]">Visit us</p><h2 className="mt-4 text-3xl font-medium tracking-[-0.045em] sm:text-4xl">We’ll save you a seat.</h2><p className="mt-3 text-sm leading-6 text-[#76695d]">18 Garden Lane, Your City<br />Daily, 11:30 am–10:00 pm</p></div>
        <a href="/contact" className="rounded-full bg-[#7b2f21] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#9a452d]">Contact or reserve <span aria-hidden="true">↗</span></a>
      </section>
      <Footer />
    </main>
  );
}
