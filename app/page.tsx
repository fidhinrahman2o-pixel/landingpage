import ContactForm from "../src/components/ContactForm";
import ProductCarousel from "../src/components/ProductCarousel";
import Footer from "../src/components/Footer";
import HomeCarousel from "../src/components/HomeCarousel";
import Navbar from "../src/components/Navbar";


const highlights = [
  { title: "From our kitchen", description: "Fresh ingredients and recipes rooted in comfort.", icon: "✿" },
  { title: "For your table", description: "A welcoming place for weeknight dinners and celebrations.", icon: "❋" },
  { title: "Made to be shared", description: "Generous plates, good conversation, and one more bite.", icon: "♡" },
];

export default function Home() {
  return (
    <main id="top" className="min-h-screen bg-[#fffaf2] text-[#42271c]">
  <Navbar />
  <HomeCarousel />
  <ProductCarousel />
  <ContactForm />

  {/* the rest of your landing page */}

      <section className="mx-auto grid max-w-7xl gap-10 px-6 py-20 sm:px-10 sm:py-28 md:grid-cols-[0.8fr_1.2fr] md:items-end">
        <div id="our-kitchen">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9a5739]">Welcome to Saffron Table</p>
          <h2 className="mt-4 max-w-lg text-4xl font-medium leading-tight tracking-[-0.045em] sm:text-5xl">Comfort food, with a little <span className="font-serif italic text-[#a85b3c]">occasion.</span></h2>
        </div>
        <p className="max-w-xl text-base leading-7 text-[#76695d] md:justify-self-end">
          hello we love: vibrant spices, slow-cooked favorites, and seasonal plates that make every meal feel like a celebration. Whether you’re here for a weeknight dinner or a special occasion, we’re ready to welcome you to our table.
        </p>
      </section>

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

      <section className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-7 px-6 py-20 sm:px-10 sm:py-24 md:flex-row md:items-center">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9a5739]">Come by for a meal</p>
          <h2 className="mt-3 text-3xl font-medium tracking-[-0.04em] sm:text-4xl">There’s always room at our table.</h2>
          <p className="mt-3 text-sm text-[#76695d]">18 Garden Lane, Your City · Open daily, 11:30 am–10:00 pm</p>
        </div>
        <a href="/contact" className="rounded-full bg-[#7b2f21] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#9a452d]">Plan your visit <span aria-hidden="true">↗</span></a>
      </section>
      <Footer />
    </main>
  );
}

