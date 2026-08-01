import { useEffect, useMemo, useState } from 'react'

const fullLetter = `Hi Absss,

I don't need a special day to tell you how I feel, but I'm so happy this one exists because it gives me a beautiful excuse to say it louder than usual: you are the best part of my everyday life.

You have turned ordinary moments into memories I will carry forever. The quiet days, the long calls, the little laughs, and the simple silences have all become sweeter because you are in them.

I love the way you care for people, the way you make everything feel lighter, and the way being near you feels like coming home. Thank you for choosing me, for staying, and for being exactly who you are.

So today, and every day after, I want you to know that I love you more than words can say.

With all my love`

export default function Home() {
  const [opened, setOpened] = useState(false)
  const [animating, setAnimating] = useState(false)
  const [displayedText, setDisplayedText] = useState('')
  const [skipTyping, setSkipTyping] = useState(false)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)
  const [typingKey, setTypingKey] = useState(0)
  const [typingFinished, setTypingFinished] = useState(false)

  const particles = useMemo(
    () =>
      Array.from({ length: 16 }, (_, index) => ({
        id: index,
        left: `${8 + (index % 8) * 11}%`,
        delay: `${index * 90}ms`,
        duration: `${2200 + (index % 4) * 300}ms`,
      })),
    []
  )

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    setPrefersReducedMotion(media.matches)
    const onChange = (event: MediaQueryListEvent) => setPrefersReducedMotion(event.matches)
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    if (!opened) {
      setDisplayedText('')
      setTypingFinished(false)
      setSkipTyping(false)
      return
    }

    if (prefersReducedMotion || skipTyping) {
      setDisplayedText(fullLetter)
      setTypingFinished(true)
      return
    }

    let index = 0
    setDisplayedText('')
    setTypingFinished(false)
    const timer = window.setInterval(() => {
      index += 1
      setDisplayedText(fullLetter.slice(0, index))
      if (index >= fullLetter.length) {
        window.clearInterval(timer)
        setTypingFinished(true)
      }
    }, 24)

    return () => window.clearInterval(timer)
  }, [opened, prefersReducedMotion, skipTyping, typingKey])

  const openLetter = () => {
    if (opened || animating) return
    setAnimating(true)
    setOpened(true)
    window.setTimeout(() => setAnimating(false), 1400)
  }

  const resetLetter = () => {
    setOpened(false)
    setAnimating(false)
    setSkipTyping(false)
    setTypingFinished(false)
    setDisplayedText('')
  }

  const replayLetter = () => {
    setSkipTyping(false)
    setTypingFinished(false)
    setDisplayedText('')
    setTypingKey((value) => value + 1)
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

        @keyframes sparkleBlink {
          0%, 100% { opacity: 0.25; transform: scale(0.9); }
          50% { opacity: 1; transform: scale(1.1); }
        }

        @keyframes glowPulse {
          0%, 100% { box-shadow: 0 0 0 0 rgba(167, 139, 250, 0.18); }
          50% { box-shadow: 0 0 0 18px rgba(167, 139, 250, 0); }
        }

        @keyframes envelopeOpen {
          0% { transform: perspective(900px) rotateX(0deg); }
          100% { transform: perspective(900px) rotateX(-16deg) translateY(-8px); }
        }

        @keyframes paperUnfold {
          0% { transform: translateY(24px) scale(0.92) rotate(-2deg); opacity: 0; }
          100% { transform: translateY(0) scale(1) rotate(0deg); opacity: 1; }
        }

        @keyframes floatLetter {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }

        @keyframes cursorBlink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }

        .animate-float-soft { animation: floatSoft 8s ease-in-out infinite; }
        .animate-drift-slow { animation: driftSlow 11s ease-in-out infinite; }
        .animate-sparkle { animation: sparkleBlink 2.3s ease-in-out infinite; }
        .animate-glow-pulse { animation: glowPulse 2.8s ease-in-out infinite; }
        .animate-envelope-open { animation: envelopeOpen 0.9s ease-out forwards; }
        .animate-paper-unfold { animation: paperUnfold 0.85s ease-out both; }
        .animate-float-letter { animation: floatLetter 4.2s ease-in-out infinite; }
        .animate-cursor { animation: cursorBlink 0.8s steps(1) infinite; }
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

      <div className="relative mx-auto flex max-w-6xl flex-col items-center text-center">
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-[#E9D5FF] bg-white/70 px-4 py-2 shadow-[0_12px_40px_rgba(167,139,250,0.14)] backdrop-blur-xl">
          <span className="text-lg">💌</span>
          <span className="text-sm font-semibold uppercase tracking-[0.24em] text-[#6E5CA8]">Love Letter</span>
        </div>

        <h2 className="max-w-3xl text-3xl font-semibold leading-tight tracking-[-0.02em] text-[#2E2A47] sm:text-4xl lg:text-5xl">
          <span className="bg-gradient-to-r from-[#C8B6FF] via-[#A78BFA] to-[#DDD6FE] bg-clip-text text-transparent">
            A Letter Straight From My Heart
          </span>
        </h2>

        <p className="mt-5 max-w-2xl text-lg leading-8 text-[#5F5877] sm:text-xl">
          Some feelings are too precious to be spoken, so I wrote them here for you.
        </p>

        <div className="relative mt-14 flex min-h-[560px] w-full items-center justify-center">
          <div className="absolute inset-x-0 top-8 mx-auto h-24 w-56 rounded-full bg-[#C8B6FF]/20 blur-[80px]" />
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            {particles.map((particle) => (
              <span
                key={particle.id}
                className="absolute top-[8%] text-lg text-[#A78BFA]/70"
                style={{ left: particle.left, animationDelay: particle.delay, animationDuration: particle.duration }}
              >
                ✦
              </span>
            ))}
          </div>

          {!opened ? (
            <button
              type="button"
              onClick={openLetter}
              aria-label="Open the love letter"
              className="group relative focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]"
            >
              <div className="animate-glow-pulse absolute inset-x-0 top-6 mx-auto h-14 w-40 rounded-full bg-[#E9D5FF]/70 blur-[45px]" />
              <div className="animate-float-soft relative w-[280px] rounded-[2rem] border border-[#E9D5FF] bg-white/70 p-4 shadow-[0_24px_70px_rgba(167,139,250,0.2)] backdrop-blur-xl transition duration-500 group-hover:-translate-y-2 group-hover:scale-[1.02] group-hover:shadow-[0_28px_80px_rgba(167,139,250,0.26)] sm:w-[320px]">
                <div className="relative overflow-hidden rounded-[1.5rem] border border-[#E9D5FF] bg-[linear-gradient(135deg,#FFFFFF_0%,#F7EFFF_55%,#E9D5FF_100%)] p-6">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.8),_transparent_55%)]" />
                  <div className="relative h-[300px] rounded-[1.25rem] border border-white/80 bg-white/45 p-5">
                    <div className="absolute left-1/2 top-[-18px] h-12 w-20 -translate-x-1/2 rounded-t-[1.2rem] bg-gradient-to-b from-[#E9D5FF] to-[#D8B4FE]" />
                    <div className="absolute left-1/2 top-[-26px] h-8 w-8 -translate-x-1/2 rounded-full border border-white/90 bg-white/80" />
                    <div className="absolute inset-x-6 top-8 h-24 rounded-[1rem] border border-[#E9D5FF] bg-white/50" />
                    <div className="absolute inset-x-8 bottom-8 h-12 rounded-full bg-gradient-to-r from-[#C8B6FF] via-[#D8B4FE] to-[#E9D5FF] opacity-70" />
                    <div className="absolute inset-x-0 bottom-0 h-24 rounded-b-[1.25rem] bg-[linear-gradient(180deg,transparent_0%,rgba(233,213,255,0.4)_100%)]" />
                    <div className="relative flex h-full items-center justify-center">
                      <div className="text-center">
                        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#E9D5FF] to-[#D8B4FE] text-2xl shadow-lg">💌</div>
                        <p className="mt-4 text-lg font-semibold text-[#2E2A47]">Open My Letter</p>
                        <p className="mt-2 text-sm text-[#6E5CA8]">A little piece of my heart for you</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </button>
          ) : (
            <div className="relative w-full max-w-4xl">
              <div className="absolute left-1/2 top-[-24px] z-20 h-7 w-7 -translate-x-1/2 rounded-full border border-white/90 bg-white/80 shadow-lg" />
              <div className="absolute inset-x-0 top-[-30px] mx-auto h-10 w-28 rounded-full bg-[#E9D5FF]/50 blur-[36px]" />

              <div className="relative mx-auto flex max-w-3xl flex-col items-center">
                <div className="animate-paper-unfold relative w-full rounded-[2rem] border border-[#E9D5FF] bg-[linear-gradient(135deg,#FFFFFF_0%,#FCF7FF_55%,#F2E6FF_100%)] p-4 shadow-[0_26px_80px_rgba(167,139,250,0.24)] backdrop-blur-xl">
                  <div className="absolute inset-0 rounded-[2rem] bg-[linear-gradient(135deg,rgba(255,255,255,0.45),transparent_32%,rgba(233,213,255,0.22))]" />
                  <div className="relative overflow-hidden rounded-[1.5rem] border border-white/80 bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.9),_rgba(233,213,255,0.35)_55%,_rgba(216,180,254,0.2)_100%)] p-6 sm:p-8">
                    <div className="absolute inset-0 opacity-40" style={{ backgroundImage: 'linear-gradient(120deg, rgba(255,255,255,0.8) 0%, transparent 40%, rgba(255,255,255,0.35) 100%), repeating-linear-gradient(0deg, rgba(167,139,250,0.06) 0 1px, transparent 1px 22px)' }} />
                    <div className="relative">
                      <div className="mb-6 flex items-center justify-between rounded-full border border-[#E9D5FF] bg-white/55 px-4 py-2 text-sm text-[#6E5CA8] backdrop-blur">
                        <span>August 1, 2026</span>
                        <span>With all my love</span>
                      </div>

                      <div className="space-y-6 text-left text-[1.02rem] leading-8 text-[#4C3F6D] sm:text-[1.08rem]">
                        <div className="h-px w-24 bg-gradient-to-r from-[#C8B6FF] to-transparent" />
                        <p className="whitespace-pre-line">
                          {displayedText}
                          {!typingFinished && !prefersReducedMotion && !skipTyping && (
                            <span className="ml-1 inline-block h-5 w-[2px] animate-cursor align-middle bg-[#A78BFA]" />
                          )}
                        </p>
                        <div className="h-px w-24 bg-gradient-to-r from-[#DDD6FE] to-transparent" />
                        <div className="pt-4 text-right">
                          <p className="font-serif text-2xl text-[#2E2A47]">- Vannekiks</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="absolute -right-6 top-10 hidden rotate-12 rounded-full border border-[#E9D5FF] bg-white/70 p-2 text-2xl text-[#A78BFA] shadow-xl backdrop-blur lg:block">✿</div>
                <div className="absolute -left-6 top-16 hidden -rotate-12 rounded-full border border-[#E9D5FF] bg-white/70 p-2 text-2xl text-[#A78BFA] shadow-xl backdrop-blur lg:block">✦</div>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={replayLetter}
                    className="rounded-full border border-white/70 bg-white/65 px-5 py-3 text-sm font-semibold text-[#4C3F6D] backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:bg-white/80"
                  >
                    💜 Read Again
                  </button>
                  <button
                    type="button"
                    className="rounded-full border border-white/70 bg-white/65 px-5 py-3 text-sm font-semibold text-[#4C3F6D] backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:bg-white/80"
                  >
                    📸 Back to Memories
                  </button>
                  <button
                    type="button"
                    onClick={resetLetter}
                    className="rounded-full border border-white/70 bg-white/65 px-5 py-3 text-sm font-semibold text-[#4C3F6D] backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:bg-white/80"
                  >
                    🎁 Open Gift Again
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
