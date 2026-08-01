import { useState } from 'react'
import heroImage from './images/image.png'
import Gallery from './Gallery'
import Gift from './Gift'
import Home from './Home'
import Music from './Music'
import Footer from './Footer'

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="relative min-h-screen overflow-hidden bg-[linear-gradient(135deg,#FAF7FF_0%,#F6F0FF_45%,#FCFAFF_100%)] text-[#2E2A47]">
      <style>{`
        @keyframes floatSoft {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          50% { transform: translateY(-14px) translateX(6px); }
        }

        @keyframes drift {
          0%, 100% { transform: translate3d(0,0,0) scale(1); }
          50% { transform: translate3d(18px,-12px,0) scale(1.03); }
        }

        @keyframes pulseGlow {
          0%, 100% { box-shadow: 0 0 0 0 rgba(167, 139, 250, 0.24); }
          50% { box-shadow: 0 0 0 12px rgba(167, 139, 250, 0); }
        }

        @keyframes rotateSlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes bounceSoft {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }

        @keyframes sparkle {
          0%, 100% { opacity: 0.35; transform: scale(0.9); }
          50% { opacity: 1; transform: scale(1.08); }
        }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(28px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .animate-float-soft { animation: floatSoft 7.5s ease-in-out infinite; }
        .animate-float-slow { animation: floatSoft 10s ease-in-out infinite; }
        .animate-drift { animation: drift 12s ease-in-out infinite; }
        .animate-pulse-glow { animation: pulseGlow 2.8s ease-in-out infinite; }
        .animate-rotate-slow { animation: rotateSlow 18s linear infinite; }
        .animate-bounce-soft { animation: bounceSoft 2.6s ease-in-out infinite; }
        .animate-sparkle { animation: sparkle 2.4s ease-in-out infinite; }
        .animate-fade-up { animation: fadeUp 0.9s ease-out both; }
      `}</style>

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-[-8%] top-[-6%] h-72 w-72 rounded-full bg-[#C8B6FF]/45 blur-[120px]" />
        <div className="absolute right-[-6%] top-[8%] h-80 w-80 rounded-full bg-[#E9D5FF]/55 blur-[140px]" />
        <div className="absolute bottom-[-8%] left-[10%] h-72 w-72 rounded-full bg-[#D8B4FE]/35 blur-[120px]" />
        <div className="absolute bottom-[6%] right-[16%] h-64 w-64 rounded-full bg-[#DDD6FE]/45 blur-[120px]" />

        <div className="animate-drift absolute left-[8%] top-[20%] h-28 w-28 rounded-full border border-white/70 bg-white/45 blur-[1px]" />
        <div className="animate-float-soft absolute right-[12%] top-[24%] h-20 w-20 rounded-full border border-[#A78BFA]/20 bg-[#E9D5FF]/60" />
        <div className="animate-float-slow absolute bottom-[18%] right-[10%] h-16 w-16 rounded-full border border-white/70 bg-white/50" />

        <div className="animate-sparkle absolute left-[14%] top-[18%] text-xl text-[#A78BFA]">✦</div>
        <div className="animate-sparkle absolute right-[20%] top-[34%] text-lg text-[#C8B6FF]">✿</div>
        <div className="animate-sparkle absolute bottom-[28%] left-[22%] text-lg text-[#A78BFA]">✧</div>
        <div className="animate-sparkle absolute bottom-[14%] right-[28%] text-lg text-[#C8B6FF]">✦</div>

        <div className="animate-bounce-soft absolute left-[20%] top-[58%] text-3xl text-[#A78BFA]/70">♡</div>
        <div className="animate-float-soft absolute right-[24%] top-[62%] text-2xl text-[#C8B6FF]/70">♡</div>
        <div className="animate-bounce-soft absolute left-[42%] top-[16%] text-2xl text-[#A78BFA]/50">❀</div>
      </div>

      <header className="sticky top-0 z-30 border-b border-white/40 bg-white/20 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
          <a href="#" className="text-lg font-semibold tracking-[0.25em] text-[#4C3F6D] uppercase">
            ♡
          </a>

          <div className="hidden items-center gap-6 text-sm font-medium text-[#4C3F6D]/80 md:flex">
            {['Home', 'Letter', 'Gift', 'Timeline', 'Memories', 'Music'].map((item) => (
              <a key={item} href="#" className="transition duration-300 hover:text-[#A78BFA]">
                {item}
              </a>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="rounded-full border border-white/70 bg-white/70 p-2 text-[#4C3F6D] shadow-sm backdrop-blur md:hidden"
            aria-label="Toggle menu"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
            </svg>
          </button>
        </nav>

        {menuOpen ? (
          <div className="border-t border-white/50 bg-white/70 px-6 py-4 backdrop-blur-xl md:hidden">
            <div className="flex flex-col gap-3 text-sm font-medium text-[#4C3F6D]">
              {['Home', 'Letter', 'Gift', 'Timeline', 'Memories', 'Music'].map((item) => (
                <a key={item} href="#" className="rounded-full px-3 py-2 transition hover:bg-[#F3E8FF]">
                  {item}
                </a>
              ))}
            </div>
          </div>
        ) : null}
      </header>

      <main className="relative mx-auto flex min-h-[calc(100vh-72px)] max-w-7xl flex-col items-center justify-center px-6 py-16 lg:flex-row lg:px-10 lg:py-20">
        <section className="w-full max-w-2xl text-center lg:text-left">
          <div className="animate-pulse-glow mb-6 inline-flex items-center gap-2 rounded-full border border-[#E9D5FF] bg-white/70 px-4 py-2 shadow-[0_10px_40px_rgba(167,139,250,0.16)] backdrop-blur-xl">
            <span className="text-lg">💜</span>
            <span className="text-sm font-semibold tracking-[0.24em] text-[#6E5CA8] uppercase">
              Happy National Girlfriend Day
            </span>
          </div>

          <h1 className="animate-fade-up text-4xl font-semibold leading-[0.95] tracking-[-0.03em] text-[#2E2A47] sm:text-5xl lg:text-7xl">
            <span className="block bg-gradient-to-r from-[#C8B6FF] via-[#A78BFA] to-[#DDD6FE] bg-clip-text text-transparent">
              To the Most Beautiful Person in My World
            </span>
          </h1>

          <p className="animate-fade-up mx-auto mt-6 max-w-xl text-lg leading-8 text-[#5F5877] sm:text-xl lg:mx-0 lg:max-w-lg">
            Every moment with you is a memory I treasure. Thank you for bringing happiness, warmth, and endless love into my life.
          </p>

          <div className="animate-fade-up mt-8 flex flex-col justify-center gap-4 sm:flex-row lg:justify-start">
            <a
              href="#"
              className="rounded-full bg-gradient-to-r from-[#C8B6FF] via-[#B89CFF] to-[#A78BFA] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_16px_40px_rgba(167,139,250,0.28)] transition duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:shadow-[0_24px_60px_rgba(167,139,250,0.36)]"
            >
              Explore Our Memories
            </a>
            <a
              href="#"
              className="rounded-full border border-white/80 bg-white/50 px-7 py-3.5 text-sm font-semibold text-[#4C3F6D] backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:bg-white/80"
            >
              My Letter
            </a>
          </div>

          <div className="animate-fade-up mt-10 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            {['Forever cherished', 'Softly loved', 'Always adored'].map((item) => (
              <span key={item} className="rounded-full border border-[#E9D5FF] bg-white/60 px-3.5 py-2 text-sm text-[#6E5CA8] backdrop-blur">
                {item}
              </span>
            ))}
          </div>
        </section>

        <section className="relative mt-14 w-full max-w-xl lg:mt-0">
          <div className="absolute -left-4 -top-6 h-24 w-24 rounded-full bg-[#C8B6FF]/35 blur-[70px]" />
          <div className="absolute right-5 top-4 h-28 w-28 rounded-full bg-[#DDD6FE]/45 blur-[80px]" />

          <div className="animate-float-slow relative overflow-hidden rounded-[2rem] border border-white/80 bg-white/70 p-3 shadow-[0_30px_90px_rgba(167,139,250,0.24)] backdrop-blur-xl">
            <div className="relative isolate overflow-hidden rounded-[1.7rem] border border-[#E9D5FF] bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.95),_rgba(233,213,255,0.8)_55%,_rgba(216,180,254,0.45)_100%)] p-6 sm:p-8">
              <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(255,255,255,0.35),transparent)]" />
              <div className="absolute left-5 top-5 text-2xl text-[#A78BFA]">♡</div>
              <div className="absolute right-7 top-7 text-2xl text-[#A78BFA]">✿</div>
              <div className="absolute left-8 bottom-7 text-xl text-[#C8B6FF]">✨</div>
              <div className="absolute right-5 bottom-6 text-xl text-[#C8B6FF]">❀</div>

              <div className="relative flex min-h-[460px] items-center justify-center">
                <div className="animate-float-soft relative flex h-[290px] w-[230px] items-center justify-center overflow-hidden rounded-[2rem] border border-white/90 bg-white/80 shadow-[0_20px_60px_rgba(167,139,250,0.22)] backdrop-blur-md sm:h-[320px] sm:w-[260px]">
                  <div className="absolute inset-0 rounded-[2rem] border border-[#E9D5FF]" />
                  <div className="absolute -left-6 top-12 h-20 w-20 rounded-full bg-[#E9D5FF]/70 blur-3xl" />
                  <div className="absolute bottom-8 right-4 h-16 w-16 rounded-full bg-[#DDD6FE]/80 blur-2xl" />
                  <div className="relative z-10 h-full w-full text-center">
                    <img
                      src={heroImage}
                      alt="Lovely romantic portrait"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Gallery />
      <Gift />
       <Home />
       <Music/>
       <Footer />
    </div>
  )
}

export default App
