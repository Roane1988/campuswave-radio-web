import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import {
  Facebook,
  Instagram,
  Loader2,
  Mail,
  MapPin,
  Menu,
  Pause,
  Phone,
  Play,
  Radio,
  Twitter,
  Volume2,
  VolumeX,
  X,
  Youtube,
} from 'lucide-react'
import { useAudio } from '../context/AudioContext'

const NAV_LINKS = [
  { label: 'HOME', to: '/' },
  { label: 'ARTICLES', to: '/articles' },
  { label: 'PROGRAMS', to: '/programs' },
  { label: 'U PODCAST', to: '/podcasts' },
  { label: 'ABOUT', to: '/about' },
]

const QUICK_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'News & Articles', to: '/articles' },
  { label: 'Programs', to: '/programs' },
  { label: 'U-Podcast', to: '/podcasts' },
  { label: 'About the Station', to: '/about' },
]

const DIVISIONS = [
  { name: 'Partnership', email: 'partnerships@campuswave.fm' },
  { name: 'Media Affairs', email: 'media@campuswave.fm' },
  { name: 'Public Relations', email: 'pr@campuswave.fm' },
  { name: 'Music Inquiries', email: 'music@campuswave.fm' },
]

const SOCIALS = [
  { label: 'Instagram', href: 'https://www.instagram.com', icon: Instagram },
  { label: 'X', href: 'https://www.x.com', icon: Twitter },
  { label: 'YouTube', href: 'https://www.youtube.com', icon: Youtube },
  { label: 'Facebook', href: 'https://www.facebook.com', icon: Facebook },
]

function LiveBadge() {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-red-500/15 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-[0.18em] text-red-300 ring-1 ring-inset ring-red-400/30">
      <span className="relative flex h-1.5 w-1.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75" />
        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-red-500" />
      </span>
      Live
    </span>
  )
}

function Navbar() {
  const [open, setOpen] = useState(false)
  const { playLive } = useAudio()
  const location = useLocation()

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  const handleLive = () => {
    playLive()
    setOpen(false)
  }

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 md:h-20 md:px-6">
        <Link to="/" className="flex shrink-0 items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-blue-950 text-amber-400 shadow-lg shadow-blue-950/20">
            <Radio className="h-6 w-6" />
          </span>
          <span className="leading-tight">
            <span className="block font-display text-lg font-bold tracking-tight text-blue-950">
              CampusWave
            </span>
            <span className="block text-[10px] font-extrabold uppercase tracking-[0.28em] text-amber-500">
              107.7 FM
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `rounded-full px-3.5 py-2 text-[11px] font-extrabold tracking-[0.12em] transition ${
                  isActive
                    ? 'bg-blue-950 text-white shadow-sm'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-blue-950'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <button
            type="button"
            onClick={handleLive}
            className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-5 py-2.5 text-sm font-extrabold text-blue-950 shadow-lg shadow-amber-400/25 transition hover:-translate-y-0.5 hover:bg-amber-300"
          >
            <Play className="h-4 w-4 fill-current" />
            Listen Live
          </button>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="grid h-11 w-11 place-items-center rounded-full border border-slate-200 text-blue-950 transition hover:bg-slate-100 lg:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-slate-200 bg-white px-4 pb-5 pt-3 shadow-xl lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `rounded-xl px-4 py-3 text-xs font-extrabold tracking-[0.14em] transition ${
                    isActive
                      ? 'bg-blue-950 text-white'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-blue-950'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <button
              type="button"
              onClick={handleLive}
              className="mt-3 inline-flex items-center justify-center gap-2 rounded-xl bg-amber-400 px-4 py-3 text-sm font-extrabold text-blue-950"
            >
              <Play className="h-4 w-4 fill-current" />
              Listen Live
            </button>
          </nav>
        </div>
      )}
    </header>
  )
}

function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-blue-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 pb-32 pt-14 md:px-6 md:pb-28">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1.3fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-amber-400 text-blue-950">
                <Radio className="h-6 w-6" />
              </span>
              <div className="leading-tight">
                <p className="font-display text-lg font-bold text-white">CampusWave</p>
                <p className="text-[10px] font-extrabold uppercase tracking-[0.28em] text-amber-400">
                  107.7 FM
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-400">
              It&apos;s You, It&apos;s Music, It&apos;s Campus Culture. A fictional student-run
              station built for the people, playlists, and stories that make campus feel alive.
            </p>
            <div className="mt-6 space-y-3 text-sm">
              <p className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                <span>
                  Student Activity Center, 2nd Floor
                  <br />
                  Jl. Kampus Raya No. 107, Jakarta 10110
                </span>
              </p>
              <a
                href="tel:+62215551077"
                className="flex items-center gap-3 transition hover:text-white"
              >
                <Phone className="h-4 w-4 shrink-0 text-amber-400" />
                +62 21 555 1077
              </a>
              <a
                href="mailto:hello@campuswave.fm"
                className="flex items-center gap-3 transition hover:text-white"
              >
                <Mail className="h-4 w-4 shrink-0 text-amber-400" />
                hello@campuswave.fm
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-[0.2em] text-white">
              Quick Links
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.to}>
                  <Link className="transition hover:text-amber-400" to={link.to}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-[0.2em] text-white">
              Division Contacts
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {DIVISIONS.map((division) => (
                <li key={division.email}>
                  <p className="text-slate-400">{division.name}</p>
                  <a
                    href={`mailto:${division.email}`}
                    className="font-semibold text-white transition hover:text-amber-400"
                  >
                    {division.email}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-[0.2em] text-white">
              Follow the Wave
            </h3>
            <p className="mt-5 text-sm leading-relaxed text-slate-400">
              Show clips, studio stories, and the occasional very good playlist.
            </p>
            <div className="mt-4 flex gap-2">
              {SOCIALS.map((social) => {
                const Icon = social.icon
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.label}
                    className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition hover:-translate-y-0.5 hover:border-amber-400/40 hover:bg-amber-400 hover:text-blue-950"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                )
              })}
            </div>
            <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-amber-400">
                On Air
              </p>
              <p className="mt-1 text-sm font-semibold text-white">24 hours a day, 7 days a week</p>
              <p className="mt-1 text-xs text-slate-400">Live from the student center.</p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-slate-500 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} CampusWave 107.7 FM. A fictional campus radio identity.</p>
          <p>Royalty-free imagery · Public sample audio · Built for learning.</p>
        </div>
      </div>
    </footer>
  )
}

function AudioPlayer() {
  const {
    currentTrack,
    isPlaying,
    isLoading,
    volume,
    isMuted,
    togglePlay,
    toggleMute,
    setVolume,
  } = useAudio()

  const isLive = currentTrack?.type === 'live'
  const displayVolume = isMuted ? 0 : volume

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-blue-950/95 text-white shadow-[0_-20px_60px_rgba(15,23,42,0.35)] backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3 md:gap-5 md:px-6">
        <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-white/10 ring-1 ring-white/10 md:h-14 md:w-14">
          <img
            src={currentTrack?.cover}
            alt=""
            className="h-full w-full object-cover"
            loading="lazy"
          />
          {isPlaying && (
            <span className="absolute inset-0 flex items-end justify-center gap-0.5 bg-blue-950/55 pb-1.5">
              <span className="eq-bar h-3 w-1 rounded-full bg-amber-400" />
              <span className="eq-bar h-2 w-1 rounded-full bg-amber-400" />
              <span className="eq-bar h-3.5 w-1 rounded-full bg-amber-400" />
              <span className="eq-bar h-2.5 w-1 rounded-full bg-amber-400" />
            </span>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            {isLive && isPlaying ? (
              <LiveBadge />
            ) : (
              <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-slate-300">
                {isLive ? 'Live Radio' : 'Podcast'}
              </span>
            )}
            <span className="hidden truncate text-[10px] font-semibold uppercase tracking-wider text-slate-400 sm:inline">
              {currentTrack?.meta}
            </span>
          </div>
          <p className="mt-0.5 truncate text-sm font-bold text-white">{currentTrack?.title}</p>
          <p className="truncate text-xs text-slate-400">{currentTrack?.subtitle}</p>
        </div>

        <div className="flex shrink-0 items-center gap-2 md:gap-4">
          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? 'Pause audio' : 'Play audio'}
            className="grid h-11 w-11 place-items-center rounded-full bg-amber-400 text-blue-950 shadow-lg shadow-amber-400/20 transition hover:scale-105 hover:bg-amber-300 md:h-12 md:w-12"
          >
            {isLoading ? (
              <Loader2 className="h-5 w-5 animate-spin" />
            ) : isPlaying ? (
              <Pause className="h-5 w-5 fill-current" />
            ) : (
              <Play className="h-5 w-5 fill-current" />
            )}
          </button>

          <button
            type="button"
            onClick={toggleMute}
            aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
            className="grid h-9 w-9 place-items-center rounded-full text-slate-300 transition hover:bg-white/10 hover:text-white"
          >
            {isMuted || volume === 0 ? (
              <VolumeX className="h-5 w-5" />
            ) : (
              <Volume2 className="h-5 w-5" />
            )}
          </button>

          <div className="hidden items-center gap-2 md:flex">
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={displayVolume}
              onChange={(event) => setVolume(event.target.value)}
              aria-label="Volume"
              className="h-1.5 w-24 cursor-pointer appearance-none rounded-full bg-white/20 accent-amber-400"
            />
            <span className="w-8 text-right text-[11px] font-semibold tabular-nums text-slate-400">
              {Math.round(displayVolume * 100)}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <AudioPlayer />
    </div>
  )
}
