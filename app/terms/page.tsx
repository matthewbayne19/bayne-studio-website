import type { Metadata } from "next"
import { LegalIntro, LegalList, LegalPage, LegalSection } from "@/components/legal/legal-layout"

export const metadata: Metadata = {
  title: "Terms of Use — Bayne Studio",
  robots: { index: true, follow: true },
}

const sections = [
  { id: "using-the-site", title: "Using the Site" },
  { id: "not-legal-advice", title: "Not legal advice" },
  { id: "accessibility-checks", title: "Accessibility checks and reports" },
  { id: "engagements", title: "Paid work" },
  { id: "client-previews", title: "Client preview pages" },
  { id: "ownership", title: "Ownership" },
  { id: "disclaimers", title: "Disclaimers and liability" },
  { id: "governing-law", title: "Governing law" },
  { id: "changes", title: "Changes" },
  { id: "contact", title: "Contact" },
]

export default function TermsPage() {
  return (
    <LegalPage eyebrow="Legal" title="Terms of Use" lastUpdated="December 2026" color="#ffc52e" sections={sections}>
      <LegalIntro>
        These terms cover your use of baynestudio.com (the &quot;Site&quot;), run by Matthew Bayne LLC,
        doing business as Bayne Studio (&quot;we,&quot; &quot;us&quot;). By using the Site, you agree to them.
      </LegalIntro>

      <LegalSection id="using-the-site" number={1} title="Using the Site">
        <p>
          You may browse and share the Site for any lawful purpose. Please don&apos;t try to disrupt it,
          get around its security, or scrape it at a volume that affects other visitors.
        </p>
      </LegalSection>

      <LegalSection id="not-legal-advice" number={2} title="Not legal advice">
        <p>
          Information on the Site about the ADA, the Department of Justice&apos;s Title II web rule, WCAG
          and compliance deadlines is general information, current as of the date shown. It isn&apos;t
          legal advice. For decisions about your legal obligations, consult your own attorney.
        </p>
      </LegalSection>

      <LegalSection id="accessibility-checks" number={3} title="Accessibility checks and reports">
        <p>A free accessibility check or report from us:</p>
        <LegalList
          items={[
            "is a review of a sample of publicly available pages at a point in time, not a full audit of every page, document or system;",
            "describes issues we found, but isn't a certification or guarantee that a site is, or will become, compliant with any law or standard;",
            "creates no obligation for you to hire us, and no obligation for us to do further work.",
          ]}
        />
      </LegalSection>

      <LegalSection id="engagements" number={4} title="Paid work">
        <p>
          Contacting us, receiving a report, or discussing a project doesn&apos;t create a contract. Paid
          work begins only once scope, price and terms are agreed in writing, including a purchase order
          or agreement where your organization requires one. That written agreement controls over these
          terms.
        </p>
      </LegalSection>

      <LegalSection id="client-previews" number={5} title="Client preview pages">
        <p>
          Some pages on the Site are private previews made for specific businesses. They exist only to
          show what a site could look like, aren&apos;t a delivered product, aren&apos;t indexed by search
          engines, and may be changed or removed at any time.
        </p>
      </LegalSection>

      <LegalSection id="ownership" number={6} title="Ownership">
        <p>
          The Site&apos;s design, text and code belong to Bayne Studio. Names and logos of clients and
          other organizations belong to their owners and appear only to describe our work. Ownership of
          anything we build for you is set by your written agreement with us.
        </p>
      </LegalSection>

      <LegalSection id="disclaimers" number={7} title="Disclaimers and liability">
        <p>
          The Site and its content are provided &quot;as is,&quot; without warranties of any kind. To the
          extent the law allows, we aren&apos;t liable for indirect or consequential damages arising from
          your use of the Site or reliance on its general information.
        </p>
      </LegalSection>

      <LegalSection id="governing-law" number={8} title="Governing law">
        <p>These terms are governed by the laws of the State of New Jersey.</p>
      </LegalSection>

      <LegalSection id="changes" number={9} title="Changes">
        <p>
          We may update these terms. When we do, we&apos;ll change the date at the top of this page.
        </p>
      </LegalSection>

      <LegalSection id="contact" number={10} title="Contact">
        <p>
          Questions? Email <a href="mailto:hello@baynestudio.com">hello@baynestudio.com</a>.
        </p>
      </LegalSection>
    </LegalPage>
  )
}
