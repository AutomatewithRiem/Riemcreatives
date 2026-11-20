import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { carouselProjects } from '@/data/carousel-projects'
import { A11Y_EVENT, motionReduced } from '@/lib/a11y'

/** One rotating collection, with the complete static grid always available below. */
export default function ProjectSpinner({ onChoose }: { onChoose: (href: string) => void }) {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [interacting, setInteracting] = useState(false)
  const [focused, setFocused] = useState(false)
  const [reduced, setReduced] = useState(false)
  const count = carouselProjects.length
  const stageRef = useRef<HTMLDivElement>(null)
  const positionRef = useRef(0)
  const activeRef = useRef(0)
  const paintPosition = useCallback((position: number) => {
    positionRef.current = (position + count) % count
    const cards = stageRef.current?.querySelectorAll<HTMLButtonElement>('.project-spinner__card')
    cards?.forEach((card, i) => {
      const offset = ((i - positionRef.current + count * 1.5) % count) - count / 2
      const visible = Math.abs(offset) < 3
      card.style.setProperty('--spin-angle', `${offset * 45}deg`)
      card.style.opacity = String(Math.max(0, Math.min(1, 3 - Math.abs(offset))))
      card.style.pointerEvents = visible ? 'auto' : 'none'
      card.setAttribute('aria-hidden', String(!visible))
      card.tabIndex = visible ? 0 : -1
    })
    const nextActive = Math.round(positionRef.current) % count
    if (nextActive !== activeRef.current) {
      activeRef.current = nextActive
      setActive(nextActive)
    }
  }, [count])
  useLayoutEffect(() => { paintPosition(positionRef.current) }, [paintPosition])
  useEffect(() => {
    const media = matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setReduced(media.matches || motionReduced())
    sync(); media.addEventListener('change', sync); window.addEventListener(A11Y_EVENT, sync)
    return () => { media.removeEventListener('change', sync); window.removeEventListener(A11Y_EVENT, sync) }
  }, [])
  useEffect(() => {
    if (paused || interacting || focused || reduced) return
    let frame = 0
    let previous = 0
    const tick = (now: number) => {
      // Three seconds per project, without the old stop between transitions.
      if (previous && !document.hidden) paintPosition(positionRef.current + Math.min(now - previous, 64) / 3000)
      previous = now
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [paused, interacting, focused, reduced, paintPosition])
  const step = (direction: number) => paintPosition(Math.round(positionRef.current) + direction)
  return <section className="project-spinner" aria-label="Spinning project carousel" aria-roledescription="carousel">
    <header><h2>Explore my projects</h2><p>Browse the spinning carousel, or scroll down to see every project individually.</p></header>
    <div ref={stageRef} className="project-spinner__stage" onPointerEnter={event => { if (event.pointerType !== 'touch') setInteracting(true) }} onPointerLeave={() => setInteracting(false)} onFocusCapture={() => setFocused(true)} onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false) }}>
      {carouselProjects.map((item, i) => {
        return <button key={item.href} className="project-spinner__card" type="button" data-active={i === active} aria-label={`Open ${item.title}`} onClick={() => onChoose(item.href)}>
          <img src={item.image} alt="" loading="lazy" /><span>{item.title}</span><small>{item.kind}</small>
        </button>
      })}
    </div>
    <div className="project-spinner__controls"><button type="button" onClick={() => step(-1)} aria-label="Previous project">← Previous</button><span>{active + 1} / {count}</span><button type="button" onClick={() => step(1)} aria-label="Next project">Next →</button><button type="button" onClick={() => setPaused(value => !value)} aria-pressed={paused}>{paused ? 'Resume spinning' : 'Pause spinning'}</button></div>
    <p className="project-spinner__current">{carouselProjects[active].title}</p>
  </section>
}
