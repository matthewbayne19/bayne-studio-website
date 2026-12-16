import type { Metadata } from "next"
import { LegalPage, LegalSection } from "@/components/legal/legal-layout"

export const metadata: Metadata = {
  title: "Accessibility Statement — Bayne Studio",
  robots: { index: true, follow: true },
}

const sections = [
  { id: "commitment", title: "Our commitment" },
  { id: "standard", title: "Standard we follow" },
  { id: "how-we-test", title: "How we test" },
  { id: "known-limitations", title: "Known limitations" },
  { id: "feedback", title: "Feedback" },
]

export default function AccessibilityStatementPage() {
  return (
    <LegalPage eyebrow="Accessibility" title="Accessibility Statement" lastUpdated="December 2026" sections={sections}>
      <p className="text-base text-foreground/80 leading-relaxed mb-14 max-w-[560px]">
        Matthew Bayne LLC, doing business as Bayne Studio, wants everyone to be able to use
        baynestudio.com, including people who use screen readers, keyboards, magnification or
        other assistive technology.
      </p>

      <LegalSection id="commitment" number={1} title="Our commitment">
        <p>
          Accessibility is the core of the work we do for public institutions, so we hold our own
          site to the same bar we hold our clients&apos; sites to.
        </p>
      </LegalSection>

      <LegalSection id="standard" number={2} title="Standard we follow">
        <p>
          This site is designed and built to conform to the Web Content Accessibility Guidelines
          (WCAG) 2.1, Level AA, the standard named in the Department of Justice&apos;s ADA Title II
          web rule.
        </p>
      </LegalSection>

      <LegalSection id="how-we-test" number={3} title="How we test">
        <p>
          We check pages with automated tools (axe), keyboard-only navigation, browser zoom up to
          200%, phone-sized screens, and screen readers, and we re-check when pages change.
        </p>
      </LegalSection>

      <LegalSection id="known-limitations" number={4} title="Known limitations">
        <p>
          Some older pages built for individual clients, and links to sites we don&apos;t run, may
          not yet meet the same standard. If you hit a barrier anywhere, please tell us.
        </p>
      </LegalSection>

      <LegalSection id="feedback" number={5} title="Feedback">
        <p>
          Email <a href="mailto:hello@baynestudio.com" className="underline">hello@baynestudio.com</a>{" "}
          with the page and the problem. We aim to respond within two business days and can provide
          information in another format on request.
        </p>
      </LegalSection>
    </LegalPage>
  )
}
