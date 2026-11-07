import { useEffect, useState } from 'react'
import { FaSpotify } from 'react-icons/fa'
import type { Track } from '../../api/now-playing'

const rtf = new Intl.RelativeTimeFormat('pt-BR', { numeric: 'auto' })

function ago(iso: string) {
  const min = Math.round((Date.parse(iso) - Date.now()) / 60_000)
  if (min > -60) return rtf.format(min, 'minute')
  if (min > -1440) return rtf.format(Math.round(min / 60), 'hour')
  return rtf.format(Math.round(min / 1440), 'day')
}

export default function SpotifyCard() {
  // undefined = carregando, null = nada pra mostrar
  const [track, setTrack] = useState<Track | null>()

  useEffect(() => {
    const load = () =>
      fetch('/api/now-playing')
        .then((r) => r.json())
        .then(setTrack, () => setTrack(null))
    load()
    const id = setInterval(load, 30_000)
    return () => clearInterval(id)
  }, [])

  if (track === null) return null

  return (
    <div className="border-t border-line pt-4">
      {track === undefined ? (
        <div className="h-12 animate-pulse rounded-md bg-muted" />
      ) : (
        <a
          href={track.url}
          target="_blank"
          rel="noreferrer"
          data-playing={track.isPlaying}
          className="group flex items-center gap-8"
        >
          <div className="relative size-12 shrink-0">
            <div className="vinyl absolute inset-0.5 rounded-full">
              <img src={track.cover} alt="" className="absolute inset-[34%] size-[32%] rounded-full" />
            </div>
            <img
              src={track.cover}
              alt={`Capa de ${track.title}`}
              className="relative size-12 rounded-md object-cover shadow-md ring-1 ring-line"
            />
          </div>

          <div className="flex min-w-0 flex-1 flex-col">
            <span className="flex items-center gap-1.5 font-mono text-[11px] text-subtle">
              {track.isPlaying ? <Bars /> : <FaSpotify aria-hidden className="size-3" />}
              {track.isPlaying ? 'ouvindo agora' : track.playedAt ? `ouvi ${ago(track.playedAt)}` : 'pausado'}
            </span>
            <span className="truncate text-sm font-medium">{track.title}</span>
            <span className="truncate text-[13px] text-body">{track.artist}</span>
          </div>
        </a>
      )}
    </div>
  )
}

function Bars() {
  return (
    <span aria-hidden className="flex h-2.5 items-end gap-[2px]">
      {[0, 1, 2].map((i) => (
        <span key={i} className="eq-bar" style={{ animationDelay: `${i * -0.3}s` }} />
      ))}
    </span>
  )
}
