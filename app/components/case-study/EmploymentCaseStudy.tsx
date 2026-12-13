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
              (s) => entry.target.id === `section-${s.heading.replace(/\s+/g, '-').toLowerCase()}`
            )
            if (index !== -1) {
              setRevealed((prev) => new Set([...prev, index]))
            }
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
    )

    const ids = sections.map((_, i) => `section-${i}`)
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [sections])

  const isRevealed = (index: number) => revealed.has(index)

  return (
    <section className="case-study max-w-5xl mx-auto px-6 py-16">
      {duration && (
        <p className="text-sm font-medium text-muted-foreground mb-10 reveal-text">{duration}</p>
      )}
      {sections.map((section, index) => {
        const sectionId = `section-${index}`
        const revealClass = isRevealed(index) ? 'reveal-active' : 'reveal-text'
        return (
          <div
            key={index}
            id={sectionId}
            className={`mb-14 last:mb-0 ${revealClass}`}
          >
            <h2 className="text-2xl font-semibold tracking-tight mb-6">{section.heading}</h2>

            {section.type === 'text' && section.body && (
              <div className="space-y-6 text-slate-800" dangerouslySetInnerHTML={{ __html: section.body }} />
            )}

            {section.images && section.images.length > 0 && (
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {section.images.map((image, i) => (
                  <figure key={i} className="m-0 p-0 reveal-image">
                    <img
                      src={image.src}
                      alt={image.alt}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-auto rounded-xl border border-slate-200 shadow-sm"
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
