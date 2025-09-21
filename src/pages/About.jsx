export default function About() {
  return (
    <main className="px-6 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold">About</h1>
      </div>

      <section className="max-w-3xl mx-auto mb-12">
        <h2 className="text-2xl font-semibold mb-4">Artist Statement</h2>
        <p className="mb-3">
          The main concern within my work is the sky and how it can be seen as a metaphor for humanity’s shared history.
        </p>
        <p>
          I recreate historical skies using astronomical software, mapping the heavens as they appeared during moments of change.
        </p>
      </section>

      <section className="max-w-3xl mx-auto">
        <h2 className="text-2xl font-semibold mb-4">Exhibitions</h2>
        <ul className="list-disc list-inside space-y-2">
          <li>2023 – Skyscapes: Northampton Museum & Art Gallery</li>
          <li>2022 – Graduate Showcase: University of Northampton</li>
        </ul>
      </section>
    </main>
  );
}
