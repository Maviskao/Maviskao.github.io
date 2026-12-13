'use client'

import { useEffect, useState } from 'react'

export interface CaseStudyImage {
  src: string
  alt: string
}

export interface CaseStudySection {
  heading: string
  type: 'text' | 'images'
  body?: string
  images?: CaseStudyImage[]
}

interface EmploymentCaseStudyProps {
  duration?: string
  sections: CaseStudySection[]
}

export default function EmploymentCaseStudy({ duration, sections }: EmploymentCaseStudyProps) {
  const [revealed, setRevealed] = useState<Set<number>>(new Set())

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = sections.findIndex(
              (_, i) => entry.target.id === `section-${i}`
            )
            if (index !== -1) {
              setRevealed((prev) => new Set([...prev, index]))
            }
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
    )

    sections.forEach((_, i) => {
      const el = document.getElementById(`section-${i}`)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [sections])

  const isRevealed = (index: number) => revealed.has(index)

  return (
    <section className="case-study max-w-5xl mx-auto px-6 py-16 bg-[#fbfaf7]">
      {duration && (
        <p className="text-sm font-medium text-[#e86f59] mb-12 reveal-text">{duration}</p>
      )}
      {sections.map((section, index) => {
        const revealClass = isRevealed(index) ? 'reveal-active' : 'reveal-text'
        return (
          <div
            key={index}
            id={`section-${index}`}
            className={`mb-20 last:mb-0 ${revealClass}`}
          >
          <div className="grid gap-12 md:grid-cols-[280px_1fr] md:gap-20">
            <div>
              <p className="text-[#e86f59] font-bold uppercase tracking-[0.16em] text-xs mb-3">
                {String(index + 1).padStart(2, '0')}
              </p>
              <h2 className="text-3xl font-bold tracking-tight mb-6 text-[#151515]">
                {section.heading}
              </h2>
            </div>
            <div className="text-[#656560] leading-8">
              {section.type === 'text' && section.body && (
                <div className="space-y-6" dangerouslySetInnerHTML={{ __html: section.body }} />
              )}
            </div>
          </div>

            {section.images && section.images.length > 0 && (
              <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-8">
                {section.images.map((image, i) => (
                  <figure key={i} className="m-0 p-0 reveal-image">
                    <img
                      src={image.src}
                      alt={image.alt}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-auto rounded-[26px] border border-[#d8d8d2] bg-[#fbfaf7]"
                    />
                  </figure>
                ))}
              </div>
            )}
          </div>
        )
      })}
    </section>
  )
}
