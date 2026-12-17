export default function WelcomeSection() {
  return (
    <section className="mx-auto grid max-w-7xl gap-10 px-6 py-20 sm:px-10 sm:py-28 md:grid-cols-[0.8fr_1.2fr] md:items-end">
      <div id="our-kitchen">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9a5739]">Welcome to Saffron Table</p>
        <h2 className="mt-4 max-w-lg text-4xl font-medium leading-tight tracking-[-0.045em] sm:text-5xl">
          Comfort food, with a little <span className="font-serif italic text-[#a85b3c]">occasion.</span>
        </h2>
      </div>
      <p className="max-w-xl text-base leading-7 text-[#76695d] md:justify-self-end">
        We bring people together over the dishes we love: vibrant spices, slow-cooked favorites, and seasonal plates made for passing around. Pull up a chair and make yourself at home.
      </p>
    </section>
  );
}
