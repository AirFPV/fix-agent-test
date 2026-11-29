const faqs = [
  { q: "Wo werden On-Schuhe entwickelt?", a: "On entwickelt seine Schuhe in Zürich." },
  { q: "Gibt es On-Schuhe für Damen und Herren?", a: "Ja, On bietet Lauf-, Trail-, Trainings- und Tennisschuhe für Damen und Herren an." },
];

export default function Faq() {
  return (
    <section id="faq" className="mx-auto max-w-3xl px-6 py-16">
      <h2 className="text-3xl font-bold">Häufige Fragen</h2>
      <div className="mt-8 divide-y divide-black/10">
        {faqs.map((f) => (
          <div key={f.q} className="py-5">
            <h3 className="font-semibold">{f.q}</h3>
            <p className="mt-2 text-muted">{f.a}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
