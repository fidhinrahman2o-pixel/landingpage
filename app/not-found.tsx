import Footer from "../src/components/Footer";
import Navbar from "../src/components/Navbar";

export default function NotFound() {
  return (
    <main id="top" className="flex min-h-screen flex-col bg-[#fffaf2] text-[#42271c]">
      <Navbar />

      <section className="mx-auto flex w-full max-w-7xl flex-1 flex-col items-center justify-center px-6 py-20 text-center sm:px-10">
        <div className="relative grid size-36 place-items-center rounded-full bg-[#f1dfce] sm:size-44">
          <span className="absolute -right-1 top-3 text-3xl text-[#bd7650]" aria-hidden="true">✳</span>
          <span className="font-serif text-6xl italic text-[#7b2f21] sm:text-7xl">404</span>
        </div>

        <p className="mt-9 text-xs font-semibold uppercase tracking-[0.18em] text-[#9a5739]">Looks like this table is taken</p>
        <h1 className="mt-3 max-w-2xl text-4xl font-medium leading-tight tracking-[-0.045em] sm:text-5xl">
          We can’t find the page you’re looking for.
        </h1>
        <p className="mt-5 max-w-lg text-base leading-7 text-[#76695d]">
          The link may be old, or the page may have moved. Let’s get you back to something delicious.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a href="/" className="rounded-full bg-[#7b2f21] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#9a452d]">
            Back to home <span aria-hidden="true">↗</span>
          </a>
          <a href="/contact" className="rounded-full border border-[#e4d9ca] bg-white px-7 py-4 text-sm font-medium transition hover:bg-[#f8f0e5]">
            Contact the restaurant
          </a>
        </div>
      </section>

      <Footer />
    </main>
  );
}
