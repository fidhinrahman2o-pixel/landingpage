export default function Footer() {
  return (
    <footer className="border-t border-[#e9ddcd] bg-[#f3eadc]">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-10 text-sm text-[#6e6257] sm:flex-row sm:items-center sm:justify-between sm:px-10">
        <div>
          <p className="font-semibold text-[#42271c]">Saffron Table</p>
          <p className="mt-1">Seasonal plates, warm welcomes.</p>
        </div>
        <div className="space-y-1 sm:text-right">
          <p>18 Garden Lane, Your City</p>
          <p><a className="hover:text-[#7b2f21]" href="tel:+15550142000">+1 (555) 014-2000</a> · <a className="hover:text-[#7b2f21]" href="mailto:hello@saffrontable.example">hello@saffrontable.example</a></p>
        </div>
        <a className="hover:text-[#7b2f21]" href="#top">Back to top ↑</a>
      </div>
      <div className="border-t border-[#e9ddcd] px-5 py-4 text-center text-xs text-[#8a7c6f]">© 2025 Saffron Table. Replace sample address and contact details before publishing.</div>
    </footer>
  );
}
