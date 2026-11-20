import { FilmSlate } from '@/components/slab'

/** Decorative artwork until Riem adds the first video; never a play control. */
export default function AIVideoArtwork() {
  return (
    <span className="video-artwork" aria-hidden="true">
      <FilmSlate weight="duotone" />
    </span>
  )
}
