import { useEffect } from 'react'
import { ArrowLeft, CalendarDays, Clock3, UserRound, X } from 'lucide-react'
import { formatDate } from '../lib/format'

export default function ArticleModal({ article, onClose }) {
  useEffect(() => {
    if (!article) return

    const handleKey = (event) => {
      if (event.key === 'Escape') onClose()
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', handleKey)

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKey)
    }
  }, [article, onClose])

  if (!article) return null

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end justify-center bg-blue-950/70 backdrop-blur-sm md:items-center md:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="article-title"
      onClick={onClose}
    >
      <div
        className="flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl md:max-h-[88vh] md:rounded-3xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="relative h-56 shrink-0 md:h-72">
          <img src={article.image} alt="" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-blue-950/85 via-blue-950/20 to-transparent" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close article"
            className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-white/90 text-blue-950 shadow-lg backdrop-blur transition hover:bg-white"
          >
            <X className="h-5 w-5" />
          </button>
          <div className="absolute bottom-0 left-0 right-0 p-5 md:p-7">
            <span className="rounded-full bg-amber-400 px-3 py-1 text-[10px] font-extrabold uppercase tracking-widest text-blue-950">
              {article.category}
            </span>
            <h2
              id="article-title"
              className="mt-3 font-display text-2xl font-bold leading-tight text-white md:text-3xl"
            >
              {article.title}
            </h2>
          </div>
        </div>

        <div className="overflow-y-auto p-5 md:p-8">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-semibold text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <UserRound className="h-4 w-4 text-amber-500" />
              {article.author}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays className="h-4 w-4 text-amber-500" />
              {formatDate(article.date)}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock3 className="h-4 w-4 text-amber-500" />
              {article.readTime}
            </span>
          </div>

          <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-slate-700">
            {article.content.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-blue-950 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-blue-900"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to articles
          </button>
        </div>
      </div>
    </div>
  )
}
