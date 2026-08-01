import { useState } from 'react'
import giftImage from './images/image.png'

type GiftProps = {
  title?: string
  message?: string
}

export default function Gift({
}: GiftProps) {
  const [opened, setOpened] = useState(false)
  const [animating, setAnimating] = useState(false)

  const toggleGift = () => {
    if (animating) return

    setAnimating(true)
    setOpened((current) => !current)
    window.setTimeout(() => setAnimating(false), 900)
  }

  return (
    <section className="relative bg-[linear-gradient(135deg,#FAF7FF_0%,#F6F0FF_45%,#FCFAFF_100%)] px-4 py-20 text-[#2E2A47] sm:px-6 lg:px-8 lg:py-24">
      <style>{`
        @keyframes floatSoft {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          50% { transform: translateY(-12px) translateX(6px); }
        }

        @keyframes glowPulse {
          0%, 100% { box-shadow: 0 0 0 0 rgba(167, 139, 250, 0.18); }
          50% { box-shadow: 0 0 0 18px rgba(167, 139, 250, 0); }
        }

        @keyframes shineFloat {
          0%, 100% { transform: translateY(0px) rotate(0deg); opacity: 0.4; }
          50% { transform: translateY(-10px) rotate(8deg); opacity: 1; }
        }

        @keyframes bouncePop {
          0%, 100% { transform: translateY(0) scale(1); }
          50% { transform: translateY(-10px) scale(1.03); }
        }

        @keyframes shake {
          0%, 100% { transform: rotate(0deg); }
          25% { transform: rotate(-2deg); }
          75% { transform: rotate(2deg); }
        }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(18px) scale(0.95); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }

        @keyframes sparkleBlink {
          0%, 100% { opacity: 0.25; transform: scale(0.9); }
          50% { opacity: 1; transform: scale(1.1); }
        }

        @keyframes liftLid {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(-12deg) translateY(-12px); }
        }

        @keyframes ribbonLoosen {
          0% { transform: translateY(0) scale(1); }
          100% { transform: translateY(6px) scale(0.96); }
        }

        .animate-float-soft { animation: floatSoft 7s ease-in-out infinite; }
        .animate-glow-pulse { animation: glowPulse 2.8s ease-in-out infinite; }
        .animate-shine-float { animation: shineFloat 2.6s ease-in-out infinite; }
        .animate-bounce-pop { animation: bouncePop 0.8s ease-in-out 1; }
        .animate-shake { animation: shake 0.45s ease-in-out 1; }
        .animate-fade-up { animation: fadeUp 0.7s ease-out both; }
        .animate-sparkle { animation: sparkleBlink 2s ease-in-out infinite; }
        .animate-lift-lid { animation: liftLid 0.8s ease-out forwards; }
        .animate-ribbon-loosen { animation: ribbonLoosen 0.8s ease-out forwards; }
      `}</style>

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-[-6%] top-[-6%] h-72 w-72 rounded-full bg-[#C8B6FF]/40 blur-[130px]" />
        <div className="absolute right-[-4%] top-[8%] h-80 w-80 rounded-full bg-[#E9D5FF]/50 blur-[140px]" />
        <div className="absolute bottom-[-6%] left-[8%] h-72 w-72 rounded-full bg-[#D8B4FE]/35 blur-[120px]" />
        <div className="absolute bottom-[10%] right-[12%] h-64 w-64 rounded-full bg-[#DDD6FE]/40 blur-[110px]" />

        <div className="animate-float-soft absolute left-[10%] top-[20%] text-2xl text-[#A78BFA]/70">♡</div>
        <div className="animate-float-soft absolute right-[16%] top-[24%] text-2xl text-[#C8B6FF]/70">✿</div>
        <div className="animate-sparkle absolute left-[20%] top-[32%] text-lg text-[#A78BFA]">✦</div>
        <div className="animate-sparkle absolute right-[22%] top-[38%] text-lg text-[#C8B6FF]">✧</div>
        <div className="animate-sparkle absolute bottom-[24%] left-[28%] text-lg text-[#A78BFA]">✦</div>
        <div className="animate-float-soft absolute bottom-[16%] right-[26%] text-2xl text-[#A78BFA]/60">❀</div>
      </div>

      <div className="relative mx-auto flex max-w-6xl flex-col items-center text-center">
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-[#E9D5FF] bg-white/75 px-4 py-2 shadow-[0_10px_40px_rgba(167,139,250,0.14)] backdrop-blur-xl">
          <span className="text-lg">🎁</span>
          <span className="text-sm font-semibold uppercase tracking-[0.24em] text-[#6E5CA8]">A Special Gift</span>
        </div>

        <h2 className="max-w-3xl text-3xl font-semibold leading-tight tracking-[-0.02em] text-[#2E2A47] sm:text-4xl lg:text-5xl">
          <span className="bg-gradient-to-r from-[#C8B6FF] via-[#A78BFA] to-[#DDD6FE] bg-clip-text text-transparent">
            I Prepared Something Just For You
          </span>
        </h2>

        <p className="mt-5 max-w-2xl text-lg leading-8 text-[#5F5877] sm:text-xl">
          Click the gift box and discover a little surprise made with love.
        </p>

        <div className="relative mt-14 flex min-h-[560px] w-full flex-col items-center justify-start px-2 sm:px-4">
          <div className="absolute inset-x-0 top-10 mx-auto h-24 w-60 rounded-full bg-[#C8B6FF]/25 blur-[70px]" />

          <div className={`relative z-10 ${opened ? 'animate-bounce-pop' : 'animate-float-soft'}`}>
            <div className={`relative ${opened ? 'animate-shake' : ''}`}>
              <button
                type="button"
                onClick={toggleGift}
                aria-label={opened ? 'Close gift box' : 'Open gift box'}
                aria-expanded={opened}
                className="relative flex flex-col items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]"
              >
                <div className={`absolute inset-x-0 top-[-18px] mx-auto h-10 w-24 rounded-[999px] bg-[#E9D5FF]/70 blur-3xl transition duration-500 ${opened ? 'opacity-0' : 'opacity-100'}`} />

                <div className={`relative ${opened ? 'animate-lift-lid' : ''}`}>
                  <div className="absolute left-1/2 top-[-32px] h-12 w-20 -translate-x-1/2 rounded-t-[1.2rem] border border-[#E9D5FF] bg-gradient-to-b from-[#E9D5FF] to-[#D8B4FE] shadow-[0_12px_30px_rgba(167,139,250,0.25)]" />
                  <div className={`relative h-[170px] w-[260px] rounded-[2rem] border border-[#E9D5FF] bg-gradient-to-b from-[#FFFFFF] via-[#F7EFFF] to-[#E9D5FF] shadow-[0_30px_80px_rgba(167,139,250,0.24)] transition-all duration-500 ${opened ? 'scale-[0.97] rounded-[1.7rem]' : 'hover:-translate-y-1 hover:scale-[1.01]'}`}>
                    <div className="absolute inset-x-4 top-4 h-24 rounded-[1.2rem] border border-white/70 bg-white/60" />
                    <div className="absolute inset-x-4 top-4 h-24 rounded-[1.2rem] border border-[#E9D5FF]" />
                    <div className="absolute inset-x-0 top-0 h-8 rounded-t-[2rem] bg-gradient-to-r from-[#C8B6FF] via-[#D8B4FE] to-[#E9D5FF]" />
                    <div className="absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/80 bg-gradient-to-br from-white/80 to-[#DDD6FE]/70 shadow-inner" />
                    <div className="absolute left-1/2 top-[30px] h-28 w-28 -translate-x-1/2 rounded-full border border-[#E9D5FF] bg-white/30 blur-[2px]" />
                    <div className="absolute inset-0 rounded-[2rem] bg-[linear-gradient(120deg,rgba(255,255,255,0.45),transparent_40%,rgba(255,255,255,0.25))]" />
                  </div>
                </div>

                <div className={`relative mt-[-10px] ${opened ? 'animate-ribbon-loosen' : ''}`}>
                  <div className="h-7 w-24 rounded-full border border-[#E9D5FF] bg-gradient-to-r from-[#C8B6FF] via-[#D8B4FE] to-[#E9D5FF] shadow-[0_10px_30px_rgba(167,139,250,0.2)]" />
                  <div className="absolute left-1/2 top-[-26px] h-16 w-3 -translate-x-1/2 rounded-full bg-gradient-to-b from-[#C8B6FF] to-[#A78BFA] shadow-[0_8px_20px_rgba(167,139,250,0.2)]" />
                  <div className="absolute left-1/2 top-[-30px] h-5 w-5 -translate-x-1/2 rounded-full border border-white/80 bg-white/80" />
                </div>
              </button>
            </div>

            {!opened ? null : (
              <div className="relative z-20 mt-6 w-full max-w-[320px] sm:max-w-[360px]">
                <div className="pointer-events-none absolute inset-x-0 top-[-18px] mx-auto h-16 w-24 rounded-full bg-[#E9D5FF]/45 blur-[40px]" />
                <div className="animate-fade-up rounded-[2rem] border border-[#E9D5FF] bg-white/70 p-4 shadow-[0_24px_70px_rgba(167,139,250,0.24)] backdrop-blur-xl" style={{ animationDelay: '120ms' }}>
                  <div className="rounded-[1.4rem] border border-[#E9D5FF] bg-[radial-gradient(circle_at_top_left,_#ffffff,_#E9D5FF_65%,_#DDD6FE_100%)] p-5 text-left">
                    <div className="flex items-center justify-between">
                      <div className="rounded-full border border-white/80 bg-white/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#6E5CA8]">
                        Surprise
                      </div>
                      <span className="text-xl text-[#A78BFA]">♡</span>
                    </div>

                    <div className="mt-4 overflow-hidden rounded-[1.3rem] border border-white/80 bg-white/70 shadow-inner">
                      <img
                        src={giftImage}
                        alt="A beautiful memory"
                        className="h-40 w-full object-cover sm:h-48"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
