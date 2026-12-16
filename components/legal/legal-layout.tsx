import type { CSSProperties, ReactNode } from "react"
import { serif, sans } from "@/components/civic/fonts"

export type LegalSection = {
  id: string
  title: string
}

const focus =
  "focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-[#d97a1f]"

// Map the template's theme tokens onto the Civic palette so any page content
// that still uses them (e.g. barzi support) matches.
const civicTokens = {
  "--foreground": "#14213d",
  "--muted-foreground": "#3a4560",
  "--background": "#f6f3ec",
} as CSSProperties

export function LegalHeader() {
  return (
    <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
      <header className="flex items-center justify-between gap-4 border-b border-[#d8d2c4] py-5 sm:py-6">
        <a href="/" className={`rounded font-[family-name:var(--font-civic-serif)] text-[24px] font-medium tracking-[-0.01em] text-[#14213d] no-underline sm:text-[26px] ${focus}`}>
          Bayne Studio
        </a>
        <a href="/" className={`rounded py-1 text-[15px] font-medium text-[#0b2545] no-underline hover:text-[#8a3b12] hover:underline ${focus}`}>
          <span aria-hidden="true">← </span>Back to home
        </a>
      </header>
    </div>
  )
}

export function LegalFooter() {
  return (
    <footer className="mt-8 bg-[#ebe5d8]">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-3 px-5 py-8 text-[13px] text-[#4a5468] sm:px-8 md:flex-row md:flex-wrap md:justify-between">
        <span>Matthew Bayne LLC, d/b/a Bayne Studio · Jersey City, NJ</span>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2">
          <a href="/accessibility" className={`rounded underline ${focus}`}>Accessibility statement</a>
          <a href="/privacy" className={`rounded underline ${focus}`}>Privacy</a>
          <a href="/terms" className={`rounded underline ${focus}`}>Terms</a>
          <a href="mailto:hello@baynestudio.com" className={`rounded underline ${focus}`}>hello@baynestudio.com</a>
        </nav>
      </div>
    </footer>
  )
}

export function LegalPage({
  eyebrow,
  title,
  lastUpdated,
  sections,
  children,
}: {
  eyebrow: string
  title: string
  lastUpdated: string
  sections: LegalSection[]
  children: ReactNode
}) {
  return (
    <div
      style={civicTokens}
      className={`${serif.variable} ${sans.variable} flex min-h-screen flex-col bg-[#f6f3ec] font-[family-name:var(--font-civic-sans)] text-[#14213d] antialiased`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-white focus:px-4 focus:py-3 focus:font-semibold focus:text-[#0b2545] focus:shadow-lg"
      >
        Skip to main content
      </a>
      <LegalHeader />

      <main id="main" className="mx-auto w-full max-w-[1200px] flex-1 px-5 py-14 sm:px-8 sm:py-20">
        <p className="m-0 mb-5 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#8a3b12] sm:text-[13px]">{eyebrow}</p>
        <h1 className="m-0 max-w-3xl font-[family-name:var(--font-civic-serif)] text-[42px] font-normal leading-[1.04] tracking-[-0.025em] sm:text-[60px]">
          {title}
        </h1>
        <p className="m-0 mt-4 text-[14px] text-[#5a6478]">Last updated {lastUpdated}</p>

        <div className="mt-12 sm:mt-16 lg:grid lg:grid-cols-[240px_1fr] lg:gap-16">
          <nav aria-label="On this page" className="mb-12 lg:mb-0">
            <div className="rounded-xl border border-[#d8d2c4] bg-white p-5 lg:sticky lg:top-8">
              <p className="m-0 mb-3 text-[12px] font-semibold uppercase tracking-[0.1em] text-[#5a6478]">On this page</p>
              <ol className="m-0 list-none space-y-2 p-0">
                {sections.map((section, i) => (
                  <li key={section.id}>
                    <a href={`#${section.id}`} className={`flex gap-3 rounded py-0.5 text-[15px] text-[#0b2545] no-underline hover:text-[#8a3b12] hover:underline ${focus}`}>
                      <span aria-hidden="true" className="w-5 shrink-0 font-[family-name:var(--font-civic-serif)] text-[#8a3b12]">
                        {i + 1}
                      </span>
                      <span>{section.title}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </nav>

          <div className="max-w-[680px] [&_a]:rounded [&_a]:text-[#0b2545] [&_a]:underline [&_a]:underline-offset-4 [&_a:hover]:text-[#8a3b12] [&_a:focus-visible]:outline [&_a:focus-visible]:outline-[3px] [&_a:focus-visible]:outline-offset-[3px] [&_a:focus-visible]:outline-[#d97a1f]">
            {children}
          </div>
        </div>
      </main>

      <LegalFooter />
    </div>
  )
}

export function LegalIntro({ children }: { children: ReactNode }) {
  return <p className="m-0 mb-12 text-[18px] leading-relaxed text-[#3a4560] sm:text-[19px]">{children}</p>
}

export function LegalList({ items }: { items: ReactNode[] }) {
  return (
    <ul className="list-none space-y-2.5 p-0">
      {items.map((item, i) => (
        <li key={i} className="relative pl-5 before:absolute before:left-0 before:top-[0.7em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-[#8a3b12] before:content-['']">
          {item}
        </li>
      ))}
    </ul>
  )
}

export function LegalSection({
  id,
  number,
  title,
  children,
}: {
  id: string
  number: number
  title: string
  children: ReactNode
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-8 border-t border-[#d8d2c4] py-9 first:border-t-0 first:pt-0">
      <div className="mb-4 flex items-baseline gap-3">
        <span aria-hidden="true" className="font-[family-name:var(--font-civic-serif)] text-[22px] text-[#8a3b12]">
          {number}
        </span>
        <h2 id={`${id}-title`} className="m-0 font-[family-name:var(--font-civic-serif)] text-[26px] font-normal leading-tight tracking-[-0.01em] sm:text-[30px]">
          {title}
        </h2>
      </div>
      <div className="space-y-4 text-[16px] leading-relaxed text-[#3a4560] sm:text-[17px]">{children}</div>
    </section>
  )
}
