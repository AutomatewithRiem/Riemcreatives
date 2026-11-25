import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ArrowUpRight, Play, MagnifyingGlass, X } from '@phosphor-icons/react'
import { videoProjects, type VideoProject } from '@/data/video-projects'

function durationLabel(seconds: number) {
  const rounded = Math.round(seconds)
  return `${Math.floor(rounded / 60)}:${String(rounded % 60).padStart(2, '0')}`
}

function videoMeta(video: VideoProject) {
  const format = video.width && video.height
    ? video.width > video.height ? 'Landscape' : video.width < video.height ? 'Portrait' : 'Square'
    : 'MP4'
  return [video.collection, format, video.duration ? durationLabel(video.duration) : null].filter(Boolean).join(' · ')
}

function VideoViewer({ videos, initialId, onClose }: { videos: VideoProject[]; initialId: string; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const player = useRef<HTMLVideoElement>(null)
  const [index, setIndex] = useState(() => Math.max(0, videos.findIndex(video => video.id === initialId)))
  const [failedId, setFailedId] = useState<string | null>(null)
  const video = videos[index]

  useEffect(() => {
    dialog.current?.showModal()
  }, [])

  useEffect(() => {
    const element = player.current
    // A user opens the viewer; native controls remain available if autoplay is blocked.
    void element?.play().catch(() => {})
    return () => element?.pause()
  }, [video.id])

  return (
    <dialog ref={dialog} className="video-viewer" aria-labelledby="video-viewer-title" onClose={onClose} data-lenis-prevent
      onClick={event => {
        if (event.target !== event.currentTarget) return
        const rect = event.currentTarget.getBoundingClientRect()
        if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.current?.close()
      }}>
      <header className="video-viewer__head">
        <div><h2 id="video-viewer-title">{video.title}</h2><p>{videoMeta(video)}</p></div>
        <button type="button" onClick={() => dialog.current?.close()} aria-label="Close video preview" autoFocus><X size={22} /></button>
      </header>
      <div className="video-viewer__player">
        <video ref={player} key={video.id} src={video.src} poster={video.poster} aria-label={video.title} controls autoPlay playsInline preload="metadata" onError={() => setFailedId(video.id)} />
      </div>
      {failedId === video.id && <p className="video-viewer__error" role="alert">This video couldn’t load. Please try again.</p>}
      <footer className="video-viewer__footer">
        <div className="video-viewer__navigation">
          <button type="button" onClick={() => setIndex(value => value - 1)} disabled={index === 0} aria-label="Previous video"><ArrowLeft size={20} /></button>
          <span aria-live="polite">{index + 1} / {videos.length}</span>
          <button type="button" onClick={() => setIndex(value => value + 1)} disabled={index === videos.length - 1} aria-label="Next video"><ArrowRight size={20} /></button>
        </div>
        {video.driveFileId && <a href={`https://drive.google.com/file/d/${video.driveFileId}/view`} target="_blank" rel="noreferrer">Open in Google Drive <ArrowUpRight size={18} /></a>}
      </footer>
    </dialog>
  )
}

export default function AIVideoProjects() {
  const [query, setQuery] = useState('')
  const [collection, setCollection] = useState('All videos')
  const [sort, setSort] = useState('newest')
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const collections = [...new Set(videoProjects.map(video => video.collection).filter((value): value is string => !!value))]
  const normalizedQuery = query.trim().toLocaleLowerCase()
  const filtered = videoProjects.filter(video =>
    (collection === 'All videos' || video.collection === collection) &&
    `${video.title} ${video.filename} ${video.collection ?? ''}`.toLocaleLowerCase().includes(normalizedQuery),
  ).sort((a, b) => sort === 'az' ? a.title.localeCompare(b.title) : sort === 'za' ? b.title.localeCompare(a.title) : Date.parse(b.modifiedAt) - Date.parse(a.modifiedAt))

  return (
    <section className="video-projects" aria-labelledby="video-projects-title">
      <Link className="video-library__back" to="/"><ArrowLeft size={17} /> Back to home</Link>
      <header className="video-projects__head">
        <p className="resume-kicker">From first frame to final edit</p>
        <h1 id="video-projects-title">AI Video Projects</h1>
        <p className="video-library__description">Explore my AI video work. Choose a project to watch the full video.</p>
      </header>
      <form className="video-library__filters" role="search" onSubmit={event => event.preventDefault()}>
        <label className="video-library__search">
          <span className="sr-only">Search videos</span><MagnifyingGlass size={19} aria-hidden="true" />
          <input type="search" placeholder="Search by video title…" value={query} onChange={event => setQuery(event.target.value)} autoComplete="off" />
        </label>
        {collections.length > 1 && <fieldset className="video-library__collections">
          <legend className="sr-only">Video collection</legend>
          {['All videos', ...collections].map(value => <button key={value} type="button" aria-pressed={collection === value} onClick={() => setCollection(value)}>{value}</button>)}
        </fieldset>}
        <label className="video-library__sort"><span className="sr-only">Sort videos</span>
          <select value={sort} onChange={event => setSort(event.target.value)}><option value="newest">Newest first</option><option value="az">Title: A–Z</option><option value="za">Title: Z–A</option></select>
        </label>
      </form>
      {videoProjects.length > 0 && <>
        <p className="video-library__count" role="status">{filtered.length === videoProjects.length ? `${filtered.length} videos` : `${filtered.length} of ${videoProjects.length} videos`}</p>
        <ul className="video-library__grid">
          {filtered.map((video, index) => <li key={video.id} className="video-library__item">
            <article className="video-card">
              <button type="button" className="video-card__preview" aria-label={`Preview ${video.title}`} onClick={() => setSelectedId(video.id)}>
                {video.poster && <img src={video.poster} alt="" loading="lazy" decoding="async" />}
                <span className="video-card__play"><Play size={25} weight="fill" aria-hidden="true" /></span>
                {video.duration && <span className="video-card__duration">{durationLabel(video.duration)}</span>}
              </button>
              <div className="video-card__body">
                <h2>{video.title}</h2><p>{videoMeta(video)}</p>
                <button type="button" className="video-card__watch" onClick={() => setSelectedId(video.id)} aria-label={`Watch ${video.title}`}>Watch video <Play size={15} weight="fill" aria-hidden="true" /></button>
              </div>
            </article>
            <aside className="video-library__note" aria-hidden="true"><b>{String(index + 1).padStart(2, '0')}</b><span>Watch<br />the video</span></aside>
          </li>)}
        </ul>
        {!filtered.length && <div className="video-library__empty"><h2>No videos found</h2><p>Try another title or clear your filters.</p><button type="button" onClick={() => { setQuery(''); setCollection('All videos') }}>Clear filters</button></div>}
      </>}
      {selectedId && <VideoViewer videos={filtered} initialId={selectedId} onClose={() => setSelectedId(null)} />}
    </section>
  )
}
