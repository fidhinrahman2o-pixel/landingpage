"use client";

import { useEffect, useRef } from "react";

const dishes = [
  {
    name: "Saffron Butter Chicken",
    description: "Creamy tomato curry, fragrant spices, fresh coriander.",
    price: "$18",
    tag: "Guest favorite",
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Garden Paneer Tikka",
    description: "Charred paneer, peppers, mint chutney, warm naan.",
    price: "$16",
    tag: "Vegetarian",
    image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Slow-Cooked Lamb Curry",
    description: "Tender lamb, toasted spices, ginger, basmati rice.",
    price: "$21",
    tag: "Slow cooked",
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Crispy Samosa Plate",
    description: "Golden pastry, spiced potato, tamarind and mint dips.",
    price: "$9",
    tag: "To share",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Mango Kulfi",
    description: "Traditional frozen dessert with pistachio and mango.",
    price: "$7",
    tag: "Sweet finish",
    image: "https://images.unsplash.com/photo-1488900128323-21503983a07e?auto=format&fit=crop&w=900&q=85",
  },
];

export default function ProductCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);

  function move(direction: -1 | 1) {
    const track = trackRef.current;
    if (!track) return;

    const card = track.querySelector<HTMLElement>("[data-product-card]");
    const distance = card ? card.offsetWidth + 16 : track.clientWidth * 0.85;
    const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 8;

    if (direction === 1 && atEnd) {
      track.scrollTo({ left: 0, behavior: "smooth" });
    } else {
      track.scrollBy({ left: direction * distance, behavior: "smooth" });
    }
  }

  useEffect(() => {
    const timer = window.setInterval(() => move(1), 4500);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="border-y border-[#eee3d4] bg-[#f5eddf] py-16 sm:py-20" aria-label="Menu favorites">
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <div className="mb-8 flex items-end justify-between gap-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9a5739]">A few favorites</p>
            <h2 className="mt-3 text-3xl font-medium tracking-[-0.04em] sm:text-4xl">Good things from our kitchen</h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-[#76695d]">Take a look at a few dishes our guests love. The menu changes with the season.</p>
          </div>
          <div className="flex shrink-0 gap-2">
            <button type="button" onClick={() => move(-1)} aria-label="Previous menu items" className="grid size-10 place-items-center rounded-full border border-[#d8c9b7] bg-[#fffaf2] transition hover:bg-white">←</button>
            <button type="button" onClick={() => move(1)} aria-label="Next menu items" className="grid size-10 place-items-center rounded-full border border-[#d8c9b7] bg-[#fffaf2] transition hover:bg-white">→</button>
          </div>
        </div>

        <div ref={trackRef} className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {dishes.map((dish) => (
            <article key={dish.name} data-product-card className="w-[82%] shrink-0 snap-start overflow-hidden rounded-3xl border border-[#e9ddcd] bg-[#fffaf2] sm:w-[46%] lg:w-[31%]">
              <div role="img" aria-label={dish.name} className="h-52 bg-cover bg-center" style={{ backgroundImage: `url('${dish.image}')` }} />
              <div className="p-5 sm:p-6">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="inline-block rounded-full bg-[#f1dfce] px-3 py-1 text-[11px] font-medium text-[#8b422e]">{dish.tag}</span>
                    <h3 className="mt-3 text-lg font-semibold tracking-tight">{dish.name}</h3>
                  </div>
                  <span className="pt-1 text-sm font-semibold text-[#7b2f21]">{dish.price}</span>
                </div>
                <p className="mt-2 text-sm leading-6 text-[#76695d]">{dish.description}</p>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-2 text-xs text-[#8a7c6f]">Menu and prices are sample content. Please replace them with your restaurant’s details.</p>
      </div>
    </section>
  );
}
