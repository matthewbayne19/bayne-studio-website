import type { Metadata } from "next"
import { LegalIntro, LegalList, LegalPage, LegalSection } from "@/components/legal/legal-layout"

export const metadata: Metadata = {
  title: "Accessibility Statement — Bayne Studio",
  robots: { index: true, follow: true },
}

const sections = [
  { id: "standard", title: "Our standard" },
  { id: "what-we-did", title: "How this site is built" },
  { id: "how-we-test", title: "How we test" },
  { id: "known-limitations", title: "Known limitations" },
  { id: "feedback", title: "Report a barrier" },
]

export default function AccessibilityStatementPage() {
  return (
    <LegalPage eyebrow="Accessibility" title="Accessibility Statement" lastUpdated="December 2026" sections={sections}>
      <LegalIntro>
        Accessibility is the core of our work for public institutions, so we hold baynestudio.com to the
        same standard we hold our clients&apos; sites to. Everyone should be able to use it, including
        people who use screen readers, keyboards, magnification or voice control.
      </LegalIntro>

      <LegalSection id="standard" number={1} title="Our standard">
        <p>
          This site is designed and built to conform to the Web Content Accessibility Guidelines (WCAG)
          2.1, Level AA, the standard named in the Department of Justice&apos;s ADA Title II web rule.
        </p>
      </LegalSection>

      <LegalSection id="what-we-did" number={2} title="How this site is built">
        <LegalList
          items={[
            "Text and controls meet AA color contrast.",
            "Every page works with a keyboard alone, with a visible focus outline and a skip link.",
            "Pages use real headings, landmarks and lists so screen readers can navigate them.",
            "Images have text alternatives; decorative elements are hidden from assistive technology.",
            "Layouts reflow on phones and at 200% zoom without sideways scrolling.",
          ]}
        />
      </LegalSection>

      <LegalSection id="how-we-test" number={3} title="How we test">
        <p>
          We check pages with automated testing (axe), keyboard-only navigation, browser zoom, phone-sized
          screens and screen readers, and we re-check whenever pages change.
        </p>
      </LegalSection>

      <LegalSection id="known-limitations" number={4} title="Known limitations">
        <p>
          A few private preview pages made for individual businesses, and sites we link to but don&apos;t
          run, may not meet the same standard. If you hit a barrier anywhere on this site, please tell us.
        </p>
      </LegalSection>

      <LegalSection id="feedback" number={5} title="Report a barrier">
        <p>
          Email <a href="mailto:hello@baynestudio.com">hello@baynestudio.com</a> with the page and what
          went wrong. We aim to reply within two business days and can provide any content in another
          format on request.
        </p>
      </LegalSection>
    </LegalPage>
  )
}
