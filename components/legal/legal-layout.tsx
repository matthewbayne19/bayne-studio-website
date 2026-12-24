import type { CSSProperties, ReactNode } from "react"
import { display, sans } from "@/components/stories/fonts"

export type LegalSection = {
  id: string
  title: string
}

const focus =
  "focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-[#141018]"

// Map the template's theme tokens onto the Stories palette so any page content
// that still uses them (e.g. barzi support) matches.
const storiesTokens = {
  "--foreground": "#141018",
  "--muted-foreground": "#3b3542",
  "--background": "#ffffff",
} as CSSProperties

export function LegalHeader() {
  return (
    <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
      <header className="flex items-center justify-between gap-4 py-5 sm:py-6">
        <a href="/" className={`rounded font-[family-name:var(--font-stories-display)] text-[20px] tracking-[-0.01em] text-[#141018] no-underline sm:text-[24px] ${focus}`}>
          Bayne Studio
        </a>
        <a href="/" className={`rounded py-1 text-[15px] font-medium text-[#141018] no-underline hover:underline ${focus}`}>
          <span aria-hidden="true">← </span>Back to home
        </a>
      </header>
    </div>
  )
}

export function LegalFooter() {
  return (
    <footer className="mt-8 bg-[#f3f1f5]">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-3 px-5 py-8 text-[13px] text-[#141018] sm:px-8 md:flex-row md:flex-wrap md:justify-between">
        <span>© 2026 Matthew Bayne LLC, d/b/a Bayne Studio, Jersey City, NJ</span>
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
  color,
  sections,
  children,
}: {
  eyebrow: string
  title: string
  lastUpdated: string
  color: string
  sections: LegalSection[]
  children: ReactNode
}) {
  return (
    <div
      style={storiesTokens}
      className={`${display.variable} ${sans.variable} flex min-h-screen flex-col bg-[#ffffff] font-[family-name:var(--font-stories-sans)] text-[#141018] antialiased`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-white focus:px-4 focus:py-3 focus:font-semibold focus:text-[#141018] focus:shadow-lg"
      >
        Skip to main content
      </a>
      <div style={{ background: color }}>
        <LegalHeader />
      </div>

      <main id="main" className="flex-1">
        <div style={{ background: color }}>
          <div className="mx-auto w-full max-w-[1200px] px-5 pb-12 pt-10 sm:px-8 sm:pb-16 sm:pt-14">
            <p className="m-0 mb-4 text-[16px] font-extrabold">{eyebrow}</p>
            <h1 className="m-0 max-w-4xl font-[family-name:var(--font-stories-display)] text-[clamp(32px,9.5vw,76px)] font-normal leading-[1] tracking-[-0.02em]">
              {title}
            </h1>
            <p className="m-0 mt-5 text-[15px] font-semibold">Last updated {lastUpdated}</p>
          </div>
        </div>

        <div className="mx-auto w-full max-w-[1200px] px-5 py-12 sm:px-8 sm:py-16 lg:grid lg:grid-cols-[240px_1fr] lg:gap-16">
          <nav aria-label="On this page" className="mb-12 lg:mb-0">
            <div className="rounded-2xl bg-[#f3f1f5] p-5 lg:sticky lg:top-8">
              <p className="m-0 mb-3 text-[15px] font-extrabold">On this page</p>
              <ol className="m-0 list-none space-y-2 p-0">
                {sections.map((section, i) => (
                  <li key={section.id}>
                    <a href={`#${section.id}`} className={`flex gap-3 rounded py-0.5 text-[15px] text-[#141018] no-underline hover:underline ${focus}`}>
                      <span aria-hidden="true" className="w-5 shrink-0 font-[family-name:var(--font-stories-display)] text-[#141018]">
                        {i + 1}
                      </span>
                      <span>{section.title}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </nav>

          <div className="max-w-[680px] [&_a]:rounded [&_a]:text-[#141018] [&_a]:underline [&_a]:underline-offset-4 [&_a:hover]:text-[#141018] [&_a:focus-visible]:outline [&_a:focus-visible]:outline-[3px] [&_a:focus-visible]:outline-offset-[3px] [&_a:focus-visible]:outline-[#141018]">
            {children}
          </div>
        </div>
      </main>

      <LegalFooter />
    </div>
  )
}

export function LegalIntro({ children }: { children: ReactNode }) {
  return <p className="m-0 mb-12 text-[18px] leading-relaxed text-[#3b3542] sm:text-[19px]">{children}</p>
}

export function LegalList({ items }: { items: ReactNode[] }) {
  return (
    <ul className="list-none space-y-2.5 p-0">
      {items.map((item, i) => (
        <li key={i} className="relative pl-5 before:absolute before:left-0 before:top-[0.7em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-[#141018] before:content-['']">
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
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-8 border-t border-[#dcd8e0] py-9 first:border-t-0 first:pt-0">
      <div className="mb-4 flex items-baseline gap-3">
        <span aria-hidden="true" className="font-[family-name:var(--font-stories-display)] text-[18px] text-[#141018]">
          {number}
        </span>
        <h2 id={`${id}-title`} className="m-0 font-[family-name:var(--font-stories-display)] text-[22px] font-normal leading-tight tracking-[-0.01em] sm:text-[26px]">
          {title}
        </h2>
      </div>
      <div className="space-y-4 text-[16px] leading-relaxed text-[#3b3542] sm:text-[17px]">{children}</div>
    </section>
  )
}
