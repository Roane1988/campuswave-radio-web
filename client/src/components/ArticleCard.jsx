import { ArrowUpRight, CalendarDays } from 'lucide-react'
import { Link } from 'react-router-dom'
import { formatDate } from '../lib/format'

export default function ArticleCard({ article, onRead }) {
  const action = onRead ? (
    <button
      type="button"
      onClick={() => onRead(article)}
      className="inline-flex items-center gap-1 text-xs font-extrabold uppercase tracking-wider text-blue-950 transition hover:text-amber-600"
    >
      Read More
      <ArrowUpRight className="h-4 w-4" />
    </button>
  ) : (
    <Link
      to="/articles"
      className="inline-flex items-center gap-1 text-xs font-extrabold uppercase tracking-wider text-blue-950 transition hover:text-amber-600"
    >
      Read More
      <ArrowUpRight className="h-4 w-4" />
    </Link>
  )

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-950/5">
      <div className="relative h-52 overflow-hidden bg-slate-200">
        <img
          src={article.image}
          alt={article.title}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <span className="absolute left-4 top-4 rounded-full bg-blue-950/90 px-3 py-1 text-[10px] font-extrabold uppercase tracking-widest text-amber-300 backdrop-blur">
          {article.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-500">
          <span className="inline-flex items-center gap-1.5">
            <CalendarDays className="h-4 w-4 text-amber-500" />
            {formatDate(article.date)}
          </span>
          <span className="h-1 w-1 rounded-full bg-slate-300" />
          <span>{article.readTime}</span>
        </div>
        <h3 className="mt-3 font-display text-xl font-bold leading-snug tracking-tight text-blue-950 transition group-hover:text-amber-600">
          {article.title}
        </h3>
        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-slate-600">
          {article.excerpt}
        </p>

        <div className="mt-auto flex items-center justify-between gap-3 pt-5">
          <div className="flex items-center gap-2">
            <img
              src={article.authorImage}
              alt={article.author}
              className="h-8 w-8 rounded-full object-cover ring-1 ring-slate-200"
              loading="lazy"
            />
            <span className="text-xs font-semibold text-slate-500">{article.author}</span>
          </div>
          {action}
        </div>
      </div>
    </article>
  )
}
