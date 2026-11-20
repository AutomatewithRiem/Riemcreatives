import { videoBlueprint } from '@/data/video-blueprint'

export default function AIVideoBlueprint() {
  return (
    <section className="video-projects video-blueprint" aria-labelledby="blueprint-title">
      <header className="video-projects__head">
        <h1 id="blueprint-title">AI Video Blueprint</h1>
        <p>From the first idea to an ad designed to turn attention into action.</p>
      </header>
      <ol className="blueprint-flow">
        {videoBlueprint.map((step, i) => (
          <li key={step.title}>
            <span className="blueprint-flow__number" aria-hidden="true">{i + 1}</span>
            <div><h2>{step.title}</h2><p>{step.description}</p></div>
          </li>
        ))}
      </ol>
    </section>
  )
}
