import { useEffect, useState } from 'react'
import {
  AlertCircle,
  CheckCircle2,
  Clock3,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Radio,
  Send,
} from 'lucide-react'
import useFetch from '../hooks/useFetch'
import { apiFetch } from '../lib/api'
import LoadingState from '../components/LoadingState'
import ErrorState from '../components/ErrorState'
import SectionHeading from '../components/SectionHeading'

const EMPTY_FORM = { sender: '', song: '', message: '' }

export default function About() {
  const { data, loading, error, reload } = useFetch('/api/home')
  const [form, setForm] = useState(EMPTY_FORM)
  const [status, setStatus] = useState({ type: 'idle', message: '' })
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    if (loading) return
    if (window.location.hash !== '#request') return

    const timer = setTimeout(() => {
      document.getElementById('request')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      })
    }, 150)

    return () => clearTimeout(timer)
  }, [loading])

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((previous) => ({ ...previous, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setSubmitting(true)
    setStatus({ type: 'idle', message: '' })

    try {
      const result = await apiFetch('/api/requests', {
        method: 'POST',
        body: JSON.stringify(form),
      })
      setStatus({
        type: 'success',
        message: result.message || 'Your request has landed at the studio.',
      })
      setForm(EMPTY_FORM)
    } catch (err) {
      setStatus({
        type: 'error',
        message: err.message || 'Something went wrong. Please try again.',
      })
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return <LoadingState label="Loading the station story..." />
  }

  if (error || !data) {
    return <ErrorState message={error} onRetry={reload} />
  }

  const { station, announcers } = data

  return (
    <>
      <header className="relative isolate overflow-hidden bg-blue-950 py-16 md:py-24">
        <img
          src={station.aboutImage}
          alt=""
          className="absolute inset-0 -z-20 h-full w-full object-cover opacity-25"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-blue-950 via-blue-950/90 to-blue-950/50" />
        <div className="relative mx-auto max-w-7xl px-4 md:px-6">
          <p className="text-xs font-extrabold uppercase tracking-[0.25em] text-amber-400">
            About CampusWave
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-bold leading-tight tracking-tight text-white md:text-6xl">
            Made by students. Built for the campus.
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 md:text-base">
            {station.description}
          </p>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-20">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <div className="relative">
            <img
              src={station.aboutImage}
              alt="CampusWave studio and campus"
              className="aspect-[4/3] w-full rounded-[2rem] object-cover shadow-2xl shadow-blue-950/15"
            />
            <div className="absolute -bottom-5 -right-3 rounded-2xl bg-amber-400 p-4 text-blue-950 shadow-xl sm:-right-5">
              <p className="text-[10px] font-extrabold uppercase tracking-widest">On air since</p>
              <p className="font-display text-3xl font-bold">{station.founded}</p>
            </div>
          </div>

          <div>
            <SectionHeading
              eyebrow="Station Profile"
              title="A radio station built by the campus, for the campus."
            />
            <div className="mt-5 space-y-4 text-sm leading-relaxed text-slate-600 md:text-base">
              <p>
                CampusWave started as a small group of students with a borrowed mixer, a stack of
                records, and a very optimistic plan. Seven years later, the studio is still in the
                student center — but the signal reaches far beyond it.
              </p>
              <p>
                We are a learning space, a music discovery engine, and a place to practice being
                heard. Students write the stories, book the guests, build the playlists, and run
                the board. The station is fictional, but the spirit is very real.
              </p>
            </div>

            <dl className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {station.stats.map((stat) => (
                <div key={stat.label} className="rounded-2xl border border-slate-200 bg-white p-3">
                  <dt className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    {stat.label}
                  </dt>
                  <dd className="mt-0.5 font-display text-2xl font-bold text-blue-950">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-white py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <SectionHeading
            eyebrow="What Guides Us"
            title="Vision & mission"
            description="A clear direction, a warm room, and a standing invitation to make something meaningful."
          />

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <div className="relative overflow-hidden rounded-3xl bg-blue-950 p-8 text-white md:p-10">
              <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-amber-400/15 blur-2xl" />
              <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-amber-400">
                Our Vision
              </p>
              <h3 className="mt-3 font-display text-2xl font-bold leading-tight md:text-3xl">
                {station.vision}
              </h3>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-8 md:p-10">
              <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-amber-600">
                Our Mission
              </p>
              <ul className="mt-5 space-y-4">
                {station.mission.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-relaxed text-slate-700">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-20">
        <SectionHeading
          eyebrow="The Voices"
          title="Meet the announcers"
          description="The people who wake up early, stay late, and keep the conversation going."
        />

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {announcers.map((person) => (
            <article
              key={person.id}
              className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-950/5"
            >
              <div className="relative h-64 overflow-hidden bg-slate-200">
                <img
                  src={person.image}
                  alt={person.name}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-950/70 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="font-display text-xl font-bold text-white">{person.name}</h3>
                  <p className="text-xs font-bold uppercase tracking-wider text-amber-300">
                    {person.role}
                  </p>
                </div>
              </div>
              <div className="p-5">
                <p className="text-sm leading-relaxed text-slate-600">{person.bio}</p>
                <p className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-[11px] font-bold text-slate-500">
                  <Radio className="h-3.5 w-3.5 text-amber-500" />
                  {person.show}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="request" className="scroll-mt-28 border-t border-slate-200 bg-slate-100 py-16 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 md:px-6 lg:grid-cols-[1fr_1.15fr]">
          <div>
            <SectionHeading
              eyebrow="Request Line"
              title="Song request & shoutout"
              description="Tell us what you want to hear or who you want to send some love to. The studio reads requests between songs and during live shows."
            />

            <div className="mt-7 space-y-3">
              <a
                href={`tel:${station.phone.replace(/[^+\d]/g, '')}`}
                className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-amber-300 hover:shadow-sm"
              >
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-blue-950 text-amber-400">
                  <Phone className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                    Request line
                  </p>
                  <p className="text-sm font-bold text-blue-950">{station.phone}</p>
                </div>
              </a>

              <a
                href={`mailto:${station.email}`}
                className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-amber-300 hover:shadow-sm"
              >
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-blue-950 text-amber-400">
                  <Mail className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                    Studio email
                  </p>
                  <p className="text-sm font-bold text-blue-950">{station.email}</p>
                </div>
              </a>

              <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-blue-950 text-amber-400">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                    Find the studio
                  </p>
                  <p className="text-sm font-semibold leading-snug text-blue-950">
                    {station.address}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-2xl bg-blue-950 p-4 text-white">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-amber-400 text-blue-950">
                  <Clock3 className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[10px] font-extrabold uppercase tracking-wider text-amber-400">
                    On air
                  </p>
                  <p className="text-sm font-semibold">
                    {station.hours} — live from the student center
                  </p>
                </div>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-blue-950/5 md:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                  Your name
                </span>
                <input
                  type="text"
                  name="sender"
                  value={form.sender}
                  onChange={handleChange}
                  required
                  placeholder="e.g. Sam from the library"
                  className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-amber-400 focus:bg-white focus:ring-2 focus:ring-amber-400/20"
                />
              </label>

              <label className="block">
                <span className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                  Song or artist
                </span>
                <input
                  type="text"
                  name="song"
                  value={form.song}
                  onChange={handleChange}
                  required
                  placeholder="e.g. anything by Paper Lanterns"
                  className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-amber-400 focus:bg-white focus:ring-2 focus:ring-amber-400/20"
                />
              </label>
            </div>

            <label className="mt-5 block">
              <span className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                Message or shoutout
              </span>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                rows={5}
                placeholder="Who are you sending this out to?"
                className="mt-2 w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-amber-400 focus:bg-white focus:ring-2 focus:ring-amber-400/20"
              />
            </label>

            <button
              type="submit"
              disabled={submitting}
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-950 px-6 py-3.5 text-sm font-extrabold text-white transition hover:bg-blue-900 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Sending to the studio...
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  Send to the studio
                </>
              )}
            </button>

            <div aria-live="polite" className="mt-4">
              {status.type === 'success' && (
                <div className="flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-700">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{status.message}</span>
                </div>
              )}
              {status.type === 'error' && (
                <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{status.message}</span>
                </div>
              )}
            </div>

            <p className="mt-4 text-xs leading-relaxed text-slate-400">
              Requests are read on-air when possible. Please keep shoutouts kind, and note that
              this demo station does not store personal data beyond the current server session.
            </p>
          </form>
        </div>
      </section>
    </>
  )
}
