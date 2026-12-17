import ContactForm from "../../src/components/ContactForm";
import Footer from "../../src/components/Footer";
import Navbar from "../../src/components/Navbar";

export default function ContactPage() {
  return (
    <main id="top" className="min-h-screen bg-[#fffaf2] text-[#42271c]">
      <Navbar />
      <section className="mx-auto max-w-7xl px-6 pb-20 pt-14 sm:px-10 sm:pb-28 sm:pt-20">
        <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#e9ddcd] bg-white/70 px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] text-[#765c49]"><span className="size-2 rounded-full bg-[#bd7650]" /> Contact & reservations</p>
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <h1 className="max-w-xl text-5xl font-medium leading-[1.05] tracking-[-0.055em] sm:text-6xl">Let’s get you a <span className="font-serif italic text-[#a85b3c]">table.</span></h1>
            <p className="mt-6 max-w-lg text-lg leading-8 text-[#76695d]">For a reservation, a question, or a special gathering, send us a note or get in touch directly. We’d love to hear from you.</p>
            <div className="mt-10 space-y-7">
              <div><p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9a5739]">Find us</p><p className="mt-2 text-sm leading-6 text-[#5f5146]">18 Garden Lane<br />Your City, ST 00000</p></div>
              <div><p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9a5739]">Call or email</p><p className="mt-2 text-sm leading-6 text-[#5f5146]"><a className="hover:text-[#7b2f21]" href="tel:+15550142000">+1 (555) 014-2000</a><br /><a className="hover:text-[#7b2f21]" href="mailto:hello@saffrontable.example">hello@saffrontable.example</a></p></div>
              <div><p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9a5739]">Opening hours</p><p className="mt-2 text-sm leading-6 text-[#5f5146]">Monday–Sunday<br />11:30 am–10:00 pm</p></div>
            </div>
          </div>
          <ContactForm />
        </div>
      </section>
      <Footer />
    </main>
  );
}
