import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'

const LIVE_STREAM_URL = 'https://ice1.somafm.com/groovesalad-128-mp3'

const DEFAULT_LIVE_TRACK = {
  id: 'live',
  type: 'live',
  title: 'CampusWave 107.7 FM',
  subtitle: 'Live radio · Campus culture',
  meta: '107.7 FM · Live',
  audioUrl: LIVE_STREAM_URL,
  cover:
    'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=400&q=80',
}

const AudioPlayerContext = createContext(null)

export function AudioProvider({ children }) {
  const audioRef = useRef(null)
  const [currentTrack, setCurrentTrack] = useState(DEFAULT_LIVE_TRACK)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [volume, setVolumeState] = useState(0.8)
  const [isMuted, setIsMuted] = useState(false)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    audio.volume = volume
    audio.muted = isMuted
  }, [volume, isMuted])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const handlePlay = () => setIsPlaying(true)
    const handlePlaying = () => {
      setIsPlaying(true)
      setIsLoading(false)
    }
    const handlePause = () => setIsPlaying(false)
    const handleEnded = () => {
      setIsPlaying(false)
      setIsLoading(false)
    }
    const handleWaiting = () => setIsLoading(true)
    const handleCanPlay = () => setIsLoading(false)
    const handleError = () => {
      setIsPlaying(false)
      setIsLoading(false)
    }

    audio.addEventListener('play', handlePlay)
    audio.addEventListener('playing', handlePlaying)
    audio.addEventListener('pause', handlePause)
    audio.addEventListener('ended', handleEnded)
    audio.addEventListener('waiting', handleWaiting)
    audio.addEventListener('canplay', handleCanPlay)
    audio.addEventListener('error', handleError)

    return () => {
      audio.removeEventListener('play', handlePlay)
      audio.removeEventListener('playing', handlePlaying)
      audio.removeEventListener('pause', handlePause)
      audio.removeEventListener('ended', handleEnded)
      audio.removeEventListener('waiting', handleWaiting)
      audio.removeEventListener('canplay', handleCanPlay)
      audio.removeEventListener('error', handleError)
    }
  }, [])

  const loadAndPlay = useCallback((track, { restart = false } = {}) => {
    const audio = audioRef.current
    if (!audio) return

    const sameSource = audio.src === track.audioUrl
    if (!sameSource || restart) {
      audio.src = track.audioUrl
      audio.load()
    }

    setIsLoading(true)
    const attempt = audio.play()
    if (attempt && typeof attempt.then === 'function') {
      attempt
        .then(() => {
          setIsPlaying(true)
          setIsLoading(false)
        })
        .catch(() => {
          setIsPlaying(false)
          setIsLoading(false)
        })
    }
  }, [])

  const playLive = useCallback(
    (show) => {
      const track = {
        id: 'live',
        type: 'live',
        title: show?.title || 'CampusWave 107.7 FM',
        subtitle: show?.host
          ? `Live with ${show.host}`
          : 'Live radio · Campus culture',
        meta:
          show?.start && show?.end ? `${show.start} – ${show.end}` : '107.7 FM · Live',
        audioUrl: LIVE_STREAM_URL,
        cover: show?.image || DEFAULT_LIVE_TRACK.cover,
      }
      setCurrentTrack(track)
      loadAndPlay(track)
    },
    [loadAndPlay],
  )

  const playPodcast = useCallback(
    (podcast) => {
      const track = {
        id: podcast.id,
        type: 'podcast',
        title: podcast.title,
        subtitle: podcast.host ? `with ${podcast.host}` : 'U-Podcast',
        meta: `Episode ${podcast.episode} · ${podcast.duration}`,
        audioUrl: podcast.audioUrl,
        cover: podcast.image,
      }
      setCurrentTrack(track)
      loadAndPlay(track)
    },
    [loadAndPlay],
  )

  const togglePlay = useCallback(() => {
    const audio = audioRef.current
    if (!audio) return

    if (!audio.src) {
      playLive()
      return
    }

    if (audio.paused) {
      setIsLoading(true)
      const attempt = audio.play()
      if (attempt && typeof attempt.then === 'function') {
        attempt
          .then(() => {
            setIsPlaying(true)
            setIsLoading(false)
          })
          .catch(() => {
            setIsPlaying(false)
            setIsLoading(false)
          })
      }
    } else {
      audio.pause()
      setIsPlaying(false)
    }
  }, [playLive])

  const pause = useCallback(() => {
    audioRef.current?.pause()
    setIsPlaying(false)
  }, [])

  const setVolume = useCallback((value) => {
    const next = Math.min(1, Math.max(0, Number(value)))
    setVolumeState(next)
    if (next > 0) setIsMuted(false)
  }, [])

  const toggleMute = useCallback(() => {
    setIsMuted((muted) => !muted)
  }, [])

  const value = useMemo(
    () => ({
      currentTrack,
      isPlaying,
      isLoading,
      volume,
      isMuted,
      playLive,
      playPodcast,
      togglePlay,
      pause,
      setVolume,
      toggleMute,
    }),
    [
      currentTrack,
      isPlaying,
      isLoading,
      volume,
      isMuted,
      playLive,
      playPodcast,
      togglePlay,
      pause,
      setVolume,
      toggleMute,
    ],
  )

  return (
    <AudioPlayerContext.Provider value={value}>
      {children}
      <audio ref={audioRef} preload="none" />
    </AudioPlayerContext.Provider>
  )
}

export function useAudio() {
  const context = useContext(AudioPlayerContext)
  if (!context) {
    throw new Error('useAudio must be used inside an AudioProvider')
  }
  return context
}
