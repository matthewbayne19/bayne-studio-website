import localFont from "next/font/local"
import Image from "next/image"

// Self-hosted (latin, variable) because next/font/google has failed under Turbopack on Vercel.
const serif = localFont({
  src: [
    { path: "./fonts/newsreader-latin-opsz-normal.woff2", style: "normal" },
    { path: "./fonts/newsreader-latin-opsz-italic.woff2", style: "italic" },
  ],
  weight: "200 800",
  variable: "--font-civic-serif",
  display: "swap",
})
const sans = localFont({
  src: "./fonts/inter-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-civic-sans",
  display: "swap",
})

export const EMAIL = "hello@baynestudio.com"
const MAILTO = `mailto:${EMAIL}?subject=${encodeURIComponent("Free accessibility check")}`
const MULLIGANS = "https://www.mulliganshoboken.com"
const BARZI = "https://www.gobarzi.com"

const services = [
  { n: "01", title: "Accessibility audit", body: "A plain-English report of every WCAG 2.1 AA barrier on your site, page by page." },
  { n: "02", title: "Remediation", body: "We fix contrast, alt text, forms, headings, links and keyboard access on your current site." },
  { n: "03", title: "Accessible rebuild", body: "When patching isn't worth it: a new site, accessible from the first line, that your staff can update." },
  { n: "04", title: "Ongoing care", body: "Hosting, monitoring and re-checks so new pages don't bring new barriers." },
]

const process = [
  { title: "Free check", body: "We scan your site and send a short summary of what's failing and who it affects." },
  { title: "Full audit", body: "Automated scans plus manual keyboard and screen reader testing across your key pages, forms and documents." },
  { title: "Fix or rebuild", body: "We repair what's there, or rebuild if that costs less. Fixed scope, sized for small public budgets." },
  { title: "Stay compliant", body: "A published accessibility statement and periodic re-checks as your staff add content." },
]

const facts = [
  { value: "AA", body: "The WCAG 2.1 level the federal rule requires, and the level we build to." },
  { value: "iOS", body: "We also design and run our own app, barzi, live in Hoboken.", href: BARZI, link: "gobarzi.com" },
  { value: "1", body: "Product acquired, October 2025. Real software, shipped and sold." },
  { value: "NJ", body: "Based in Jersey City, working across Hudson County." },
]

const navLinks = [
  { label: "Accessibility", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "Work", href: "#work" },
]

const focus =
  "focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-[#d97a1f]"

export function CivicHome() {
  return (
    <div className={`${serif.variable} ${sans.variable} min-h-screen bg-[#f6f3ec] font-[family-name:var(--font-civic-sans)] text-[#14213d] antialiased`}>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-white focus:px-4 focus:py-3 focus:font-semibold focus:text-[#0b2545] focus:shadow-lg"
      >
        Skip to main content
      </a>

      <div className="bg-[#0b2545] px-5 py-2.5 text-center text-[13px] leading-snug text-[#e8edf5] sm:px-6">
        New federal rule: public websites must meet WCAG 2.1 AA by April 2027 or April 2028.
      </div>

      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <header className="flex flex-col gap-4 border-b border-[#d8d2c4] py-5 sm:py-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center justify-between gap-4">
            <a href="/" className={`rounded font-[family-name:var(--font-civic-serif)] text-[24px] font-medium tracking-[-0.01em] text-[#14213d] no-underline sm:text-[26px] ${focus}`}>
              Bayne Studio
            </a>
            <a
              href="#contact"
              className={`rounded-md bg-[#0b2545] px-4 py-3 text-[14px] font-semibold text-white no-underline hover:bg-[#13335c] md:hidden ${focus}`}
            >
              Free check
            </a>
          </div>
          <nav aria-label="Main" className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[15px] font-medium">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} className={`rounded py-1 text-[#0b2545] no-underline hover:text-[#8a3b12] hover:underline ${focus}`}>
                {l.label}
              </a>
            ))}
            <a
              href="#contact"
              className={`hidden rounded-md bg-[#0b2545] px-[18px] py-3 font-semibold text-white no-underline hover:bg-[#13335c] md:inline-block ${focus}`}
            >
              Request a free check
            </a>
          </nav>
        </header>
      </div>

      <main id="main">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <section className="flex flex-col gap-10 py-14 sm:py-20 lg:flex-row lg:items-end lg:gap-14 lg:py-[88px]">
            <div className="min-w-0 lg:flex-[1_1_600px]">
              <p className="mb-5 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#8a3b12] sm:mb-6 sm:text-[13px]">
                Web accessibility for public institutions
              </p>
              <h1 className="m-0 font-[family-name:var(--font-civic-serif)] text-[44px] font-normal leading-[1.02] tracking-[-0.025em] sm:text-[64px] lg:text-[84px] xl:text-[92px]">
                Public websites that <em>every</em> resident can use.
              </h1>
              <p className="mt-6 max-w-[600px] text-[18px] leading-relaxed text-[#3a4560] sm:mt-8 sm:text-[20px]">
                Bayne Studio helps towns, libraries and local institutions meet ADA Title II and WCAG 2.1 AA. We find the barriers on your site, fix them, and rebuild when it&apos;s time.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:gap-3.5">
                <a
                  href="#contact"
                  className={`rounded-md bg-[#0b2545] px-6 py-4 text-center font-semibold text-white no-underline hover:bg-[#13335c] ${focus}`}
                >
                  Get a free accessibility check
                </a>
                <a
                  href="#deadlines"
                  className={`rounded-md border-[1.5px] border-[#0b2545] px-[22px] py-[15px] text-center font-semibold text-[#0b2545] no-underline hover:bg-white ${focus}`}
                >
                  Know your deadline
                </a>
              </div>
            </div>

            <aside
              id="deadlines"
              aria-labelledby="deadlines-title"
              className="scroll-mt-6 rounded-xl border border-[#d8d2c4] bg-white p-6 shadow-[0_20px_40px_-24px_rgba(11,37,69,0.35)] sm:p-7 lg:flex-[1_1_340px]"
            >
              <h2 id="deadlines-title" className="m-0 text-[13px] font-semibold uppercase tracking-[0.1em] text-[#5a6478]">
                ADA Title II web rule deadlines
              </h2>
              <dl className="m-0">
                <div className="flex gap-4 border-b border-[#ebe6da] py-5 sm:gap-[18px] sm:py-[22px]">
                  <dt className="font-[family-name:var(--font-civic-serif)] text-[40px] leading-none text-[#8a3b12] sm:text-[44px]">2027</dt>
                  <dd className="m-0">
                    <span className="block font-semibold">April 26, 2027</span>
                    <span className="block text-[15px] leading-normal text-[#3a4560]">Governments serving 50,000 or more people</span>
                  </dd>
                </div>
                <div className="flex gap-4 pb-1.5 pt-5 sm:gap-[18px] sm:pt-[22px]">
                  <dt className="font-[family-name:var(--font-civic-serif)] text-[40px] leading-none text-[#0b2545] sm:text-[44px]">2028</dt>
                  <dd className="m-0">
                    <span className="block font-semibold">April 26, 2028</span>
                    <span className="block text-[15px] leading-normal text-[#3a4560]">Smaller towns and special districts, including libraries and SIDs</span>
                  </dd>
                </div>
              </dl>
              <p className="mb-0 mt-4 text-[13px] leading-normal text-[#5a6478]">
                Source:{" "}
                <a href="https://www.ada.gov/resources/2024-03-08-web-rule/" className={`text-[#0b2545] underline ${focus}`}>
                  ADA.gov web rule fact sheet
                </a>
                , as extended by the Department of Justice in April 2026.
              </p>
            </aside>
          </section>
        </div>

        <section id="services" aria-labelledby="services-title" className="scroll-mt-6 bg-[#0b2545] text-[#e8edf5]">
          <div className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 sm:py-[88px]">
            <h2 id="services-title" className="m-0 mb-3 font-[family-name:var(--font-civic-serif)] text-[34px] font-normal leading-tight tracking-[-0.02em] text-white sm:text-[44px] lg:text-[52px]">
              Accessibility is our specialty.
            </h2>
            <p className="m-0 mb-10 max-w-[640px] text-[17px] leading-relaxed text-[#c3cbdb] sm:mb-12 sm:text-[18px]">
              Fixed-scope work sized for small public budgets, delivered by an engineer who builds production software every day.
            </p>
            <ul className="m-0 grid list-none grid-cols-1 gap-8 p-0 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
              {services.map((s) => (
                <li key={s.n} className="border-t-2 border-[#ffd28a] pt-5 sm:pt-[22px]">
                  <span aria-hidden="true" className="block font-[family-name:var(--font-civic-serif)] text-[22px] text-[#ffd28a]">
                    {s.n}
                  </span>
                  <h3 className="mb-2 mt-2.5 text-[20px] font-semibold text-white">{s.title}</h3>
                  <p className="m-0 leading-relaxed text-[#c3cbdb]">{s.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <section id="process" aria-labelledby="process-title" className="scroll-mt-6 py-16 sm:py-[88px]">
            <p className="mb-4 mt-0 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#8a3b12] sm:text-[13px]">How it works</p>
            <h2 id="process-title" className="m-0 max-w-[760px] font-[family-name:var(--font-civic-serif)] text-[32px] font-normal leading-[1.1] tracking-[-0.02em] sm:text-[44px]">
              Clear steps, plain language, no surprises.
            </h2>
            <ol className="m-0 mt-10 grid list-none grid-cols-1 gap-0 p-0 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
              {process.map((p, i) => (
                <li key={p.title} className="flex gap-4 border-t border-[#d8d2c4] py-6 lg:block lg:py-7">
                  <span aria-hidden="true" className="font-[family-name:var(--font-civic-serif)] text-[30px] leading-none text-[#8a3b12] lg:block">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="m-0 text-[19px] font-semibold lg:mt-4">{p.title}</h3>
                    <p className="m-0 mt-2 leading-relaxed text-[#3a4560]">{p.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section id="work" aria-labelledby="work-title" className="flex scroll-mt-6 flex-col gap-8 border-t border-[#d8d2c4] py-16 sm:py-[88px] lg:flex-row lg:items-center lg:gap-14">
            <figure className="m-0 w-full overflow-hidden rounded-xl border border-[#d8d2c4] bg-white shadow-[0_24px_48px_-28px_rgba(11,37,69,0.45)] lg:flex-[1_1_520px]">
              <div aria-hidden="true" className="flex items-center gap-3 border-b border-[#ebe6da] bg-[#f1ece2] px-4 py-2.5">
                <span className="flex gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#d8d2c4]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#d8d2c4]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#d8d2c4]" />
                </span>
                <span className="flex-1 truncate rounded bg-white px-3 py-1 text-center text-[12px] text-[#5a6478]">mulliganshoboken.com</span>
              </div>
              <Image
                src="/work/mulligans-home.webp"
                alt="The new mulliganshoboken.com homepage: the pub's mural-covered building on First Street under the headline Welcome to Mulligan's"
                width={1600}
                height={1000}
                sizes="(min-width: 1024px) 580px, 100vw"
                className="block h-auto w-full"
              />
            </figure>
            <div className="flex min-w-0 flex-col gap-4 sm:gap-[18px] lg:flex-[1_1_440px]">
              <p className="m-0 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#8a3b12] sm:text-[13px]">Recent rebuild · Hoboken</p>
              <h2 id="work-title" className="m-0 font-[family-name:var(--font-civic-serif)] text-[30px] font-normal leading-[1.1] tracking-[-0.02em] sm:text-[40px] lg:text-[46px]">
                From an aging WordPress site to one the owner can run without calling anyone.
              </h2>
              <p className="m-0 text-[17px] leading-relaxed text-[#3a4560] sm:text-[18px]">
                We moved Mulligan&apos;s Pub to a new domain and email, migrated its mail off old hosting, and built a simple manager for schedules, photos and event requests. The same playbook works for a town calendar or a library&apos;s programs.
              </p>
              <a href={MULLIGANS} className={`self-start rounded font-semibold text-[#0b2545] underline underline-offset-4 hover:text-[#8a3b12] ${focus}`}>
                Visit mulliganshoboken.com<span aria-hidden="true"> →</span>
              </a>
            </div>
          </section>

          <section aria-label="About the studio" className="border-t border-[#d8d2c4] py-14 sm:py-16">
            <ul className="m-0 grid list-none grid-cols-2 gap-x-6 gap-y-8 p-0 lg:grid-cols-4 lg:gap-8">
              {facts.map((f) => (
                <li key={f.value}>
                  <span className="block font-[family-name:var(--font-civic-serif)] text-[44px] leading-none sm:text-[48px]">{f.value}</span>
                  <p className="m-0 mt-2 leading-normal text-[#3a4560]">
                    {f.body}
                    {f.href ? (
                      <>
                        {" "}
                        <a href={f.href} className={`rounded text-[#0b2545] underline ${focus}`}>
                          {f.link}
                        </a>
                      </>
                    ) : null}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>

      <footer id="contact" className="scroll-mt-6 bg-[#ebe5d8]">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-8 px-5 pb-10 pt-16 sm:px-8 sm:pt-20 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
          <div className="lg:flex-[1_1_520px]">
            <h2 className="m-0 font-[family-name:var(--font-civic-serif)] text-[36px] font-normal leading-[1.04] tracking-[-0.02em] sm:text-[48px] lg:text-[60px]">
              Find out where your site stands.
            </h2>
            <p className="m-0 mt-4 text-[17px] text-[#3a4560] sm:text-[18px]">Free accessibility check for public institutions in New Jersey.</p>
          </div>
          <a
            href={MAILTO}
            className={`rounded-md bg-[#0b2545] px-6 py-[18px] text-center text-[17px] font-semibold text-white no-underline hover:bg-[#13335c] sm:self-start sm:text-[18px] lg:self-auto ${focus}`}
          >
            {EMAIL}
          </a>
        </div>
        <div className="mx-auto flex max-w-[1200px] flex-col gap-3 border-t border-[#d8d2c4] px-5 pb-8 pt-5 text-[13px] text-[#4a5468] sm:px-8 md:flex-row md:flex-wrap md:justify-between">
          <span>Matthew Bayne LLC, d/b/a Bayne Studio · Jersey City, NJ</span>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2">
            <a href="/accessibility" className={`rounded underline ${focus}`}>Accessibility statement</a>
            <a href={BARZI} className={`rounded underline ${focus}`}>barzi</a>
            <a href="/privacy" className={`rounded underline ${focus}`}>Privacy</a>
            <a href="/terms" className={`rounded underline ${focus}`}>Terms</a>
          </nav>
        </div>
      </footer>
    </div>
  )
}
