import { useEffect, useMemo, useRef, useState } from 'react'
import photo1 from './images/1st-church.png'
import photo2 from './images/3 copy.jpg'
import photo3 from './images/4 copy.jpg'
import photo4 from './images/5.jpg'
import photo5 from './images/6.jpg'
import photo6 from './images/7.jpg'
import photo7 from './images/8.jpg'
import photo8 from './images/9.jpg'
import photo9 from './images/10.jpg'
import photo10 from './images/11.jpg'
import photo11 from './images/12.jpg'
import photo12 from './images/13.jpg'


type Photo = {
  id: number
  image: string
  height: string
}

const photos: Photo[] = [
  {
    id: 1,
    image: photo1,
    height: 'h-[270px]',
  },
  {
    id: 2,
    image: photo2,
    height: 'h-[320px]',
  },
  {
    id: 3,
    image: photo3,
    height: 'h-[250px]',
  },
  {
    id: 4,
    image: photo4,
    height: 'h-[290px]',
  },
  {
    id: 5,
    image: photo5,
    height: 'h-[310px]',
  },
  {
    id: 6,
    image: photo6,
    height: 'h-[260px]',
  },
  {
    id: 7,
    image: photo7,
    height: 'h-[300px]',
  },
  {
    id: 8,
    image: photo8,
    height: 'h-[280px]',
  },
  {
    id: 9,
    image: photo9,
    height: 'h-[330px]',
  },
  {
    id: 10,
    image: photo10,
    height: 'h-[245px]',
  },
  {
    id: 11,
    image: photo11,
    height: 'h-[295px]',
  },
  {
    id: 12,
    image: photo12,
    height: 'h-[315px]',
  },
]

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const [visible, setVisible] = useState(false)
  const titleRef = useRef<HTMLDivElement | null>(null)

  const activePhoto = useMemo(() => {
    if (activeIndex === null) return null
    return photos[activeIndex]
  }, [activeIndex])

  useEffect(() => {
    const node = titleRef.current
    if (!node) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.25 }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (activeIndex === null) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveIndex(null)
      if (event.key === 'ArrowRight') setActiveIndex((prev) => (prev === null ? 0 : (prev + 1) % photos.length))
      if (event.key === 'ArrowLeft') setActiveIndex((prev) => (prev === null ? photos.length - 1 : (prev - 1 + photos.length) % photos.length))
    }

    window.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'

    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [activeIndex])

  const openPhoto = (index: number) => setActiveIndex(index)
  const closePhoto = () => setActiveIndex(null)
  const goToNext = () => setActiveIndex((prev) => (prev === null ? 0 : (prev + 1) % photos.length))
  const goToPrev = () => setActiveIndex((prev) => (prev === null ? photos.length - 1 : (prev - 1 + photos.length) % photos.length))

  return (
    <section className="relative overflow-hidden bg-[linear-gradient(135deg,#FAF7FF_0%,#F6F0FF_45%,#FCFAFF_100%)] px-4 py-20 text-[#2E2A47] sm:px-6 lg:px-8 lg:py-24">
      <style>{`
        @keyframes floatGentle {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          50% { transform: translateY(-12px) translateX(6px); }
        }

        @keyframes glowPulse {
          0%, 100% { box-shadow: 0 0 0 0 rgba(167, 139, 250, 0.14); }
          50% { box-shadow: 0 0 0 16px rgba(167, 139, 250, 0); }
        }

        @keyframes sparkleBlink {
          0%, 100% { opacity: 0.3; transform: scale(0.9); }
          50% { opacity: 1; transform: scale(1.08); }
        }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        .animate-float-gentle { animation: floatGentle 8s ease-in-out infinite; }
        .animate-glow-pulse { animation: glowPulse 2.9s ease-in-out infinite; }
        .animate-sparkle { animation: sparkleBlink 2.4s ease-in-out infinite; }
        .animate-fade-up { animation: fadeUp 0.8s ease-out both; }
        .animate-fade-in { animation: fadeIn 0.35s ease-out both; }
      `}</style>

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-[-10%] top-[-8%] h-72 w-72 rounded-full bg-[#C8B6FF]/40 blur-[120px]" />
        <div className="absolute right-[-4%] top-[8%] h-80 w-80 rounded-full bg-[#E9D5FF]/50 blur-[140px]" />
        <div className="absolute bottom-[-8%] left-[10%] h-72 w-72 rounded-full bg-[#D8B4FE]/35 blur-[120px]" />
        <div className="absolute bottom-[8%] right-[14%] h-64 w-64 rounded-full bg-[#DDD6FE]/40 blur-[110px]" />

        <div className="animate-float-gentle absolute left-[8%] top-[16%] text-2xl text-[#A78BFA]/70">♡</div>
        <div className="animate-float-gentle absolute right-[14%] top-[24%] text-2xl text-[#C8B6FF]/70">✿</div>
        <div className="animate-sparkle absolute left-[18%] top-[30%] text-lg text-[#A78BFA]">✦</div>
        <div className="animate-sparkle absolute right-[20%] top-[38%] text-lg text-[#A78BFA]">✧</div>
        <div className="animate-sparkle absolute bottom-[22%] left-[24%] text-lg text-[#C8B6FF]">✦</div>
        <div className="animate-float-gentle absolute bottom-[16%] right-[26%] text-2xl text-[#A78BFA]/60">❀</div>
      </div>

      <div className="relative mx-auto max-w-7xl">
        <div ref={titleRef} className={`mx-auto flex max-w-3xl flex-col items-center text-center transition-all duration-700 ${visible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          <div className="animate-glow-pulse mb-5 inline-flex items-center gap-2 rounded-full border border-[#E9D5FF] bg-white/70 px-4 py-2 shadow-[0_14px_40px_rgba(167,139,250,0.16)] backdrop-blur-xl">
            <span className="text-lg">📸</span>
            <span className="text-sm font-semibold uppercase tracking-[0.24em] text-[#6E5CA8]">Our Beautiful Memories</span>
          </div>

          <h2 className="text-3xl font-semibold leading-tight tracking-[-0.02em] text-[#2E2A47] sm:text-4xl lg:text-5xl">
            <span className="bg-gradient-to-r from-[#C8B6FF] via-[#A78BFA] to-[#DDD6FE] bg-clip-text text-transparent">
              Every Picture Holds a Piece of My Heart
            </span>
          </h2>

          <p className="mt-5 max-w-2xl text-lg leading-8 text-[#5F5877] sm:text-xl">
            A collection of the little moments that became my favorite memories with you.
          </p>
        </div>

        <div className="mt-10 flex items-center justify-center">
          <div className="rounded-full border border-[#E9D5FF] bg-white/80 px-4 py-2 text-sm font-semibold text-[#6E5CA8] shadow-[0_10px_30px_rgba(167,139,250,0.12)] backdrop-blur">
            12 Beautiful Memories
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
          {photos.map((photo, index) => (
            <article
              key={photo.id}
              onClick={() => openPhoto(index)}
              className={`group relative cursor-pointer overflow-hidden rounded-[1.8rem] border border-[#E9D5FF] bg-white/70 p-2 shadow-[0_20px_55px_rgba(167,139,250,0.14)] backdrop-blur-xl transition duration-500 hover:-translate-y-2 hover:shadow-[0_28px_70px_rgba(167,139,250,0.22)] animate-fade-up ${photo.height}`}
              style={{ animationDelay: `${index * 120}ms` }}
            >
              <div className="absolute inset-0 rounded-[1.6rem] bg-gradient-to-t from-[#A78BFA]/30 via-transparent to-white/20 opacity-0 transition duration-500 group-hover:opacity-100" />
              <img
                src={photo.image}
                className="h-full w-full rounded-[1.4rem] object-cover transition duration-700 group-hover:scale-105"
              />
            </article>
          ))}
        </div>
      </div>

      {activePhoto ? (
        <div className="animate-fade-in fixed inset-0 z-50 flex items-center justify-center bg-[#2E2A47]/65 px-4 py-6 backdrop-blur-xl">
          <div className="relative w-full max-w-5xl rounded-[2rem] border border-white/50 bg-white/15 p-3 shadow-[0_30px_100px_rgba(46,42,71,0.35)]">
            <button
              onClick={closePhoto}
              className="absolute right-4 top-4 z-10 rounded-full border border-white/70 bg-white/75 p-2 text-[#4C3F6D] transition hover:scale-105"
              aria-label="Close gallery"
            >
              ✕
            </button>

            <div className="relative overflow-hidden rounded-[1.6rem] bg-[radial-gradient(circle_at_top,_#ffffff,_#E9D5FF_65%,_#D8B4FE_100%)] p-3 sm:p-4">
              <div className="flex items-center justify-between rounded-full border border-white/70 bg-white/55 px-4 py-2 text-sm text-[#6E5CA8] backdrop-blur">
                <span></span>
                <span>{activeIndex! + 1} / {photos.length}</span>
              </div>

              <div className="relative mt-4 flex min-h-[420px] items-center justify-center overflow-hidden rounded-[1.3rem] bg-white/40">
                <img
                  src={activePhoto.image}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2E2A47]/15 via-transparent to-white/20" />

                <button
                  onClick={goToPrev}
                  className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-white/70 bg-white/70 p-3 text-[#4C3F6D] shadow-lg transition hover:scale-105"
                  aria-label="Previous photo"
                >
                  ←
                </button>
                <button
                  onClick={goToNext}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-white/70 bg-white/70 p-3 text-[#4C3F6D] shadow-lg transition hover:scale-105"
                  aria-label="Next photo"
                >
                  →
                </button>
              </div>

              <div className="mt-4 flex flex-col gap-2 rounded-[1.2rem] border border-white/70 bg-white/60 p-4 backdrop-blur md:flex-row md:items-center md:justify-between">
                <div>
                  <h3 className="text-xl font-semibold text-[#2E2A47]"></h3>
                  <p className="mt-1 text-sm leading-6 text-[#5F5877]"></p>
                </div>
                <div className="rounded-full border border-[#E9D5FF] bg-white/70 px-3 py-2 text-sm font-medium text-[#6E5CA8]">
            
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  )
}
