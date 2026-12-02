import type { ReactNode } from "react"
import { Container } from "@/components/ui/container"

export const LEGAL_EFFECTIVE_DATE = "December 2, 2026"

/** Plain reading layout for the privacy policy and terms. */
export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex flex-col w-full">
      <section className="pt-16 pb-24 md:pt-24">
        <Container>
          <article className="max-w-3xl mx-auto">
            <p className="text-xs font-bold uppercase tracking-widest text-primary mb-2">AI Biz Lab</p>
            <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground mb-3">{title}</h1>
            <p className="text-sm text-muted-foreground mb-12">Effective {LEGAL_EFFECTIVE_DATE}</p>
            <div className="prose prose-slate max-w-none prose-headings:tracking-tight prose-h2:text-xl md:prose-h2:text-2xl prose-h2:mt-10 prose-a:text-primary">
              {children}
            </div>
          </article>
        </Container>
      </section>
    </div>
  )
}
