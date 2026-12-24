import type { Metadata } from "next"
import { LegalIntro, LegalList, LegalPage, LegalSection } from "@/components/legal/legal-layout"

export const metadata: Metadata = {
  title: "Privacy Policy — Bayne Studio",
  robots: { index: true, follow: true },
}

const sections = [
  { id: "what-we-collect", title: "What we collect" },
  { id: "how-we-use-it", title: "How we use it" },
  { id: "service-providers", title: "Service providers" },
  { id: "accessibility-checks", title: "Accessibility checks" },
  { id: "retention", title: "How long we keep it" },
  { id: "your-choices", title: "Your choices" },
  { id: "our-apps", title: "Our apps" },
  { id: "changes", title: "Changes" },
  { id: "contact", title: "Contact" },
]

export default function PrivacyPolicyPage() {
  return (
    <LegalPage eyebrow="Legal" title="Privacy Policy" lastUpdated="December 2026" color="#54c8f5" sections={sections}>
      <LegalIntro>
        This policy explains how Matthew Bayne LLC, doing business as Bayne Studio (&quot;we,&quot;
        &quot;us&quot;), handles information connected to baynestudio.com (the &quot;Site&quot;). The short
        version: we collect very little, we don&apos;t sell it, and we don&apos;t use tracking cookies.
      </LegalIntro>

      <LegalSection id="what-we-collect" number={1} title="What we collect">
        <LegalLists />
      </LegalSection>

      <LegalSection id="how-we-use-it" number={2} title="How we use it">
        <p>
          We use what you send us to reply, to discuss and deliver work you ask us for, and to keep
          ordinary business records. We use traffic statistics only to understand how the Site is used.
          We don&apos;t sell personal information, share it for advertising, or add you to a mailing list.
        </p>
      </LegalSection>

      <LegalSection id="service-providers" number={3} title="Service providers">
        <p>
          The Site is hosted by Vercel, and our email is provided by Google. These providers
          process data on our behalf so the Site and our inbox work, under their own privacy and security
          terms. We may also disclose information if the law requires it.
        </p>
      </LegalSection>

      <LegalSection id="accessibility-checks" number={4} title="Accessibility checks">
        <p>
          When we review a website&apos;s accessibility, we look only at pages and documents that are
          publicly available, the same as any visitor. We don&apos;t sign in, submit forms, or collect
          information about that site&apos;s visitors. Reports we prepare are shared only with the
          organization they&apos;re about, unless it tells us otherwise.
        </p>
      </LegalSection>

      <LegalSection id="retention" number={5} title="How long we keep it">
        <p>
          We keep emails for as long as needed to respond and, if we work together, for the length of the
          engagement plus a reasonable period for our records and tax obligations. Analytics are kept in
          aggregate only.
        </p>
      </LegalSection>

      <LegalSection id="your-choices" number={6} title="Your choices">
        <p>
          You can ask us to tell you what we hold about you, correct it, or delete it by emailing us. We
          aim to respond within 30 days.
        </p>
      </LegalSection>

      <LegalSection id="our-apps" number={7} title="Our apps">
        <p>
          This policy covers the Site only. Our apps have their own privacy policies:{" "}
          <a href="/barzi/privacy">barzi</a> and{" "}
          <a href="https://www.getpupdate.com/privacy">Pupdate</a>.
        </p>
      </LegalSection>

      <LegalSection id="changes" number={8} title="Changes">
        <p>
          We may update this policy as our work or the law changes. When we do, we&apos;ll change the date
          at the top of this page.
        </p>
      </LegalSection>

      <LegalSection id="contact" number={9} title="Contact">
        <p>
          Questions about this policy or your information? Email{" "}
          <a href="mailto:hello@baynestudio.com">hello@baynestudio.com</a>. Matthew Bayne LLC, Jersey
          City, New Jersey.
        </p>
      </LegalSection>
    </LegalPage>
  )
}

function LegalLists() {
  return (
    <>
      <p>We only collect:</p>
      <LegalList
        items={[
          <>
            <strong className="font-semibold text-[#141018]">What you send us.</strong> If you email us, we
            receive your name, email address and whatever you include in your message.
          </>,
          <>
            <strong className="font-semibold text-[#141018]">Basic traffic statistics.</strong> We use Vercel
            Web Analytics to count page views. It doesn&apos;t use cookies and doesn&apos;t identify
            individual visitors.
          </>,
          <>
            <strong className="font-semibold text-[#141018]">Standard server logs.</strong> Our hosting
            provider records technical data such as IP address and browser type to deliver and secure the
            Site.
          </>,
        ]}
      />
      <p>The Site has no contact forms, accounts or advertising.</p>
    </>
  )
}
