export default function About() {
  return (
    <section id="about" className="py-28">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-accent mb-6">
            About
          </p>
          <h2 className="font-display text-4xl md:text-5xl leading-tight">
            Dr Ivan Hoh
          </h2>
          <p className="mt-6 text-ink/70 leading-relaxed">
            Dr Hoh has built his practice around a simple idea: men deserve
            healthcare that is direct, considered, and free of judgement. Every
            consultation is private, every plan is built around the person in
            front of him.
          </p>
          <p className="mt-4 text-ink/70 leading-relaxed">
            No upselling. No noise. Just the right care, done well.
          </p>
        </div>
        <div className="relative">
          <div className="aspect-[4/5] rounded-2xl bg-gradient-to-br from-ink/90 to-ink/60 flex items-end p-8">
            <div>
              <p className="font-display text-3xl text-bone">Ivan Hoh</p>
              <p className="text-bone/60 text-sm mt-1">Founder · Lead Clinician</p>
            </div>
          </div>
          <div className="absolute -z-10 -inset-6 bg-accent/20 rounded-2xl blur-2xl" />
        </div>
      </div>
    </section>
  );
}
