export default function Navbar() {
  return (
    <header className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-5 py-5 sm:px-10">
      <a href="/" className="flex shrink-0 items-center gap-2.5" aria-label="Saffron Table home">
        <span className="grid size-10 place-items-center rounded-full bg-[#7b2f21] text-xl text-[#fff8ed]">✳</span>
        <span className="text-lg font-semibold tracking-tight text-[#42271c]">Saffron Table</span>
      </a>
      <nav className="flex items-center gap-3 text-xs text-[#6e6257] sm:gap-7 sm:text-sm" aria-label="Main navigation">
        <a className="transition hover:text-[#9a452d]" href="/">Home</a>
        <a className="transition hover:text-[#9a452d]" href="/about">About</a>
        <a className="transition hover:text-[#9a452d]" href="/contact">Contact</a>
      </nav>
      <a href="/contact" className="hidden rounded-full bg-[#7b2f21] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#9a452d] sm:inline-flex">
        Book a table <span className="ml-2" aria-hidden="true">↗</span>
      </a>
    </header>
  );
}
