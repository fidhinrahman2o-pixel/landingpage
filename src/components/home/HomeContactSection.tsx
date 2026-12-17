import ContactForm from "../ContactForm";

export default function HomeContactSection() {
  return (
    <section className="mx-auto grid max-w-7xl gap-8 px-6 py-20 sm:px-10 sm:py-24 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9a5739]">Questions or reservations</p>
        <h2 className="mt-3 text-3xl font-medium tracking-[-0.04em] sm:text-4xl">We’d love to hear from you.</h2>
        <p className="mt-4 max-w-md text-sm leading-6 text-[#76695d]">Leave your name and phone number and our team will get back to you.</p>
      </div>
      <ContactForm />
    </section>
  );
}
