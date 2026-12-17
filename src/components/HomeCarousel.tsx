"use client";

import { useEffect, useState } from "react";

const slides = [
  {
    eyebrow: "Cooked slowly, shared generously",
    title: "A little spice. A lot of soul.",
    description: "Come in for the fragrant curries, stay for one more story around the table.",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=1800&q=85",
    alt: "A colorful Indian thali with rice, curry, and fresh sides",
  },
  {
    eyebrow: "Gather around",
    title: "Your seat is waiting.",
    description: "Make an ordinary evening feel special with warm hospitality and food made to share.",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1800&q=85",
    alt: "Warmly lit restaurant dining room ready for guests",
  },
  {
    eyebrow: "Fresh from our kitchen",
    title: "Made with care, every day.",
    description: "Seasonal ingredients, time-honored recipes, and a fresh pot on the stove.",
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1800&q=85",
    alt: "Freshly prepared meal with herbs and colorful ingredients",
  },
];

export default function HomeCarousel() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % slides.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, []);

  const showSlide = (index: number) => {
    setActive((index + slides.length) % slides.length);
  };

  const slide = slides[active];

  return (
    <section aria-label="Restaurant highlights" className="relative isolate flex min-h-[580px] items-end overflow-hidden bg-[#2b211a] sm:min-h-[660px]">
      <div
        key={slide.image}
        role="img"
        aria-label={slide.alt}
        className="absolute inset-0 -z-20 animate-[carouselFade_700ms_ease-out] bg-cover bg-center"
        style={{ backgroundImage: `url('${slide.image}')` }}
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#201811]/85 via-[#201811]/55 to-[#201811]/15" />
      <div className="mx-auto w-full max-w-7xl px-6 pb-16 pt-28 text-white sm:px-10 sm:pb-20">
        <div className="max-w-2xl">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-[#f4c78e]">{slide.eyebrow}</p>
          <h1 className="text-5xl font-medium leading-[1.05] tracking-[-0.05em] sm:text-7xl">{slide.title}</h1>
          <p className="mt-6 max-w-lg text-base leading-7 text-white/85 sm:text-lg">{slide.description}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="/contact" className="rounded-full bg-[#c45e3d] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#a9492f]">Reserve a table <span aria-hidden="true">↗</span></a>
            <a href="#our-kitchen" className="rounded-full border border-white/50 bg-white/10 px-7 py-4 text-sm font-medium text-white backdrop-blur-sm transition hover:bg-white/20">Discover our story</a>
          </div>
        </div>
        <div className="mt-12 flex items-center justify-between border-t border-white/30 pt-5">
          <p className="text-xs tracking-wide text-white/75">{String(active + 1).padStart(2, "0")} <span className="mx-2">/</span> {String(slides.length).padStart(2, "0")}</p>
          <div className="flex items-center gap-2" aria-label="Carousel controls">
            {slides.map((item, index) => (
              <button key={item.title} type="button" onClick={() => showSlide(index)} aria-label={`Show slide ${index + 1}`} aria-current={index === active ? "true" : undefined} className={`h-2 rounded-full transition-all ${index === active ? "w-8 bg-white" : "w-2 bg-white/55 hover:bg-white"}`} />
            ))}
            <button type="button" onClick={() => showSlide(active - 1)} aria-label="Previous slide" className="ml-4 grid size-10 place-items-center rounded-full border border-white/50 transition hover:bg-white/15">←</button>
            <button type="button" onClick={() => showSlide(active + 1)} aria-label="Next slide" className="grid size-10 place-items-center rounded-full border border-white/50 transition hover:bg-white/15">→</button>
          </div>
        </div>
      </div>
    </section>
  );
}
