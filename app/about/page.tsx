import Footer from "../../src/components/Footer";
import Navbar from "../../src/components/Navbar";

const values = [
  {
    number: "01",
    title: "Clarity creates momentum",
    description:
      "When people can see what matters, they can make better decisions and move forward together.",
  },
  {
    number: "02",
    title: "Good work is shared work",
    description:
      "The best outcomes come from thoughtful collaboration, honest communication, and room for different ideas.",
  },
  {
    number: "03",
    title: "Progress should feel human",
    description:
      "Tools should support the people doing the work, helping teams build sustainable habits and meaningful results.",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#f7f7f2] text-[#19251f]">
      <Navbar />

      <section className="mx-auto w-full max-w-7xl px-6 pb-20 pt-14 sm:px-10 sm:pb-28 sm:pt-20">
        <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#d9ded4] bg-white/70 px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] text-[#52645a]">
          <span className="size-2 rounded-full bg-[#91b58b]" /> About Northstar
        </p>
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <h1 className="max-w-3xl text-5xl font-medium leading-[1.05] tracking-[-0.055em] sm:text-6xl lg:text-7xl">
            We make space for <span className="font-serif italic text-[#66876d]">meaningful</span> work.
          </h1>
          <p className="max-w-xl text-lg leading-8 text-[#647068] lg:justify-self-end">
            Northstar began with a simple belief: teams do their best work when they have clarity, trust, and the right room to think.
          </p>
        </div>

        <div className="relative mt-16 overflow-hidden rounded-[2rem] bg-[#193d31] px-7 py-12 text-white sm:px-12 sm:py-16 lg:mt-20">
          <div className="absolute -right-20 -top-36 size-96 rounded-full border border-white/10" />
          <div className="absolute -right-4 -top-20 size-64 rounded-full border border-white/10" />
          <div className="relative grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:items-end">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#b8cbb8]">Our story</p>
              <p className="mt-5 text-3xl font-medium leading-tight tracking-[-0.04em] sm:text-4xl">A clearer path, together.</p>
            </div>
            <div className="max-w-2xl space-y-5 text-base leading-7 text-[#d4dfd5]">
              <p>
                Work moves quickly. Priorities shift, conversations multiply, and good ideas can get lost in the noise. We created Northstar to help teams find their bearings and focus on the work that makes a difference.
              </p>
              <p>
                Today, we build simple tools and thoughtful experiences that bring people, plans, and progress into one shared view. Our goal is to make collaboration feel more natural—and great work easier to do.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-[#e5e8df] bg-white/55">
        <div className="mx-auto max-w-7xl px-6 py-20 sm:px-10 sm:py-28">
          <div className="grid gap-10 md:grid-cols-[0.8fr_1.2fr] md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#66876d]">What guides us</p>
              <h2 className="mt-4 max-w-md text-4xl font-medium leading-tight tracking-[-0.045em] sm:text-5xl">The way we believe work can be.</h2>
            </div>
            <p className="max-w-lg text-base leading-7 text-[#647068] md:justify-self-end">
              These ideas shape what we build, how we work with teams, and the care we put into every detail.
            </p>
          </div>
          <div className="mt-14 grid gap-4 md:grid-cols-3">
            {values.map((value) => (
              <article key={value.number} className="rounded-3xl border border-[#e6e9e1] bg-white p-7 sm:p-8">
                <span className="text-xs font-medium tracking-[0.14em] text-[#8b978d]">{value.number}</span>
                <h3 className="mt-10 text-xl font-semibold tracking-tight">{value.title}</h3>
                <p className="mt-3 text-sm leading-6 text-[#647068]">{value.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 sm:px-10 sm:py-28">
        <div className="flex flex-col items-start justify-between gap-8 rounded-[2rem] bg-[#e8ede3] p-8 sm:p-12 lg:flex-row lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#66876d]">Let’s make progress</p>
            <h2 className="mt-4 max-w-2xl text-3xl font-medium leading-tight tracking-[-0.045em] sm:text-4xl">Have a good idea? We’d love to hear about it.</h2>
          </div>
          <a href="mailto:hello@example.com" className="inline-flex shrink-0 items-center justify-center gap-3 rounded-full bg-[#193d31] px-7 py-4 text-sm font-medium text-white transition hover:bg-[#285744]">
            Get in touch <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>

      <Footer />
    </main>
  );
}
