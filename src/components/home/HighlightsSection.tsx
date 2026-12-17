const highlights = [
  { title: "From our kitchen", description: "Fresh ingredients and recipes rooted in comfort.", icon: "✿" },
  { title: "For your table", description: "A welcoming place for weeknight dinners and celebrations.", icon: "❋" },
  { title: "Made to be shared", description: "Generous plates, good conversation, and one more bite.", icon: "♡" },
];

export default function HighlightsSection() {
  return (
    <section className="border-y border-[#eee3d4] bg-[#f5eddf]">
      <div className="mx-auto max-w-7xl px-6 py-16 sm:px-10 sm:py-20">
        <div className="grid gap-5 md:grid-cols-3">
          {highlights.map((item) => (
            <article key={item.title} className="rounded-3xl border border-[#e9ddcd] bg-[#fffaf2] p-7 sm:p-8">
              <span className="grid size-11 place-items-center rounded-full bg-[#f1dfce] text-xl text-[#8b422e]">{item.icon}</span>
              <h3 className="mt-7 text-xl font-semibold tracking-tight">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-[#76695d]">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
