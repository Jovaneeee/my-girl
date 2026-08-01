import { useEffect, useMemo, useRef, useState } from 'react'

type MemoryCardProps = {
  icon: string
  title: string
  description: string
}

const memoryCards: MemoryCardProps[] = [
  {
    icon: '💜',
    title: 'Countless Memories',
    description: 'Every moment with you is a treasure.',
  },
  {
    icon: '✨',
    title: 'Endless Love',
    description: 'Thank you for filling my life with happiness.',
  },
  {
    icon: '∞',
    title: 'Always & Forever',
    description: 'No matter where life takes us, I will always choose you.',
  },
  {
    icon: '🌸',
    title: 'Our Beautiful Story',
    description: 'Still writing our story, one beautiful day at a time.',
  },
]

const footerLinks = ['Home', 'Gallery', 'Gift', 'Love Letter', 'Music', 'Timeline']

export default function Footer() {
  const [visible, setVisible] = useState(false)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)
  const sectionRef = useRef<HTMLElement | null>(null)

  const particles = useMemo(
    () =>
      Array.from({ length: 18 }, (_, index) => ({
        id: index,
        left: `${8 + (index % 8) * 11}%`,
        top: `${10 + (index % 5) * 16}%`,
        delay: `${index * 180}ms`,
        duration: `${2600 + (index % 4) * 400}ms`,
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
    const node = sectionRef.current
    if (!node) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2 }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[linear-gradient(135deg,#FAF7FF_0%,#F6F0FF_45%,#FCFAFF_100%)] px-4 py-16 text-[#2E2A47] sm:px-6 lg:px-8 lg:py-24"
    >
      <style>{`
        @keyframes floatSoft {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          50% { transform: translateY(-12px) translateX(6px); }
        }

        @keyframes driftSlow {
          0%, 100% { transform: translate3d(0,0,0) scale(1); }
          50% { transform: translate3d(14px,-10px,0) scale(1.02); }
        }

        @keyframes sparkleBlink {
          0%, 100% { opacity: 0.25; transform: scale(0.9); }
          50% { opacity: 1; transform: scale(1.08); }
        }

        @keyframes glowPulse {
          0%, 100% { box-shadow: 0 0 0 0 rgba(167, 139, 250, 0.18); }
          50% { box-shadow: 0 0 0 16px rgba(167, 139, 250, 0); }
        }

        @keyframes pulseScale {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.04); }
        }

        @keyframes rotateSoft {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes fallSlow {
          0% { transform: translateY(-10px) translateX(0) rotate(0deg); opacity: 0; }
          20% { opacity: 1; }
          100% { transform: translateY(90vh) translateX(16px) rotate(12deg); opacity: 0; }
        }

        .animate-float-soft { animation: floatSoft 8s ease-in-out infinite; }
        .animate-drift-slow { animation: driftSlow 10s ease-in-out infinite; }
        .animate-sparkle { animation: sparkleBlink 2.2s ease-in-out infinite; }
        .animate-glow-pulse { animation: glowPulse 2.9s ease-in-out infinite; }
        .animate-pulse-scale { animation: pulseScale 2.4s ease-in-out infinite; }
        .animate-rotate-soft { animation: rotateSoft 14s linear infinite; }
        .animate-fade-up { animation: fadeUp 0.9s ease-out both; }
        .animate-fall-slow { animation: fallSlow 6.5s linear infinite; }
      `}</style>

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-[-8%] top-[-8%] h-80 w-80 rounded-full bg-[#C8B6FF]/40 blur-[140px]" />
        <div className="absolute right-[-6%] top-[6%] h-96 w-96 rounded-full bg-[#E9D5FF]/50 blur-[160px]" />
        <div className="absolute bottom-[-8%] left-[10%] h-72 w-72 rounded-full bg-[#D8B4FE]/35 blur-[130px]" />
        <div className="absolute bottom-[10%] right-[12%] h-64 w-64 rounded-full bg-[#DDD6FE]/40 blur-[120px]" />

        <div className="animate-float-soft absolute left-[10%] top-[18%] text-2xl text-[#A78BFA]/70">♡</div>
        <div className="animate-float-soft absolute right-[15%] top-[20%] text-2xl text-[#C8B6FF]/70">✿</div>
        <div className="animate-sparkle absolute left-[16%] top-[30%] text-lg text-[#A78BFA]">✦</div>
        <div className="animate-sparkle absolute right-[18%] top-[36%] text-lg text-[#C8B6FF]">✧</div>
        <div className="animate-sparkle absolute bottom-[24%] left-[22%] text-lg text-[#A78BFA]">✦</div>
        <div className="animate-float-soft absolute bottom-[16%] right-[24%] text-2xl text-[#A78BFA]/60">❀</div>
        <div className="animate-fall-slow absolute left-[8%] top-[-20%] text-xl text-[#A78BFA]/70" style={{ animationDelay: '0s' }}>✧</div>
        <div className="animate-fall-slow absolute left-[38%] top-[-20%] text-lg text-[#C8B6FF]/80" style={{ animationDelay: '1.8s' }}>✦</div>
        <div className="animate-fall-slow absolute right-[16%] top-[-20%] text-xl text-[#A78BFA]/70" style={{ animationDelay: '3.2s' }}>❀</div>
      </div>

      <div className={`relative mx-auto flex min-h-[90vh] max-w-6xl flex-col items-center justify-center transition-all duration-700 ${visible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#E9D5FF] bg-white/70 px-4 py-2 shadow-[0_14px_40px_rgba(167,139,250,0.14)] backdrop-blur-xl">
          <span className="text-lg">💜</span>
          <span className="text-sm font-semibold uppercase tracking-[0.24em] text-[#6E5CA8]">Thank You</span>
        </div>

        <h2 className="max-w-4xl text-center text-4xl font-semibold leading-[1.05] tracking-[-0.02em] text-[#2E2A47] sm:text-5xl lg:text-6xl">
          <span className="block bg-gradient-to-r from-[#C8B6FF] via-[#A78BFA] to-[#DDD6FE] bg-clip-text text-transparent">
            Thank You For Being
          </span>
          <span className="mt-2 block bg-gradient-to-r from-[#DDD6FE] via-[#C8B6FF] to-[#A78BFA] bg-clip-text text-transparent">
            Part Of My Life
          </span>
        </h2>

        <p className="mt-6 max-w-[700px] text-center text-lg leading-8 text-[#5F5877] sm:text-xl">
          Happy National Girlfriend Day ❤️ — here&apos;s to every ordinary day we make extraordinary, together.
        </p>

        <div className="relative mt-10 flex items-center justify-center">
          <div className="absolute inset-x-0 top-1/2 h-24 -translate-y-1/2 rounded-full bg-[#C8B6FF]/20 blur-[70px]" />
          <div className="relative flex h-36 w-36 items-center justify-center rounded-full border border-[#E9D5FF] bg-white/70 shadow-[0_24px_70px_rgba(167,139,250,0.18)] backdrop-blur-xl">
            <div className="animate-rotate-soft absolute inset-0 rounded-full border border-dashed border-[#D8B4FE]/70" />
            <div className="animate-pulse-scale relative flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-[#E9D5FF] via-[#D8B4FE] to-[#C8B6FF] text-4xl shadow-[0_16px_40px_rgba(167,139,250,0.25)]">
              ❤
            </div>
          </div>
          <div className="absolute -bottom-6 left-1/2 h-10 w-28 -translate-x-1/2 rounded-full bg-[#D8B4FE]/40 blur-[24px]" />
        </div>

        <div className="mt-12 grid w-full gap-4 md:grid-cols-2 xl:grid-cols-4">
          {memoryCards.map((card, index) => (
            <article
              key={card.title}
              className={`rounded-[1.6rem] border border-[#E9D5FF] bg-white/60 p-5 text-left shadow-[0_20px_55px_rgba(167,139,250,0.12)] backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:shadow-[0_24px_70px_rgba(167,139,250,0.2)] ${visible ? 'animate-fade-up' : ''}`}
              style={{ animationDelay: `${index * 120}ms` }}
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#E9D5FF] to-[#D8B4FE] text-xl shadow-lg">
                {card.icon}
              </div>
              <h3 className="mt-4 text-lg font-semibold text-[#2E2A47]">{card.title}</h3>
              <p className="mt-2 text-sm leading-7 text-[#5F5877]">{card.description}</p>
            </article>
          ))}
        </div>
      </div>

      <div className={`relative mt-14 transition-all duration-700 ${visible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
        <div className="mx-auto mb-6 max-w-3xl rounded-full border border-[#E9D5FF] bg-white/70 px-4 py-2 text-center text-sm font-medium text-[#6E5CA8] shadow-[0_10px_30px_rgba(167,139,250,0.12)] backdrop-blur">
          Every ending is simply the beginning of another beautiful memory.
        </div>

        <div className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-[#E9D5FF] bg-white/70 px-4 py-2 text-sm font-semibold uppercase tracking-[0.24em] text-[#6E5CA8] shadow-[0_10px_30px_rgba(167,139,250,0.12)] backdrop-blur">
          <span>💜</span>
          <span>Happy National Girlfriend Day</span>
        </div>

        <footer className="overflow-hidden rounded-[2rem] border border-white/40 bg-[linear-gradient(135deg,#4C3F6D_0%,#6D5A93_45%,#362A52_100%)] px-6 py-8 text-white shadow-[0_24px_80px_rgba(71,55,113,0.25)] sm:px-8 lg:px-10">
          <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr_1fr]">
            <div>
              <div className="text-xl font-semibold tracking-[0.2em] text-white/90 uppercase">♡ Lavender Love</div>
              <p className="mt-4 max-w-md text-sm leading-7 text-white/80">
                A little place I created, just for you. Filled with memories, laughter, and every beautiful moment we&apos;ve shared together.
              </p>
              <div className="mt-5 flex items-center gap-3">
                {['♡', '✦', '✿', '❀'].map((icon) => (
                  <span key={icon} className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/10 text-lg backdrop-blur">
                    {icon}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-base font-semibold uppercase tracking-[0.24em] text-white/90">Quick Navigation</h4>
              <ul className="mt-4 space-y-3 text-sm text-white/80">
                {footerLinks.map((link) => (
                  <li key={link}>
                    <a href="#" className="transition hover:text-white">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-sm leading-8 text-white/80">
                No matter where life takes us, you&apos;ll always have a special place in my heart.
              </p>
            </div>
          </div>

          <div className="mt-8 border-t border-white/20 pt-6 text-center text-sm text-white/70">
            <p>Made with Vannekiks with all my love, just for you. 💜</p>
            <p className="mt-2">© 2026 Lavender Love. All Rights Reserved.</p>
          </div>
        </footer>
      </div>
    </section>
  )
}
