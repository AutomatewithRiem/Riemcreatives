import type React from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowUpRight,
  FolderOpen,
  FilmSlate,
  User,
  FlowArrow,
  Medal,
  Stack,
  Quotes,
  FunnelSimple,
  Gear,
  AddressBook,
  Globe,
  AppWindow,
} from '@/components/slab'

import { videoBlueprint } from '@/data/video-blueprint'
import AIVideoArtwork from './AIVideoArtwork'

/**
 * Home's showcase: one card per rail view, each an index of what that view
 * holds, each built from content the portfolio already ships. Every card is
 * a link. Nothing here invents a fact - the funnels, the tools, the clients
 * and the credentials are the same records the views render in full.
 *
 * Motion is transform-only on a clipped inner track, so a card never adds
 * height and Home stays a single viewport.
 */


const OFFERS = [
  { Icon: FunnelSimple, title: 'HighLevel CRM', note: 'Pipelines & lead management' },
  { Icon: Gear, title: 'Workflow automation', note: 'Follow-up & booking journeys' },
  { Icon: AddressBook, title: 'App integrations', note: 'Zapier · Make · n8n' },
  { Icon: Globe, title: 'Funnels & websites', note: 'Lead capture & calendars' },
  { Icon: AppWindow, title: 'A2P assistance', note: 'HighLevel setup support' },
] as const

const CLIENTS = [
  { name: 'AI Image/Video Ads Generation', role: 'Creative content for sales', work: 'Ads designed to capture attention and turn interest into sales.' },
  { name: 'Funnel Design', role: '1 year of experience', work: 'Funnels · Landing pages · Lead capture' },
  { name: 'HighLevel CRM & Automation', role: '6 months of experience', work: 'CRM systems · Workflows · AI automation' },
  { name: 'Amazon product research', role: 'Private client work', work: 'Research · Ecommerce · Operations' },
  { name: 'Virtual assistance', role: 'Three years of experience', work: 'Remote support · Business processes' },
  { name: 'Ryan Otwell', role: 'Professional reference', work: 'First Amazon / VA role · One year' },
  { name: 'Sigal Lechno', role: 'Professional reference', work: 'slechno21@gmail.com' },
  { name: 'Roger', role: 'Professional reference', work: 'rmuscarello@marketfinds365.com' },
]


function CardHead({
  Icon,
  title,
  desc,
}: {
  Icon: typeof FolderOpen
  title: string
  desc: string
}) {
  return (
    <header className="bento__head">
      <span className="bento__label">
        <span className="bento__icon">
          <Icon size={20} weight="fill" aria-hidden="true" />
        </span>
        <h3 className="bento__title">{title}</h3>
      </span>
      <p className="bento__desc">{desc}</p>
      <ArrowUpRight size={15} weight="bold" aria-hidden="true" className="bento__arrow" />
    </header>
  )
}

export default function HomeBento() {
  return (
    <nav className="bento" aria-label="Explore the portfolio">
      <Link to="/ai-video-projects" className="bento__card bento__card--projects bento__card--video">
        <CardHead Icon={FilmSlate} title="AI Video Projects" desc="AI-created advertisements, from concept to final cut." />
        <div className="bento__media video-teaser">
          <AIVideoArtwork />
        </div>
      </Link>

      {/* About: one human-and-technology portrait. */}
      <Link to="/about" className="bento__card bento__card--about">
        <CardHead Icon={User} title="About" desc="I turn everyday tasks into connected workflows." />
        <div className="bento__media bento__portrait" aria-hidden="true">
          <img src="/riem-portrait-tech.png" alt="" loading="lazy" decoding="async" />
        </div>
      </Link>

      <Link to="/ai-video-blueprint" className="bento__card bento__card--ai bento__card--blueprint">
        <CardHead Icon={FlowArrow} title="AI Video Blueprint" desc="From first idea to final edit." />
        <ol className="bento__media blueprint-mini">
          {videoBlueprint.map((step, i) => (
            <li key={step.title}><span aria-hidden="true">{i + 1}</span><b>{step.title}</b></li>
          ))}
        </ol>
      </Link>

      {/* Credentials: the badge that matters, on its plate. */}
      <Link to="/about" className="bento__card bento__card--creds">
        <CardHead Icon={Medal} title="Experience" desc="Funnel design, HighLevel CRM, AI Automation & AI Image/Video Ads Generation." />
        <div className="bento__media bento__badge" aria-hidden="true">
          <span className="bento__badge-ring">
            <img src="/experience-mark.svg" alt="" width={72} height={72} />
          </span>
          <span className="bento__badge-tag">
            <Medal size={14} weight="fill" />
            1 year in funnel design
          </span>
        </div>
      </Link>

      {/* Services: the five offers as a compact index. */}
      <Link to="/services" className="bento__card bento__card--services">
        <CardHead Icon={Stack} title="Services" desc="Practical systems for your business." />
        <ul className="bento__media bento__offers" role="list">
          {OFFERS.map(({ Icon, title, note }, i) => (
            <li key={title} className="bento__offer" style={{ '--i': i } as React.CSSProperties}>
              <span className="bento__offer-tile">
                <Icon size={15} weight="duotone" aria-hidden="true" />
              </span>
              <span className="bento__offer-text">
                <span className="bento__offer-title">{title}</span>
                <span className="bento__offer-note">{note}</span>
              </span>
              <span className="bento__offer-num" aria-hidden="true">
                0{i + 1}
              </span>
            </li>
          ))}
        </ul>
      </Link>

      {/* Testimonials: client cards drifting up a clipped column. */}
      <Link to="/testimonials" className="bento__card bento__card--quotes">
        <CardHead Icon={Quotes} title="Background" desc="My approach to HighLevel CRM, AI Automation & AI Image/Video Ads Generation." />
        <div className="bento__media bento__reviews" aria-hidden="true">
          <div className="bento__reviews-track">
            {[...CLIENTS, ...CLIENTS].map((c, i) => (
              <span key={i} className="bento__review">
                <span className="bento__review-top">
                  <Quotes size={14} weight="fill" />
                  <b>{c.name}</b>
                </span>
                <span className="bento__review-role">{c.role}</span>
                <span className="bento__review-work">{c.work}</span>
              </span>
            ))}
          </div>
        </div>
      </Link>
    </nav>
  )
}
