const categories = [
  { title: "Laufen", text: "Laufschuhe für Strasse und Bahn." },
  { title: "Trail", text: "Schuhe mit Grip für unwegsames Gelände." },
  { title: "Training", text: "Stabile Schuhe für das Studio." },
  { title: "Tennis", text: "Schuhe für den Platz." },
];

export default function Categories() {
  return (
    <section id="kategorien" className="mx-auto max-w-5xl px-6 py-16">
      <h2 className="text-3xl font-bold">Kategorien</h2>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((c) => (
          <article key={c.title} className="rounded-2xl bg-white p-6 shadow-sm">
            <h3 className="text-lg font-semibold">{c.title}</h3>
            <p className="mt-2 text-sm text-muted">{c.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
