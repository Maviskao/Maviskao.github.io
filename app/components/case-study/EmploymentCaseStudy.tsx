'use client'

export interface CaseStudyImage {
  src: string
  alt: string
}

export interface CaseStudySection {
  heading: string // 中文為主，英文括號補充
  type: 'text' | 'images'
  body?: string // 文字段落內容（可用簡易 HTML：<p>、<ul>、<li>、<strong>）
  images?: CaseStudyImage[] // 圖片段落，穿插在對應文字之後
}

interface EmploymentCaseStudyProps {
  duration?: string // 專案工期，顯示在區塊上方
  sections: CaseStudySection[]
}

export default function EmploymentCaseStudy({ duration, sections }: EmploymentCaseStudyProps) {
  return (
    <section className="case-study max-w-5xl mx-auto px-6 py-16">
      {duration && (
        <p className="text-sm font-medium text-muted-foreground mb-10">{duration}</p>
      )}
      {sections.map((section, index) => (
        <div key={index} className="mb-14 last:mb-0">
          <h2 className="text-2xl font-semibold tracking-tight mb-6">{section.heading}</h2>

          {section.type === 'text' && section.body && (
            <div className="space-y-6 text-slate-800" dangerouslySetInnerHTML={{ __html: section.body }} />
          )}

          {section.images && section.images.length > 0 && (
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {section.images.map((image, i) => (
                <figure key={i} className="m-0 p-0">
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
      ))}
    </section>
  )
}
