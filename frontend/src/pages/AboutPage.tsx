const steps = ['Capture or upload a plant leaf.', 'The image is processed by a computer vision model.', 'The AI model evaluates visual patterns.', 'The system returns a prediction.', 'You can compare the prediction with laboratory results.']
const concepts: [string, string][] = [
  ['Artificial Intelligence', 'Computers doing tasks that normally need human thinking, like recognising things in pictures.'],
  ['Machine Learning', 'Instead of writing rules, we let a computer learn patterns from many examples.'],
  ['Computer Vision', 'Teaching computers to understand images.'],
  ['Image Classification', 'Choosing a label for a picture, such as “healthy” or “early blight”.'],
  ['Training dataset', 'The labelled leaf photos the model studied. It can only recognise what it has seen.'],
  ['Confidence score', 'How sure the model is about its top answer. High confidence can still be wrong.'],
  ['Model limitations', 'Poor light, blurry photos, unfamiliar plants or diseases can fool the model.'],
]
export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-8 px-4 py-8">
      <h1 className="font-display text-3xl">About SmartLeaf AI</h1>
      <section><h2 className="mb-3 font-display text-2xl">How it works</h2>
        <ol className="space-y-2">{steps.map((s, i) => <li key={s} className="glass flex gap-3 p-4"><span className="font-bold text-leaf">{i + 1}</span>{s}</li>)}</ol></section>
      <section><h2 className="mb-3 font-display text-2xl">Science concepts</h2>
        <dl className="grid gap-3 sm:grid-cols-2">{concepts.map(([t, d]) => <div key={t} className="glass p-4"><dt className="font-medium text-mint">{t}</dt><dd className="text-sage">{d}</dd></div>)}</dl></section>
      <section className="glass p-5"><h2 className="mb-2 font-display text-2xl">Why SmartLeaf AI matters</h2>
        <p className="text-sage">Spotting a plant problem early can help farmers, gardeners and researchers decide what to check, test or treat sooner. SmartLeaf AI is a first look, not a replacement for agricultural experts or laboratory testing, which is why the Lab Verification page lets us measure how well the AI agrees with real lab results.</p></section>
    </div>
  )
}
