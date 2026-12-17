export default function Navbar() {
  return (
    <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-6 sm:px-10">
      <a href="#top" className="flex items-center gap-2.5" aria-label="Northstar home">
        <span className="grid size-9 place-items-center rounded-xl bg-[#193d31] text-lg text-white">✳</span>
        <span className="text-lg font-semibold tracking-tight">northstar</span>
      </a>
      <nav className="hidden items-center gap-9 text-sm text-[#58645d] md:flex" aria-label="Main navigation">
        <a className="transition hover:text-[#193d31]" href="#features">Product</a>
        <a className="transition hover:text-[#193d31]" href="/about">About</a>
        <a className="transition hover:text-[#193d31]" href="#pricing">Pricing</a>
      </nav>
      <a href="mailto:hello@example.com" className="rounded-full bg-[#193d31] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#285744]">
        Get in touch <span aria-hidden="true">↗</span>
      </a>
    </header>
  );
}
