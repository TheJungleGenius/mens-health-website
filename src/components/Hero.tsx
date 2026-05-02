export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 pt-24 pb-32 md:pt-36 md:pb-44">
        <p className="fade-up text-xs uppercase tracking-[0.3em] text-accent mb-6">
          Adelaide · Kensington Park
        </p>
        <h1 className="fade-up font-display text-5xl md:text-7xl leading-[1.05] max-w-3xl">
          Men's health, <em className="text-accent not-italic">handled with care.</em>
        </h1>
        <p className="fade-up mt-8 text-lg text-ink/70 max-w-xl">
          Confidential consultations and evidence-based treatment, led by Dr Ivan Hoh.
        </p>
        <div className="fade-up mt-10 flex gap-4">
          <a
            href="#contact"
            className="bg-ink text-bone px-6 py-3 rounded-full hover:bg-accent hover:text-ink transition"
          >
            Book a consultation
          </a>
          <a
            href="#services"
            className="px-6 py-3 rounded-full border border-ink/20 hover:border-ink transition"
          >
            What we treat
          </a>
        </div>
      </div>
      <div
        aria-hidden
        className="absolute -right-40 -top-40 w-[600px] h-[600px] rounded-full bg-accent/15 blur-3xl"
      />
    </section>
  );
}
