import { useState } from 'react'
import { Newspaper } from 'lucide-react'
import useFetch from '../hooks/useFetch'
import LoadingState from '../components/LoadingState'
import ErrorState from '../components/ErrorState'
import ArticleCard from '../components/ArticleCard'
import ArticleModal from '../components/ArticleModal'

const CATEGORIES = ['ALL', 'CULTURE', 'ENTERTAINMENT', 'LIFESTYLE']

export default function Articles() {
  const { data, loading, error, reload } = useFetch('/api/articles')
  const [category, setCategory] = useState('ALL')
  const [selectedArticle, setSelectedArticle] = useState(null)

  const articles = data || []
  const filtered =
    category === 'ALL' ? articles : articles.filter((article) => article.category === category)

  return (
    <>
      <header className="relative overflow-hidden bg-blue-950 py-16 md:py-24">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(251,191,36,0.2),transparent_48%)]" />
        <div className="absolute -left-24 bottom-0 h-64 w-64 rounded-full bg-amber-400/10 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 md:px-6">
          <p className="text-xs font-extrabold uppercase tracking-[0.25em] text-amber-400">
            News Division
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-bold leading-tight tracking-tight text-white md:text-6xl">
            Stories from the campus.
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 md:text-base">
            Culture, entertainment, lifestyle, and the people making campus feel like more than a
            place to go to class.
          </p>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-4 py-12 md:px-6 md:py-16">
        {loading && <LoadingState label="Loading the newsroom..." />}
        {!loading && error && <ErrorState message={error} onRetry={reload} />}

        {!loading && !error && (
          <>
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1" role="tablist" aria-label="Article categories">
                {CATEGORIES.map((item) => (
                  <button
                    key={item}
                    type="button"
                    role="tab"
                    aria-selected={category === item}
                    onClick={() => setCategory(item)}
                    className={`shrink-0 rounded-full px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider transition ${
                      category === item
                        ? 'bg-blue-950 text-white shadow-lg shadow-blue-950/20'
                        : 'border border-slate-200 bg-white text-slate-500 hover:border-amber-300 hover:text-blue-950'
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
              <p className="text-sm font-semibold text-slate-500">
                {filtered.length} {filtered.length === 1 ? 'story' : 'stories'}
              </p>
            </div>

            {filtered.length > 0 ? (
              <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {filtered.map((article) => (
                  <ArticleCard key={article.id} article={article} onRead={setSelectedArticle} />
                ))}
              </div>
            ) : (
              <div className="mt-12 flex flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-white py-16 text-center">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-slate-100 text-slate-400">
                  <Newspaper className="h-6 w-6" />
                </span>
                <h2 className="mt-4 font-display text-xl font-bold text-blue-950">
                  No stories here yet
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Try another category — the newsroom is always working on something new.
                </p>
                <button
                  type="button"
                  onClick={() => setCategory('ALL')}
                  className="mt-5 rounded-full bg-blue-950 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-blue-900"
                >
                  Show all stories
                </button>
              </div>
            )}
          </>
        )}
      </section>

      <ArticleModal article={selectedArticle} onClose={() => setSelectedArticle(null)} />
    </>
  )
}
