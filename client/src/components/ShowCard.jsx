import { Clock, Radio } from 'lucide-react'
import { formatShowTime } from '../lib/format'

export default function ShowCard({ show, isCurrent = false }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-amber-300 hover:shadow-xl hover:shadow-blue-950/5">
      <div className="relative h-44 overflow-hidden bg-slate-200">
        <img
          src={show.image}
          alt={show.title}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-blue-950/80 via-blue-950/10 to-transparent" />
        <div className="absolute left-4 top-4 flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-white/95 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-blue-950 shadow-sm">
            {show.category}
          </span>
          {isCurrent && (
            <span className="rounded-full bg-amber-400 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-blue-950 shadow-sm">
              On Air
            </span>
          )}
        </div>
        <div className="absolute bottom-4 left-4 right-4 flex items-center gap-2 text-xs font-bold text-white">
          <Clock className="h-3.5 w-3.5 text-amber-300" />
          {formatShowTime(show)}
          <span className="ml-auto rounded-full bg-blue-950/70 px-2 py-1 text-[10px] uppercase tracking-wider backdrop-blur">
            {show.day.slice(0, 3)}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-display text-xl font-bold tracking-tight text-blue-950">
              {show.title}
            </h3>
            <p className="mt-1 text-sm font-semibold text-slate-500">with {show.host}</p>
          </div>
          <img
            src={show.hostImage}
            alt={show.host}
            className="h-11 w-11 shrink-0 rounded-full border-2 border-white object-cover shadow-md ring-1 ring-slate-200"
            loading="lazy"
          />
        </div>
        <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-slate-600">
          {show.description}
        </p>
        <div className="mt-auto flex items-center justify-between gap-3 border-t border-slate-100 pt-4 text-xs">
          <span className="font-semibold text-slate-500">{show.hostRole}</span>
          <span className="inline-flex items-center gap-1 font-bold text-amber-600">
            <Radio className="h-3.5 w-3.5" />
            107.7
          </span>
        </div>
      </div>
    </article>
  )
}
