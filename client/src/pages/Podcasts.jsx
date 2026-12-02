import { Headphones, Mic } from 'lucide-react'
import useFetch from '../hooks/useFetch'
import { useAudio } from '../context/AudioContext'
import LoadingState from '../components/LoadingState'
import ErrorState from '../components/ErrorState'
import PodcastCard from '../components/PodcastCard'

export default function Podcasts() {
  const { data, loading, error, reload } = useFetch('/api/podcasts')
  const { playPodcast, togglePlay, currentTrack, isPlaying } = useAudio()

  const podcasts = data || []

  const handlePlay = (podcast) => {
    if (currentTrack?.id === podcast.id) {
      togglePlay()
      return
    }
    playPodcast(podcast)
  }

  return (
    <>
      <header className="relative overflow-hidden bg-blue-950 py-16 md:py-24">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(251,191,36,0.2),transparent_48%)]" />
        <div className="absolute -left-20 top-10 h-64 w-64 rounded-full bg-amber-400/10 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 md:px-6">
          <p className="text-xs font-extrabold uppercase tracking-[0.25em] text-amber-400">
            U-Podcast · Multimedia Hub
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-bold leading-tight tracking-tight text-white md:text-6xl">
            Campus stories, on your own time.
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 md:text-base">
            Long conversations, local music deep dives, and the moments that do not fit in a
            three-minute song. Press play and take the studio with you.
          </p>
          <div className="mt-8 flex flex-wrap gap-3 text-xs font-bold text-slate-200">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 backdrop-blur">
              <Headphones className="h-4 w-4 text-amber-400" />
              {podcasts.length || 6} episodes
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 backdrop-blur">
              <Mic className="h-4 w-4 text-amber-400" />
              Student-produced
            </span>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-4 py-12 md:px-6 md:py-16">
        {loading && <LoadingState label="Loading the podcast archive..." />}
        {!loading && error && <ErrorState message={error} onRetry={reload} />}

        {!loading && !error && (
          <>
            <div className="flex flex-col gap-2 border-b border-slate-200 pb-5 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-amber-500">
                  All episodes
                </p>
                <h2 className="mt-1 font-display text-2xl font-bold text-blue-950">
                  The U-Podcast archive
                </h2>
              </div>
              <p className="text-sm text-slate-500">
                Episode audio uses public SoundHelix sample MP3s.
              </p>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {podcasts.map((podcast) => (
                <PodcastCard
                  key={podcast.id}
                  podcast={podcast}
                  onPlay={handlePlay}
                  isActive={currentTrack?.id === podcast.id}
                  isPlaying={currentTrack?.id === podcast.id && isPlaying}
                />
              ))}
            </div>
          </>
        )}
      </section>
    </>
  )
}
