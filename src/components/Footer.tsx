export default function Footer() {
  return (
    <footer className="bg-ink text-bone/70 py-12">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between gap-6 text-sm">
        <div>
          <p className="font-display text-bone text-lg">Hoh Men's Health</p>
          <p className="mt-1">Suite 2 / 84 Shipsters Rd, Kensington Park SA 5068</p>
        </div>
        <p>© {new Date().getFullYear()} Dr Ivan Hoh. All rights reserved.</p>
      </div>
    </footer>
  );
}
