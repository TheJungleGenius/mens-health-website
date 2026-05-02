export default function Nav() {
  const links = [
    ["Services", "#services"],
    ["About", "#about"],
    ["Contact", "#contact"],
  ];
  return (
    <header className="sticky top-0 z-40 backdrop-blur bg-bone/70 border-b border-ink/5">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#" className="font-display text-xl tracking-tight">
          Hoh <span className="text-accent">·</span> Men's Health
        </a>
        <nav className="hidden md:flex gap-8 text-sm text-ink/70">
          {links.map(([label, href]) => (
            <a key={href} href={href} className="hover:text-ink transition">
              {label}
            </a>
          ))}
        </nav>
        <a
          href="#contact"
          className="text-sm bg-ink text-bone px-4 py-2 rounded-full hover:bg-accent hover:text-ink transition"
        >
          Enquire
        </a>
      </div>
    </header>
  );
}
