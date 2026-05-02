const services = [
  {
    title: "Hormonal Health",
    body: "Testosterone assessment, energy, mood and recovery support.",
  },
  {
    title: "Sexual Health",
    body: "Discreet care for performance, function and confidence.",
  },
  {
    title: "Preventive Screening",
    body: "Bloodwork, cardiovascular and metabolic health reviews.",
  },
  {
    title: "Weight & Metabolism",
    body: "Tailored programs for sustainable, measurable change.",
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-ink text-bone py-28">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-end justify-between mb-16">
          <h2 className="font-display text-4xl md:text-5xl max-w-md">
            Focused care, four pillars.
          </h2>
          <p className="hidden md:block text-bone/60 max-w-sm">
            Every plan starts with a one-to-one consultation with Dr Hoh.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-bone/10">
          {services.map((s, i) => (
            <div key={s.title} className="bg-ink p-8 hover:bg-bone/5 transition">
              <span className="text-accent text-sm font-mono">
                0{i + 1}
              </span>
              <h3 className="font-display text-2xl mt-4">{s.title}</h3>
              <p className="text-bone/60 mt-3 text-sm leading-relaxed">{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
