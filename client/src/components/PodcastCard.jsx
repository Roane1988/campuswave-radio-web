import { CalendarDays, Clock3, Pause, Play } from 'lucide-react'
import { formatDate } from '../lib/format'

export default function PodcastCard({
  podcast,
  onPlay,
  isActive = false,
  isPlaying = false,
}) {
  return (
    <article
      className={`group flex h-full flex-col overflow-hidden rounded-3xl border bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl ${
        isActive
          ? 'border-amber-400 ring-2 ring-amber-400/30'
          : 'border-slate-200 hover:border-amber-300'
      }`}
    >
      <div className="relative h-56 overflow-hidden bg-slate-200">
        <img
          src={podcast.image}
          alt={podcast.title}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-blue-950/80 via-blue-950/10 to-transparent" />
        <span className="absolute left-4 top-4 rounded-full bg-blue-950/85 px-3 py-1 text-[10px] font-extrabold uppercase tracking-widest text-amber-300 backdrop-blur">
          Episode {podcast.episode}
        </span>
        <button
          type="button"
          onClick={() => onPlay(podcast)}
          aria-label={`${isActive && isPlaying ? 'Pause' : 'Play'} ${podcast.title}`}
          className="absolute bottom-4 right-4 grid h-12 w-12 place-items-center rounded-full bg-amber-400 text-blue-950 shadow-lg shadow-blue-950/30 transition hover:scale-105 hover:bg-amber-300"
        >
          {isActive && isPlaying ? (
            <Pause className="h-5 w-5 fill-current" />
          ) : (
            <Play className="h-5 w-5 fill-current" />
          )}
        </button>
        <div className="absolute bottom-5 left-4 flex items-center gap-2 text-xs font-bold text-white">
          <Clock3 className="h-4 w-4 text-amber-300" />
          {podcast.duration}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-xl font-bold leading-snug tracking-tight text-blue-950">
          {podcast.title}
        </h3>
        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-slate-600">
          {podcast.description}
        </p>

        <div className="mt-auto flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
          <div className="flex min-w-0 items-center gap-2">
            <img
              src={podcast.hostImage}
              alt={podcast.host}
              className="h-9 w-9 shrink-0 rounded-full object-cover ring-1 ring-slate-200"
              loading="lazy"
            />
            <div className="min-w-0">
              <p className="truncate text-xs font-bold text-slate-700">{podcast.host}</p>
              <p className="flex items-center gap-1 text-[11px] text-slate-400">
                <CalendarDays className="h-3 w-3" />
                {formatDate(podcast.date)}
              </p>
            </div>
          </div>
          <span
            className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider ${
              isActive
                ? 'bg-amber-100 text-amber-700'
                : 'bg-slate-100 text-slate-500'
            }`}
          >
            {isActive ? (isPlaying ? 'Playing' : 'Paused') : 'U-Podcast'}
          </span>
        </div>
      </div>
    </article>
  )
}
