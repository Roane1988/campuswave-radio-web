import { Link } from 'react-router-dom'
import { Home, Radio } from 'lucide-react'

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-[70vh] items-center overflow-hidden bg-blue-950 px-4 py-20 text-white md:px-6">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,rgba(251,191,36,0.18),transparent_45%)]" />
      <div className="mx-auto w-full max-w-3xl text-center">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-3xl bg-amber-400 text-blue-950 shadow-xl shadow-amber-400/20">
          <Radio className="h-8 w-8" />
        </span>
        <p className="mt-8 font-display text-7xl font-bold tracking-tight text-amber-400 md:text-9xl">
          404
        </p>
        <h1 className="mt-3 font-display text-3xl font-bold md:text-4xl">
          This frequency is off the dial.
        </h1>
        <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-slate-300 md:text-base">
          The page you are looking for is not part of the current broadcast. Head back to the
          homepage and tune in from there.
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-amber-400 px-6 py-3 text-sm font-extrabold text-blue-950 transition hover:bg-amber-300"
        >
          <Home className="h-4 w-4" />
          Back to homepage
        </Link>
      </div>
    </section>
  )
}
