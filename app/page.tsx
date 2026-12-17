import Footer from "../src/components/Footer";
import Navbar from "../src/components/Navbar";

const features = [
  {
    number: "01",
    title: "See the whole picture",
    description:
      "Bring your projects, people, and priorities together in one clear workspace.",
  },
  {
    number: "02",
    title: "Make progress visible",
    description:
      "Turn scattered updates into a shared view of what is moving and what needs attention.",
  },
  {
    number: "03",
    title: "Make room for good work",
    description:
      "Simple workflows take care of the busywork, so your team can focus on what matters.",
  },
];

const workItems = [
  { name: "Website refresh", team: "Brand & design", progress: "72%", width: "72%" },
  { name: "Spring campaign", team: "Marketing", progress: "48%", width: "48%" },
  { name: "Customer research", team: "Product", progress: "91%", width: "91%" },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#f7f7f2] text-[#19251f]">
      <Navbar />

      <section id="top" className="mx-auto grid w-full max-w-7xl items-center gap-14 px-6 pb-24 pt-12 sm:px-10 sm:pb-32 sm:pt-20 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="relative z-10">
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#d9ded4] bg-white/70 px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] text-[#52645a]">
            <span className="size-2 rounded-full bg-[#91b58b]" /> A calmer way to work
          </p>
          <h1 className="max-w-2xl text-5xl font-medium leading-[1.05] tracking-[-0.055em] sm:text-6xl lg:text-7xl">
            Big ideas deserve <span className="font-serif italic text-[#66876d]">room</span> to grow.
          </h1>
          <p className="mt-7 max-w-lg text-lg leading-8 text-[#647068]">
            One thoughtful workspace for the people, plans, and progress behind your best work. Less busywork. More momentum.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="mailto:hello@example.com" className="inline-flex items-center justify-center gap-3 rounded-full bg-[#193d31] px-7 py-4 text-sm font-medium text-white transition hover:bg-[#285744]">
              Start a conversation <span aria-hidden="true">↗</span>
            </a>
            <a href="#features" className="inline-flex items-center justify-center rounded-full border border-[#d9ded4] bg-white/60 px-7 py-4 text-sm font-medium transition hover:bg-white">
              Explore the platform
            </a>
          </div>
          <div className="mt-10 flex items-center gap-4 text-sm text-[#647068]">
            <div className="flex -space-x-2" aria-hidden="true">
              <span className="grid size-9 place-items-center rounded-full border-2 border-[#f7f7f2] bg-[#d7b59a] text-xs">A</span>
              <span className="grid size-9 place-items-center rounded-full border-2 border-[#f7f7f2] bg-[#b7c8ad] text-xs">M</span>
              <span className="grid size-9 place-items-center rounded-full border-2 border-[#f7f7f2] bg-[#d6c5a6] text-xs">J</span>
            </div>
            <span>Made for teams building what’s next</span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-xl lg:ml-auto">
          <div className="absolute -right-16 -top-16 size-64 rounded-full bg-[#e4e9d8] blur-3xl" />
          <div className="absolute -bottom-12 -left-12 size-52 rounded-full bg-[#d9e5d7] blur-3xl" />
          <div className="relative rotate-1 rounded-[2rem] border border-white/80 bg-white p-4 shadow-[0_30px_90px_-35px_rgba(25,61,49,0.3)] sm:p-6">
            <div className="flex items-center justify-between border-b border-[#edf0e9] pb-5">
              <div>
                <p className="text-xs text-[#879188]">MONDAY, MAY 12</p>
                <h2 className="mt-1 text-lg font-semibold tracking-tight">Good morning, Alex <span aria-hidden="true">✳</span></h2>
              </div>
              <span className="grid size-10 place-items-center rounded-full bg-[#f1f4ed] text-sm font-medium">A</span>
            </div>
            <div className="py-6">
              <div className="flex items-end justify-between">
                <div><p className="text-sm text-[#78837b]">Your team’s focus</p><p className="mt-1 text-3xl font-semibold tracking-tight">This week</p></div>
                <span className="rounded-full bg-[#edf4eb] px-3 py-1.5 text-xs font-medium text-[#47704e]">On track ↑</span>
              </div>
              <div className="mt-6 space-y-5">
                {workItems.map((item) => (
                  <div key={item.name}>
                    <div className="mb-2 flex items-center justify-between gap-3 text-sm">
                      <div><p className="font-medium">{item.name}</p><p className="mt-0.5 text-xs text-[#879188]">{item.team}</p></div>
                      <span className="text-xs text-[#78837b]">{item.progress}</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-[#edf0e9]"><div className="h-full rounded-full bg-[#739677]" style={{ width: item.width }} /></div>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex items-center justify-between rounded-2xl bg-[#f6f7f2] p-4">
              <div className="flex items-center gap-3"><span className="grid size-10 place-items-center rounded-xl bg-[#e3ebde] text-lg">✦</span><div><p className="text-sm font-medium">A little progress adds up.</p><p className="text-xs text-[#879188]">You’re moving 3 projects forward.</p></div></div>
              <span className="text-[#66876d]" aria-hidden="true">↗</span>
            </div>
          </div>
          <div className="absolute -bottom-7 -left-5 rounded-2xl border border-white bg-white px-5 py-4 shadow-lg sm:-left-10">
            <p className="text-xs text-[#879188]">Team momentum</p><p className="mt-1 text-xl font-semibold">+24% <span className="text-sm font-normal text-[#66876d]">this month</span></p>
          </div>
        </div>
      </section>

      <section id="features" className="border-y border-[#e5e8df] bg-white/55">
        <div className="mx-auto max-w-7xl px-6 py-20 sm:px-10 sm:py-28">
          <div className="grid gap-10 md:grid-cols-[0.8fr_1.2fr] md:items-end">
            <div><p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#66876d]">A better way forward</p><h2 className="mt-4 max-w-md text-4xl font-medium leading-tight tracking-[-0.045em] sm:text-5xl">Clear the noise. Find your flow.</h2></div>
            <p className="max-w-lg text-base leading-7 text-[#647068] md:justify-self-end">Give good ideas the structure and space they need. Northstar helps your team turn shared goals into meaningful progress.</p>
          </div>
          <div className="mt-14 grid gap-4 md:grid-cols-3">
            {features.map((feature) => (
              <article key={feature.number} className="rounded-3xl border border-[#e6e9e1] bg-white p-7 transition hover:-translate-y-1 hover:shadow-lg sm:p-8">
                <span className="text-xs font-medium tracking-[0.14em] text-[#8b978d]">{feature.number}</span>
                <h3 className="mt-10 text-xl font-semibold tracking-tight">{feature.title}</h3>
                <p className="mt-3 text-sm leading-6 text-[#647068]">{feature.description}</p>
                <span className="mt-8 inline-grid size-10 place-items-center rounded-full bg-[#f2f4ee] text-[#66876d]" aria-hidden="true">↗</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
