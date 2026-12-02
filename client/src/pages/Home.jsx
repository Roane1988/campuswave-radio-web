import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  Bike,
  BookOpen,
  CalendarDays,
  Coffee,
  Headphones,
  Laptop,
  Mic,
  Play,
  Sparkles,
} from 'lucide-react'
import useFetch from '../hooks/useFetch'
import { useAudio } from '../context/AudioContext'
import { DAYS, formatShowTime, getTodayName } from '../lib/format'
import SectionHeading from '../components/SectionHeading'
import LoadingState from '../components/LoadingState'
import ErrorState from '../components/ErrorState'
import ShowCard from '../components/ShowCard'
import ArticleCard from '../components/ArticleCard'

const PARTNER_ICONS = {
  coffee: Coffee,
  'book-open': BookOpen,
  headphones: Headphones,
  bike: Bike,
  mic: Mic,
  laptop: Laptop,
}

export default function Home() {
  const { data, loading, error, reload } = useFetch('/api/home')
  const { playLive, playPodcast } = useAudio()
  const [activeDay, setActiveDay] = useState(getTodayName())
  const today = getTodayName()

  if (loading) {
    return <LoadingState label="Tuning into CampusWave..." />
  }

  if (error || !data) {
    return <ErrorState message={error} onRetry={reload} />
  }

  const {
    station,
    currentShow,
    upcomingShow,
    schedules,
    articles,
    podcasts,
    partners,
  } = data

  const activeSchedule = schedules.find((day) => day.day === activeDay) || schedules[0]
  const latestArticles = articles.slice(0, 3)
  const featuredPodcast = podcasts[0]

  return (
    <>
      <section className="relative isolate overflow-hidden bg-blue-950">
        <img
          src={station.heroImage}
          alt=""
          className="absolute inset-0 -z-20 h-full w-full object-cover opacity-45"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-blue-950 via-blue-950/90 to-blue-950/40" />
        <div className="absolute -right-24 top-1/3 -z-10 h-72 w-72 rounded-full bg-amber-400/20 blur-3xl" />

        <div className="mx-auto max-w-7xl px-4 py-20 md:px-6 md:py-28 lg:py-32">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-[11px] font-extrabold uppercase tracking-[0.16em] text-white backdrop-blur">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-400" />
              </span>
              Live from the student center · 107.7 FM
            </span>

            <h1 className="mt-6 font-display text-5xl font-bold leading-[1.02] tracking-tight text-white sm:text-6xl lg:text-7xl">
              Your campus.
              <br />
              Your sound.
              <br />
              <span className="text-amber-400">Your wave.</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-200 md:text-lg">
              <span className="font-semibold text-white">{station.tagline}.</span> Independent
              music, student stories, and a live radio family that never stops.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => playLive(currentShow)}
                className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-6 py-3.5 text-sm font-extrabold uppercase tracking-wide text-blue-950 shadow-xl shadow-amber-400/20 transition hover:-translate-y-0.5 hover:bg-amber-300"
              >
                <Play className="h-4 w-4 fill-current" />
                Listen Live Now
              </button>
              <Link
                to="/programs"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-3.5 text-sm font-extrabold uppercase tracking-wide text-white backdrop-blur transition hover:-translate-y-0.5 hover:border-amber-400/60 hover:bg-white/15"
              >
                <CalendarDays className="h-4 w-4" />
                Explore Programs
              </Link>
            </div>

            <dl className="mt-12 grid max-w-2xl grid-cols-2 gap-3 sm:grid-cols-4">
              {station.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-white/10 bg-white/5 p-3 backdrop-blur"
                >
                  <dt className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    {stat.label}
                  </dt>
                  <dd className="mt-0.5 font-display text-2xl font-bold text-white">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <div className="overflow-hidden border-y border-amber-300/60 bg-amber-400 py-3 text-blue-950">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-6 gap-y-2 px-4 text-[10px] font-extrabold uppercase tracking-[0.22em] md:gap-x-10">
          <span>Indie Pop</span>
          <span className="text-blue-900/50">•</span>
          <span>Campus News</span>
          <span className="text-blue-900/50">•</span>
          <span>Live Sessions</span>
          <span className="text-blue-900/50">•</span>
          <span>Student Stories</span>
          <span className="text-blue-900/50">•</span>
          <span>Culture</span>
          <span className="text-blue-900/50">•</span>
          <span>Late Night</span>
        </div>
      </div>

      <section className="mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-20">
        <SectionHeading
          eyebrow="On Air"
          title="Live broadcast"
          description="The studio is open. Here is what is playing right now, and what is coming up next."
          action={
            <Link
              to="/programs"
              className="inline-flex items-center gap-2 text-sm font-extrabold text-blue-950 transition hover:text-amber-600"
            >
              Full schedule
              <ArrowRight className="h-4 w-4" />
            </Link>
          }
        />

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.5fr_1fr]">
          <div className="group relative isolate overflow-hidden rounded-[2rem] bg-blue-950 p-6 text-white shadow-2xl shadow-blue-950/20 md:p-9">
            <img
              src={currentShow.image}
              alt=""
              className="absolute inset-0 -z-20 h-full w-full object-cover opacity-40 transition duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 -z-10 bg-gradient-to-r from-blue-950 via-blue-950/90 to-blue-950/30" />

            <div className="flex min-h-[360px] flex-col justify-between gap-8">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-2 rounded-full bg-red-500/20 px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.18em] text-red-200 ring-1 ring-inset ring-red-400/30">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-400" />
                  On Air Now
                </span>
                <span className="rounded-full bg-white/10 px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.18em] text-slate-200">
                  {currentShow.day}
                </span>
              </div>

              <div className="max-w-xl">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-300">
                  {formatShowTime(currentShow)}
                </p>
                <h3 className="mt-3 font-display text-3xl font-bold leading-tight md:text-5xl">
                  {currentShow.title}
                </h3>
                <p className="mt-3 text-sm font-semibold text-slate-200">
                  Hosted by {currentShow.host} · {currentShow.hostRole}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {currentShow.description}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => playLive(currentShow)}
                  className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-5 py-3 text-sm font-extrabold text-blue-950 transition hover:bg-amber-300"
                >
                  <Play className="h-4 w-4 fill-current" />
                  Listen to the live show
                </button>
                <Link
                  to="/programs"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm font-bold text-white transition hover:border-amber-400/60 hover:bg-white/10"
                >
                  View lineup
                </Link>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm md:p-7">
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-extrabold uppercase tracking-[0.22em] text-amber-500">
                  Up Next
                </span>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  {upcomingShow.day}
                </span>
              </div>

              <div className="mt-5 flex gap-4">
                <img
                  src={upcomingShow.image}
                  alt=""
                  className="h-24 w-24 shrink-0 rounded-2xl object-cover"
                  loading="lazy"
                />
                <div className="min-w-0">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    {formatShowTime(upcomingShow)}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-bold leading-tight text-blue-950">
                    {upcomingShow.title}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-slate-500">
                    {upcomingShow.host}
                  </p>
                </div>
              </div>

              <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-slate-600">
                {upcomingShow.description}
              </p>

              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                <span className="text-xs font-semibold text-slate-500">
                  {upcomingShow.hostRole}
                </span>
                <Link
                  to="/programs"
                  className="text-xs font-extrabold uppercase tracking-wider text-blue-950 transition hover:text-amber-600"
                >
                  Details
                </Link>
              </div>
            </div>

            <div className="rounded-[2rem] bg-amber-400 p-6 text-blue-950 md:p-7">
              <p className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-blue-900/70">
                Song request?
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold leading-tight">
                Your song could be next on air.
              </h3>
              <p className="mt-2 text-sm font-semibold text-blue-950/75">
                Send a request or a shoutout straight to the studio.
              </p>
              <Link
                to="/about#request"
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-blue-950 px-5 py-2.5 text-sm font-extrabold text-white transition hover:bg-blue-900"
              >
                Send a request
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-white py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <SectionHeading
            eyebrow="The Lineup"
            title="Weekly schedule"
            description="Pick a day and settle in. Every show is made by students, for students."
            action={
              <Link
                to="/programs"
                className="inline-flex items-center gap-2 text-sm font-extrabold text-blue-950 transition hover:text-amber-600"
              >
                All programs
                <ArrowRight className="h-4 w-4" />
              </Link>
            }
          />

          <div
            className="no-scrollbar mt-7 flex gap-2 overflow-x-auto pb-2"
            role="tablist"
            aria-label="Weekly schedule days"
          >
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
                {day === today && (
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-400" aria-hidden="true" />
                )}
              </button>
            ))}
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {activeSchedule.shows.map((show) => (
              <ShowCard
                key={show.id}
                show={show}
                isCurrent={show.id === currentShow.id && show.day === currentShow.day}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-100 py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <SectionHeading
            eyebrow="News Division"
            title="Latest from the newsroom"
            description="Campus culture, entertainment, and the small stories that make student life feel bigger."
            action={
              <Link
                to="/articles"
                className="inline-flex items-center gap-2 text-sm font-extrabold text-blue-950 transition hover:text-amber-600"
              >
                All articles
                <ArrowRight className="h-4 w-4" />
              </Link>
            }
          />

          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {latestArticles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-20">
        <SectionHeading
          eyebrow="Community"
          title="Powered by our partners"
          description="Local businesses and campus organisations that keep the studio warm, the coffee full, and the doors open."
          action={
            <a
              href="mailto:partnerships@campuswave.fm"
              className="inline-flex items-center gap-2 text-sm font-extrabold text-blue-950 transition hover:text-amber-600"
            >
              Become a partner
              <ArrowUpRight className="h-4 w-4" />
            </a>
          }
        />

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {partners.map((partner) => {
            const Icon = PARTNER_ICONS[partner.icon] || Sparkles
            return (
              <div
                key={partner.id}
                className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-amber-300 hover:shadow-lg"
              >
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-blue-950 text-amber-400 transition group-hover:bg-amber-400 group-hover:text-blue-950">
                  <Icon className="h-6 w-6" />
                </span>
                <div>
                  <p className="font-display text-lg font-bold leading-tight text-blue-950">
                    {partner.name}
                  </p>
                  <p className="text-[11px] font-extrabold uppercase tracking-wider text-amber-600">
                    {partner.category}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-500">
                    {partner.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-20 md:px-6">
        <div className="relative isolate overflow-hidden rounded-[2rem] bg-blue-950 text-white shadow-2xl shadow-blue-950/20">
          <img
            src={featuredPodcast.image}
            alt=""
            className="absolute inset-0 -z-20 h-full w-full object-cover opacity-30"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-blue-950 via-blue-950/95 to-blue-950/60" />

          <div className="grid gap-8 p-7 md:p-12 lg:grid-cols-[1.2fr_1fr] lg:items-center">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.2em] text-amber-300">
                <Headphones className="h-3.5 w-3.5" />
                U-Podcast · Multimedia Hub
              </span>
              <h2 className="mt-5 font-display text-3xl font-bold leading-tight md:text-5xl">
                Campus stories, on your own time.
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-300 md:text-base">
                Long conversations, local music deep dives, and the moments that do not fit in a
                three-minute song. Browse every episode and press play.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  to="/podcasts"
                  className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-5 py-3 text-sm font-extrabold text-blue-950 transition hover:bg-amber-300"
                >
                  Explore U-Podcast
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <button
                  type="button"
                  onClick={() => playPodcast(featuredPodcast)}
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm font-bold text-white transition hover:border-amber-400/60 hover:bg-white/10"
                >
                  <Play className="h-4 w-4 fill-current" />
                  Play latest episode
                </button>
              </div>
            </div>

            <div className="relative hidden lg:block">
              <div className="ml-auto max-w-sm rounded-3xl border border-white/10 bg-white/10 p-4 backdrop-blur">
                <img
                  src={featuredPodcast.image}
                  alt={featuredPodcast.title}
                  className="h-48 w-full rounded-2xl object-cover"
                  loading="lazy"
                />
                <div className="p-3">
                  <p className="text-[10px] font-extrabold uppercase tracking-widest text-amber-300">
                    Latest · Ep. {featuredPodcast.episode}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-bold leading-snug">
                    {featuredPodcast.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-300">
                    {featuredPodcast.host} · {featuredPodcast.duration}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
