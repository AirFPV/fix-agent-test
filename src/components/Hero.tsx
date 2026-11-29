export default function Hero() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-20">
      <p className="text-sm font-semibold uppercase tracking-widest text-accent">Swiss Engineering</p>
      <h1 className="mt-4 text-5xl font-extrabold leading-tight">Laufen wie auf Wolken.</h1>
      <p className="mt-6 max-w-2xl text-lg text-muted">
        On entwickelt in Zürich Laufschuhe mit patentierter Dämpfungstechnologie, die beim Aufprall aktiviert wird.
      </p>
      <a href="#kategorien" className="mt-8 inline-block rounded-full bg-ink px-6 py-3 text-sm font-semibold text-paper hover:bg-accent">
        Kategorien ansehen
      </a>
    </section>
  );
}
