import { useEffect, useRef, useState } from 'react'
import cover1 from './images/1.jpg'
import cover2 from './images/2.jpg'
import cover3 from './images/3.jpg'
import cover4 from './images/4.jpg'

type Song = {
  id: number
  title: string
  artist: string
  album: string
  duration: string
  cover: string
  audio: string
  lyrics: string
}

const songs: Song[] = [
  {
    id: 1,
    title: 'Until I Found You',
    artist: 'Stephen Sanchez',
    album: 'Angel Face',
    duration: '2:56',
    cover: cover1,
    audio: 'https://d500.d2mefast.net/tb/7/f7/stephen_sanchez_until_i_found_you_official_video_mp3_20855.mp3?play',
    lyrics: 'Every melody feels like a memory softly returning to me.\nWhen I hear your name, the whole room glows with warmth.',
  },
  {
    id: 2,
    title: 'Golden Hour',
    artist: 'JVKE',
    album: 'This Is Fine',
    duration: '3:29',
    cover: cover2,
    audio: 'https://d500.d2mefast.net/tb/1/2a/jvke_golden_hour_lyrics_mp3_21021.mp3?play',
    lyrics: 'The light around us feels like a promise.\nAnd every beat carries your gentle warmth.',
  },
  {
    id: 3,
    title: 'Lover',
    artist: 'Taylor Swift',
    album: 'Lover',
    duration: '3:41',
    cover: cover3,
    audio: 'https://d500.d2mefast.net/tb/9/8e/taylor_swift_lover_mp3_21098.mp3?play',
    lyrics: 'My heart sings softly whenever I think of you.\nLove feels like home, and home feels like your smile.',
  },

  {
    id: 4,
    title: 'Can’t Help Falling in Love',
    artist: 'Elvis Presley',
    album: 'Blue Moon',
    duration: '2:20',
    cover: cover4,
    audio: 'https://d500.d2mefast.net/tb/6/5b/elvis_presley_can_t_help_falling_in_love_lyrics_mp3_21935.mp3?play',
    lyrics: 'The world slows down when your name is in the air.\nAnd my heart leans gently toward you.',
  }
]

const formatTime = (value: number) => {
  const mins = Math.floor(value / 60)
  const secs = Math.floor(value % 60)
  return `${mins}:${secs.toString().padStart(2, '0')}`
}

export default function Music() {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [currentSongIndex, setCurrentSongIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(0.7)
  const [isMuted, setIsMuted] = useState(false)
  const [showLyrics, setShowLyrics] = useState(false)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)

  const currentSong = songs[currentSongIndex]
  const isActive = isPlaying && !prefersReducedMotion

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    setPrefersReducedMotion(media.matches)
    const onChange = (event: MediaQueryListEvent) => setPrefersReducedMotion(event.matches)
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const onLoadedMetadata = () => setDuration(audio.duration)
    const onTimeUpdate = () => setCurrentTime(audio.currentTime)
    const onEnded = () => {
      setCurrentSongIndex((prev) => (prev + 1) % songs.length)
      setCurrentTime(0)
    }

    audio.addEventListener('loadedmetadata', onLoadedMetadata)
    audio.addEventListener('timeupdate', onTimeUpdate)
    audio.addEventListener('ended', onEnded)

    return () => {
      audio.removeEventListener('loadedmetadata', onLoadedMetadata)
      audio.removeEventListener('timeupdate', onTimeUpdate)
      audio.removeEventListener('ended', onEnded)
    }
  }, [currentSongIndex])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    audio.src = currentSong.audio
    audio.load()
    if (isPlaying) {
      void audio.play().catch(() => setIsPlaying(false))
    }
  }, [currentSongIndex, currentSong.audio, isPlaying])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    audio.volume = isMuted ? 0 : volume
  }, [volume, isMuted])

  const togglePlay = () => {
    const audio = audioRef.current
    if (!audio) return
    if (isPlaying) {
      audio.pause()
      setIsPlaying(false)
    } else {
      void audio.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false))
    }
  }

  const changeSong = (direction: number) => {
    const nextIndex = (currentSongIndex + direction + songs.length) % songs.length
    setCurrentSongIndex(nextIndex)
    setCurrentTime(0)
    setDuration(0)
    setIsPlaying(true)
  }

  const handleSeek = (event: React.ChangeEvent<HTMLInputElement>) => {
    const audio = audioRef.current
    if (!audio) return
    const nextTime = Number(event.target.value)
    audio.currentTime = nextTime
    setCurrentTime(nextTime)
  }

  const handleVolume = (event: React.ChangeEvent<HTMLInputElement>) => {
    const nextVolume = Number(event.target.value)
    setVolume(nextVolume)
    if (nextVolume === 0) setIsMuted(true)
    else if (isMuted) setIsMuted(false)
  }

  const toggleMute = () => {
    setIsMuted((prev) => !prev)
  }

  return (
    <section className="relative overflow-hidden bg-[linear-gradient(135deg,#FAF7FF_0%,#F6F0FF_45%,#FCFAFF_100%)] px-4 py-20 text-[#2E2A47] sm:px-6 lg:px-8 lg:py-24">
      <style>{`
        @keyframes floatSoft {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          50% { transform: translateY(-12px) translateX(6px); }
        }

        @keyframes driftSlow {
          0%, 100% { transform: translate3d(0,0,0) scale(1); }
          50% { transform: translate3d(16px,-10px,0) scale(1.03); }
        }

        @keyframes glowPulse {
          0%, 100% { box-shadow: 0 0 0 0 rgba(167, 139, 250, 0.18); }
          50% { box-shadow: 0 0 0 18px rgba(167, 139, 250, 0); }
        }

        @keyframes shimmer {
          0% { transform: translateX(-120%); }
          100% { transform: translateX(140%); }
        }

        @keyframes pulseScale {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.04); }
        }

        @keyframes equalizer {
          0%, 100% { transform: scaleY(0.4); }
          50% { transform: scaleY(1); }
        }

        @keyframes wave {
          0%, 100% { transform: translateX(0); opacity: 0.3; }
          50% { transform: translateX(8px); opacity: 0.8; }
        }

        @keyframes sparkleBlink {
          0%, 100% { opacity: 0.25; transform: scale(0.9); }
          50% { opacity: 1; transform: scale(1.08); }
        }

        .animate-float-soft { animation: floatSoft 8s ease-in-out infinite; }
        .animate-drift-slow { animation: driftSlow 10s ease-in-out infinite; }
        .animate-glow-pulse { animation: glowPulse 2.8s ease-in-out infinite; }
        .animate-shimmer { animation: shimmer 2.4s linear infinite; }
        .animate-pulse-scale { animation: pulseScale 2.2s ease-in-out infinite; }
        .animate-equalizer { animation: equalizer 0.8s ease-in-out infinite; }
        .animate-wave { animation: wave 1.6s ease-in-out infinite; }
        .animate-sparkle { animation: sparkleBlink 2.3s ease-in-out infinite; }
      `}</style>

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-[-8%] top-[-8%] h-72 w-72 rounded-full bg-[#C8B6FF]/40 blur-[130px]" />
        <div className="absolute right-[-4%] top-[8%] h-80 w-80 rounded-full bg-[#E9D5FF]/50 blur-[140px]" />
        <div className="absolute bottom-[-8%] left-[10%] h-72 w-72 rounded-full bg-[#D8B4FE]/35 blur-[120px]" />
        <div className="absolute bottom-[10%] right-[12%] h-64 w-64 rounded-full bg-[#DDD6FE]/40 blur-[110px]" />

        <div className="animate-float-soft absolute left-[10%] top-[18%] text-2xl text-[#A78BFA]/70">♡</div>
        <div className="animate-float-soft absolute right-[16%] top-[24%] text-2xl text-[#C8B6FF]/70">✿</div>
        <div className="animate-sparkle absolute left-[18%] top-[30%] text-lg text-[#A78BFA]">✦</div>
        <div className="animate-sparkle absolute right-[22%] top-[38%] text-lg text-[#C8B6FF]">✧</div>
        <div className="animate-sparkle absolute bottom-[24%] left-[26%] text-lg text-[#A78BFA]">✦</div>
        <div className="animate-float-soft absolute bottom-[16%] right-[28%] text-2xl text-[#A78BFA]/60">❀</div>
      </div>

      <div className="relative mx-auto flex max-w-7xl flex-col items-center text-center">
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-[#E9D5FF] bg-white/70 px-4 py-2 shadow-[0_12px_40px_rgba(167,139,250,0.14)] backdrop-blur-xl">
          <span className="text-lg">🎵</span>
          <span className="text-sm font-semibold uppercase tracking-[0.24em] text-[#6E5CA8]">Our Soundtrack</span>
        </div>

        <h2 className="max-w-3xl text-3xl font-semibold leading-tight tracking-[-0.02em] text-[#2E2A47] sm:text-4xl lg:text-5xl">
          <span className="bg-gradient-to-r from-[#C8B6FF] via-[#A78BFA] to-[#DDD6FE] bg-clip-text text-transparent">
            Every Song Reminds Me of You
          </span>
        </h2>

        <p className="mt-5 max-w-2xl text-lg leading-8 text-[#5F5877] sm:text-xl">
          Every melody tells a story, and every lyric reminds me of the beautiful moments we&apos;ve shared together.
        </p>

        <div className="mt-12 grid w-full gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
          <div className="relative overflow-hidden rounded-[2rem] border border-[#E9D5FF] bg-white/65 p-4 shadow-[0_24px_80px_rgba(167,139,250,0.18)] backdrop-blur-xl sm:p-6">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.8),_transparent_55%)]" />
            <div className="relative grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
              <div className="relative">
                <div className={`relative overflow-hidden rounded-[1.8rem] border border-[#E9D5FF] bg-white/70 p-3 shadow-[0_20px_60px_rgba(167,139,250,0.2)] ${isActive ? 'animate-pulse-scale' : ''}`}>
                  <div className="absolute inset-0 overflow-hidden">
                    <div className="animate-shimmer absolute inset-y-0 left-[-60%] w-1/2 rotate-12 bg-white/40" />
                  </div>
                  <img src={currentSong.cover} alt={currentSong.title} className="h-full min-h-[280px] w-full rounded-[1.3rem] object-cover" />
                  <div className="absolute inset-x-4 bottom-4 rounded-full border border-white/80 bg-white/60 px-4 py-2 text-center text-sm font-semibold text-[#6E5CA8] backdrop-blur">
                    Our Favorite Song
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-center gap-2">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <span
                      key={index}
                      className={`h-3 w-2 rounded-full bg-gradient-to-t from-[#C8B6FF] to-[#A78BFA] ${isActive ? 'animate-equalizer' : ''}`}
                      style={{ animationDelay: `${index * 120}ms` }}
                    />
                  ))}
                </div>
              </div>

              <div className="flex flex-col justify-between">
                <div>
                  <div className="mb-4 flex items-center justify-between rounded-full border border-[#E9D5FF] bg-white/60 px-3 py-2 text-sm text-[#6E5CA8] backdrop-blur">
                    <span>Now Playing</span>
                    <span className="rounded-full bg-[#E9D5FF] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em]">Love</span>
                  </div>

                  <h3 className="text-2xl font-semibold text-[#2E2A47] sm:text-[1.7rem]">{currentSong.title}</h3>
                  <p className="mt-2 text-base text-[#6B5D84]">{currentSong.artist}</p>
                  <p className="mt-1 text-sm text-[#8E80A8]">{currentSong.album}</p>
                </div>

                <div className="mt-6">
                  <div className="mb-3 flex items-center justify-between text-sm text-[#6B5D84]">
                    <span>{formatTime(currentTime)}</span>
                    <span>{formatTime(duration || Number(currentSong.duration.split(':')[0]) * 60 + Number(currentSong.duration.split(':')[1]))}</span>
                  </div>

                  <input
                    type="range"
                    min="0"
                    max={duration || 240}
                    value={currentTime}
                    onChange={handleSeek}
                    className="h-2 w-full cursor-pointer appearance-none rounded-full bg-gradient-to-r from-[#C8B6FF] via-[#D8B4FE] to-[#A78BFA] accent-[#A78BFA]"
                  />
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:justify-start">
                  {[
                    { label: 'Previous', icon: '⏮', action: () => changeSong(-1) },
                    { label: isPlaying ? 'Pause' : 'Play', icon: isPlaying ? '⏸' : '▶', action: togglePlay },
                    { label: 'Next', icon: '⏭', action: () => changeSong(1) },
                    { label: 'Repeat', icon: '↺', action: () => setCurrentSongIndex(currentSongIndex) },
                    { label: 'Shuffle', icon: '↻', action: () => setCurrentSongIndex(Math.floor(Math.random() * songs.length)) },
                    { label: 'Favorite', icon: '♡', action: () => undefined },
                  ].map((button) => (
                    <button
                      key={button.label}
                      type="button"
                      onClick={button.action}
                      aria-label={button.label}
                      className="rounded-full border border-[#E9D5FF] bg-white/75 p-3 text-lg text-[#6E5CA8] shadow-[0_10px_25px_rgba(167,139,250,0.12)] transition duration-300 hover:-translate-y-1 hover:scale-[1.05] hover:bg-white"
                    >
                      {button.icon}
                    </button>
                  ))}
                </div>

                <div className="mt-6 flex items-center gap-3">
                  <button type="button" onClick={toggleMute} aria-label={isMuted ? 'Unmute' : 'Mute'} className="text-xl text-[#6E5CA8]">
                    {isMuted ? '🔇' : '🔊'}
                  </button>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.01"
                    value={isMuted ? 0 : volume}
                    onChange={handleVolume}
                    className="h-2 w-full cursor-pointer appearance-none rounded-full bg-gradient-to-r from-[#E9D5FF] to-[#D8B4FE] accent-[#A78BFA]"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-5">
            <div className="overflow-hidden rounded-[1.8rem] border border-[#E9D5FF] bg-white/65 p-4 shadow-[0_18px_60px_rgba(167,139,250,0.16)] backdrop-blur-xl">
              <div className="flex items-center justify-between">
                <h4 className="text-lg font-semibold text-[#2E2A47]">Playlist</h4>
                <span className="text-sm text-[#6B5D84]">{songs.length} songs</span>
              </div>
              <div className="mt-4 space-y-2">
                {songs.map((song, index) => (
                  <button
                    key={song.id}
                    type="button"
                    onClick={() => setCurrentSongIndex(index)}
                    className={`flex w-full items-center justify-between rounded-[1rem] border px-3 py-3 text-left transition ${currentSongIndex === index ? 'border-[#A78BFA] bg-[#F4ECFF]' : 'border-transparent bg-white/55 hover:border-[#E9D5FF]'}`}
                  >
                    <div>
                      <p className="font-medium text-[#2E2A47]">{song.title}</p>
                      <p className="text-sm text-[#6B5D84]">{song.artist}</p>
                    </div>
                    <span className="text-sm text-[#6E5CA8]">{song.duration}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="overflow-hidden rounded-[1.8rem] border border-[#E9D5FF] bg-white/65 p-4 shadow-[0_18px_60px_rgba(167,139,250,0.16)] backdrop-blur-xl">
              <button
                type="button"
                onClick={() => setShowLyrics((prev) => !prev)}
                className="flex w-full items-center justify-between text-left"
                aria-expanded={showLyrics}
              >
                <span className="text-lg font-semibold text-[#2E2A47]">Lyrics & Message</span>
                <span className="text-xl text-[#A78BFA]">{showLyrics ? '−' : '+'}</span>
              </button>

              {showLyrics ? (
                <div className="mt-4 rounded-[1.2rem] border border-[#E9D5FF] bg-[radial-gradient(circle_at_top_left,_#ffffff,_#F6EFFF_65%,_#EEE0FF_100%)] p-4 text-left text-sm leading-7 text-[#4C3F6D]">
                  <p className="whitespace-pre-line">{currentSong.lyrics}</p>
                  <div className="mt-4 border-t border-[#E9D5FF] pt-3 text-sm text-[#6B5D84]">
                    This song will always remind me of you, because every beat carries a memory of us.
                  </div>
                </div>
              ) : null}
            </div>

            <div className="rounded-[1.8rem] border border-[#E9D5FF] bg-white/65 p-5 text-left shadow-[0_18px_60px_rgba(167,139,250,0.16)] backdrop-blur-xl">
              <p className="text-base leading-8 text-[#5F5877]">
                Every beat feels like a soft memory, and every note brings me closer to the beautiful love we share.
              </p>
            </div>
          </div>
        </div>
      </div>

      <audio ref={audioRef} preload="metadata" />
    </section>
  )
}
