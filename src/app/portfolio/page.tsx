'use client'

import Image from 'next/image'
import dynamic from 'next/dynamic'
import { useEffect, useState } from 'react'
import PageHeader from '../../components/ui/PageHeader'
import PageShell from '../../components/ui/PageShell'
import {
  projetosComImagens,
  projetosComVideos,
  videosVerticais,
} from '../../data/portfolio'

const PortfolioLightbox = dynamic(
  () => import('../../components/portfolio/PortfolioLightbox'),
  { ssr: false },
)

function VideoCarousel({ videos, itemsPerPage, className = '' }: {
  videos: { title: string; youtubeId: string; credit?: string }[]
  itemsPerPage: number
  className?: string
}) {
  const [page, setPage] = useState(0)
  const totalPages = Math.ceil(videos.length / itemsPerPage)
  const hasPrev = page > 0
  const hasNext = page < totalPages - 1

  const goPrev = () => setPage((p) => Math.max(0, p - 1))
  const goNext = () => setPage((p) => Math.min(totalPages - 1, p + 1))

  const aspectClass = itemsPerPage === 1 ? 'aspect-video' : 'aspect-[9/16]'

  const slidingWidth = totalPages * 100

  useEffect(() => {
    setPage(0)
  }, [itemsPerPage])

  return (
    <div
      className={`relative flex min-w-0 ${
        itemsPerPage === 1 ? 'items-center gap-1 sm:gap-4' : 'flex-col gap-3'
      } ${className}`}
    >
      {itemsPerPage === 1 && (
        <div className="flex w-8 shrink-0 items-center justify-center sm:w-12">
          {hasPrev && (
            <button
              onClick={goPrev}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white/90 transition hover:bg-white/20 hover:text-white sm:h-12 sm:w-12"
              aria-label="Vídeo anterior"
            >
              <svg className="h-5 w-5 md:h-6 md:w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
          )}
        </div>
      )}

      <div className={itemsPerPage === 1 ? 'min-w-0 flex-1 overflow-hidden' : 'min-w-0 w-full overflow-hidden'}>
        <div
          className="flex items-start transition-transform duration-300 ease-out"
          style={{
            width: `${slidingWidth}%`,
            transform: `translateX(-${(page * 100) / totalPages}%)`,
          }}
        >
          {Array.from({ length: totalPages }).map((_, pageIndex) => {
            const start = pageIndex * itemsPerPage
            const pageVideos = videos.slice(start, start + itemsPerPage)
            const isCurrent = pageIndex === page

            return (
              <div
                key={pageIndex}
                className={`flex shrink-0 items-start gap-3 pr-3 sm:gap-6 sm:pr-6 ${
                  itemsPerPage > 1 ? 'justify-center' : ''
                }`}
                style={{
                  width: `${100 / totalPages}%`,
                  opacity: isCurrent ? 1 : 0.35,
                  transition: 'opacity 0.25s ease-out',
                }}
              >
                {pageVideos.map((video) => (
                  <div
                    key={video.youtubeId}
                    className={`flex min-w-0 flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/5 shadow-lg shadow-black/30 sm:rounded-3xl ${
                      itemsPerPage === 1
                        ? 'flex-1'
                        : pageVideos.length === 1
                          ? 'max-w-[220px] flex-none basis-[calc((100%-0.75rem)/2)] sm:basis-[calc((100%-1.5rem)/2)]'
                          : 'max-w-[220px] flex-1'
                    }`}
                  >
                    <div className={`w-full shrink-0 ${aspectClass}`}>
                      <iframe
                        className="h-full w-full"
                        src={`https://www.youtube.com/embed/${video.youtubeId}`}
                        title={video.title}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        loading="lazy"
                      />
                    </div>
                    <div className="flex min-w-0 flex-col gap-2 px-3 py-3 sm:px-4 sm:py-4">
                      <h3 className="w-full text-left text-sm font-semibold leading-snug text-white sm:text-base">
                        {video.title}
                      </h3>
                      {video.credit && (
                        <span
                          className={`w-fit max-w-full whitespace-nowrap rounded-full border border-yellow-300/30 bg-yellow-300/10 font-medium leading-snug text-yellow-300 ${
                            itemsPerPage > 1
                              ? 'px-1.5 py-0.5 text-[9px] sm:px-2 sm:text-[10px]'
                              : 'px-2.5 py-1 text-[0.65rem] sm:px-3 sm:text-xs'
                          }`}
                        >
                          {video.credit}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )
          })}
        </div>
      </div>

      {itemsPerPage === 1 ? (
        <div className="flex w-8 shrink-0 items-center justify-center sm:w-12">
          {hasNext && (
            <button
              onClick={goNext}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white/90 transition hover:bg-white/20 hover:text-white sm:h-12 sm:w-12"
              aria-label="Próximo vídeo"
            >
              <svg className="h-5 w-5 md:h-6 md:w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          )}
        </div>
      ) : (
        <div className="flex items-center justify-center gap-3">
          {hasPrev && (
            <button
              onClick={goPrev}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white/90 transition hover:bg-white/20 hover:text-white sm:h-12 sm:w-12"
              aria-label="Vídeo anterior"
            >
              <svg className="h-5 w-5 md:h-6 md:w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
          )}
          {hasNext && (
            <button
              onClick={goNext}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white/90 transition hover:bg-white/20 hover:text-white sm:h-12 sm:w-12"
              aria-label="Próximo vídeo"
            >
              <svg className="h-5 w-5 md:h-6 md:w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          )}
        </div>
      )}
    </div>
  )
}

export default function Portfolio() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const [shortsPerPage, setShortsPerPage] = useState(2)
  const [visibleProjectCount, setVisibleProjectCount] = useState(6)

  useEffect(() => {
    const orientation = window.matchMedia('(orientation: landscape)')
    const updateShortsPerPage = () => setShortsPerPage(orientation.matches ? 4 : 2)

    updateShortsPerPage()
    orientation.addEventListener('change', updateShortsPerPage)

    return () => orientation.removeEventListener('change', updateShortsPerPage)
  }, [])

  return (
    <PageShell>
      <PageHeader
        eyebrow="Trabalhos em destaque"
        title="Portfólio Fotográfico & Audiovisual"
        description="Uma seleção de coberturas fotográficas, projetos editoriais e produções em vídeo que mostram minha visão criativa."
      />
      <section className="mt-12 space-y-6 sm:mt-16">
        <h2 className="text-xl font-semibold text-yellow-200 sm:text-2xl">Vídeos Verticais</h2>
        <VideoCarousel
          videos={videosVerticais}
          itemsPerPage={shortsPerPage}
          className="-mx-4 w-[calc(100%+2rem)] sm:mx-0 sm:w-full"
        />
      </section>

      <section className="mt-12 space-y-8 sm:mt-16">
        <div className="flex flex-col items-center gap-1 text-center sm:flex-row sm:justify-between sm:text-left">
          <h2 className="text-xl font-semibold text-yellow-200 sm:text-2xl">Portfólio Fotográfico</h2>
          <span className="text-xs text-white/60 sm:text-sm">
            {projetosComImagens.length} projetos disponíveis
          </span>
        </div>

        <div className="relative">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {projetosComImagens.slice(0, visibleProjectCount).map((project, index) => {
            const coverImage = project.images[0]?.filename ?? 'foto1.jpg'
            const capa = `${project.folder}${coverImage}`

            return (
              <div
                key={index}
                className="group cursor-pointer rounded-2xl border border-white/10 bg-white/5 p-3 shadow-lg shadow-black/30 transition hover:-translate-y-1 hover:border-white/20 sm:rounded-3xl sm:p-5"
                onClick={() => setOpenIndex(index)}
              >
                <div className="relative mb-3 aspect-[4/3] w-full overflow-hidden rounded-xl border border-white/10 sm:mb-5 sm:rounded-2xl">
                  <Image
                    src={capa}
                    alt={`Capa do projeto ${project.title}`}
                    fill
                    sizes="(max-width: 768px) 50vw, (max-width: 1024px) 50vw, 33vw"
                    quality={80}
                    loading="lazy"
                    placeholder="blur"
                    blurDataURL="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjMWUyOTNiIi8+PC9zdmc+"
                    className="object-cover object-[center_40%] transition duration-500 group-hover:scale-105"
                  />
                </div>
                <h3 className="text-sm font-semibold text-white sm:text-lg">{project.title}</h3>
                {project.credit && (
                  <span className="mt-2 block w-fit max-w-full whitespace-nowrap rounded-full border border-yellow-300/30 bg-yellow-300/10 px-2 py-1 text-[0.65rem] font-medium leading-snug text-yellow-300 sm:px-3 sm:text-xs">
                    {project.credit}
                  </span>
                )}
                <p className="mt-1 text-xs text-white/60 sm:mt-2 sm:text-sm">{project.images.length} fotos neste projeto</p>

                {openIndex === index && (
                  <PortfolioLightbox
                    open={true}
                    close={() => setOpenIndex(null)}
                    slides={project.images.map((img) => ({
                      src: `${project.folder}${img.filename}`,
                      title: img.title,
                    }))}
                  />
                )}
              </div>
            )
            })}
          </div>
          {visibleProjectCount < projetosComImagens.length && (
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-slate-950 via-slate-950/70 to-transparent" />
          )}
        </div>
        {visibleProjectCount < projetosComImagens.length && (
          <div className="flex justify-center">
            <button
              type="button"
              onClick={() =>
                setVisibleProjectCount((count) =>
                  Math.min(count + 2, projetosComImagens.length),
                )
              }
              className="rounded-full border border-yellow-300/40 bg-yellow-300/10 px-6 py-3 text-sm font-semibold text-yellow-200 transition hover:bg-yellow-300/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-300"
            >
              Ver mais
            </button>
          </div>
        )}
      </section>

      <section className="mt-12 space-y-6 sm:mt-16">
        <h2 className="text-xl font-semibold text-yellow-200 sm:text-2xl">Portfólio em Vídeo</h2>
        <VideoCarousel videos={projetosComVideos} itemsPerPage={1} />
      </section>

    </PageShell>
  )
}
