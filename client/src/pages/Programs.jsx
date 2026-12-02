import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, CalendarDays, Clock3, Users } from 'lucide-react'
import useFetch from '../hooks/useFetch'
import { DAYS, getTodayName } from '../lib/format'
import LoadingState from '../components/LoadingState'
import ErrorState from '../components/ErrorState'
import ShowCard from '../components/ShowCard'

export default function Programs() {
  const { data, loading, error, reload } = useFetch('/api/schedules')
  const [activeDay, setActiveDay] = useState(getTodayName())
  const today = getTodayName()

  const schedules = data || []
  const activeSchedule =
    schedules.find((schedule) => schedule.day === activeDay) || schedules[0]

  return (
    <>
      <header className="relative overflow-hidden bg-blue-950 py-16 md:py-24">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(251,191,36,0.2),transparent_48%)]" />
        <div className="absolute -right-20 bottom-0 h-64 w-64 rounded-full bg-amber-400/10 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 md:px-6">
          <p className="text-xs font-extrabold uppercase tracking-[0.25em] text-amber-400">
            The Lineup
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-bold leading-tight tracking-tight text-white md:text-6xl">
            The full week, one wave at a time.
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 md:text-base">
            From sunrise sessions to late-night records, every slot is hosted by a student
            announcer with a story to share.
          </p>
          <div className="mt-8 flex flex-wrap gap-3 text-xs font-bold text-slate-200">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 backdrop-blur">
              <CalendarDays className="h-4 w-4 text-amber-400" />
              Monday – Friday
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 backdrop-blur">
              <Clock3 className="h-4 w-4 text-amber-400" />
              Live 24 hours
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 backdrop-blur">
              <Users className="h-4 w-4 text-amber-400" />
              Student-hosted
            </span>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-4 py-12 md:px-6 md:py-16">
        {loading && <LoadingState label="Loading the weekly lineup..." />}
        {!loading && error && <ErrorState message={error} onRetry={reload} />}

        {!loading && !error && schedules.length > 0 && (
          <>
            <div className="no-scrollbar flex gap-2 overflow-x-auto pb-2" role="tablist" aria-label="Program days">
              {DAYS.map((day) => (
                <button
                  key={day}
                  type="button"
                  role="tab"
                  aria-selected={activeDay === day}
                  onClick={() => setActiveDay(day)}
                  className={`inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider transition ${
                    activeDay === day
                      ? 'bg-blue-950 text-white shadow-lg shadow-blue-950/20'
                      : 'border border-slate-200 bg-white text-slate-500 hover:border-amber-300 hover:text-blue-950'
                  }`}
                >
                  {day}
                  {day === today && <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />}
                </button>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-end justify-between gap-3 border-b border-slate-200 pb-4">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-amber-500">
                  {activeDay}
                </p>
                <h2 className="mt-1 font-display text-2xl font-bold text-blue-950">
                  {activeSchedule.shows.length} shows on the grid
                </h2>
              </div>
              <p className="text-sm font-semibold text-slate-500">
                Times are local to the studio.
              </p>
            </div>

            <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {activeSchedule.shows.map((show) => (
                <ShowCard key={show.id} show={show} />
              ))}
            </div>

            <div className="mt-12 flex flex-col gap-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:flex-row md:items-center md:justify-between md:p-8">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-amber-500">
                  Meet the voices
                </p>
                <h2 className="mt-1 font-display text-xl font-bold text-blue-950">
                  Every show is powered by a student announcer.
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Learn more about the people behind the mics on the About page.
                </p>
              </div>
              <Link
                to="/about"
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-blue-950 px-5 py-3 text-sm font-extrabold text-white transition hover:bg-blue-900"
              >
                Meet the team
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </>
        )}
      </section>
    </>
  )
}
