import localFont from "next/font/local"

// Self-hosted (latin, variable) to avoid next/font/google failing under Turbopack on Vercel.
const display = localFont({ src: "./fonts/Unbounded-latin-var.woff2", weight: "200 900", variable: "--font-night-display", display: "swap" })
const body = localFont({ src: "./fonts/Manrope-latin-var.woff2", weight: "200 800", variable: "--font-night-body", display: "swap" })

const PINK = "#ff4fa3"
const CYAN = "#5ef2ff"

const EMAIL = "hello@baynestudio.com"
const APP_STORE = "https://apps.apple.com/app/id6826678389"
const BARZI = "https://www.gobarzi.com"
const MULLIGANS = "https://www.mulliganshoboken.com"

const shots = [
  { src: "/work/barzi-tonight.webp", title: "Tonight", caption: "Everything on now and later, in time order.", alt: "barzi Tonight tab: karaoke on now, then trivia, live music and happy hours around Hoboken" },
  { src: "/work/barzi-discover.webp", title: "Discover", caption: "Pick a night by the thing you want to do.", alt: "barzi Discover tab: tiles for on right now, happy hour, trivia, live music, karaoke and the game" },
  { src: "/work/barzi-map.webp", title: "Map", caption: "Every bar on one map, with what's on.", alt: "barzi Map tab: every bar on one map with what's on tonight" },
  { src: "/work/barzi-venue.webp", title: "Bar page", caption: "Hours, what's there, and check-ins.", alt: "barzi bar page for Mulligan's Pub: hours, pool, darts, outdoor seating and TVs" },
]

const stats = [
  { value: "60+", label: "Hoboken bars on barzi, picked by hand" },
  { value: "1", label: "product acquired, Oct 2025", color: PINK },
  { value: "2", label: "iOS apps shipped from scratch" },
  { value: "100%", label: "designed and engineered in-house", color: CYAN },
]

const services = [
  { title: "iOS apps", body: "Concept to App Store and beyond. barzi, The Backroom.", color: PINK },
  { title: "Portals and tools", body: "Dashboards and admin panels people actually use. barzi's bar portal, the Mulligan's manager.", color: CYAN },
  { title: "Websites", body: "Custom, fast, and easy for owners to run. mulliganshoboken.com, gobarzi.com.", color: "#ffd166" },
  { title: "The plumbing", body: "Domains, email, migrations and hosting, handled so nothing breaks.", color: "#9b8cff" },
]

const nav = [
  { label: "barzi", href: "#barzi" },
  { label: "Work", href: "#work" },
  { label: "What we build", href: "#build" },
  { label: "Studio", href: "#studio" },
]

const eyebrow = "text-[12px] uppercase tracking-[0.3em]"
const h2 = "font-[family-name:var(--font-night-display)] font-extrabold tracking-[-0.03em] leading-[1.02]"
const pillPrimary = "inline-flex items-center rounded-full px-6 py-4 font-bold transition-opacity hover:opacity-90"
const pillGhost = "inline-flex items-center rounded-full border border-[#3a3550] px-6 py-4 font-semibold text-[#ece9f6] transition-colors hover:border-[#5ef2ff] hover:text-[#5ef2ff]"

function Phone({ src, alt, className = "", radius = "rounded-[32px]", frame = "rounded-[38px] p-[7px]" }: { src: string; alt: string; className?: string; radius?: string; frame?: string }) {
  return (
    <div className={`border border-[#2c2840] bg-black ${frame} ${className}`}>
      <img src={src} alt={alt} width={780} height={1696} className={`block h-auto w-full ${radius}`} loading="lazy" />
    </div>
  )
}

export function NightShiftHome() {
  return (
    <main className={`${display.variable} ${body.variable} min-h-screen overflow-x-hidden bg-[#07060d] font-[family-name:var(--font-night-body)] text-[#ece9f6] antialiased selection:bg-[#ff4fa3] selection:text-[#07060d]`}>
      {/* Header + hero */}
      <div className="mx-auto max-w-[1200px] px-6 md:px-8">
        <header className="flex flex-wrap items-center justify-between gap-4 py-6">
          <a href="#" className="font-[family-name:var(--font-night-display)] text-[18px] font-black tracking-[0.04em] text-[#ece9f6]">
            BAYNE<span style={{ color: PINK }}>/</span>STUDIO
          </a>
          <nav className="flex flex-wrap gap-x-7 gap-y-2 text-[14px] font-semibold">
            {nav.map((item) => (
              <a key={item.href} href={item.href} className="text-[#b9b4cc] transition-colors hover:text-[#ece9f6]">{item.label}</a>
            ))}
            <a href="#contact" className="text-[#5ef2ff] transition-colors hover:text-[#ece9f6]">Get in touch</a>
          </nav>
        </header>

        <section className="relative flex flex-wrap items-center gap-12 pb-24 pt-10 md:pt-16">
          <div className="relative z-10 min-w-0 flex-[1_1_560px]">
            <div className={`${eyebrow} mb-7 text-[13px]`} style={{ color: CYAN }}>Independent software studio · Jersey City</div>
            <h1 className="font-[family-name:var(--font-night-display)] text-[clamp(44px,7vw,104px)] font-black uppercase leading-[0.92] tracking-[-0.03em]">
              We build<br />for what<br />happens{" "}
              <span style={{ color: PINK, textShadow: `0 0 28px ${PINK}aa` }}>after 6pm.</span>
            </h1>
            <p className="mt-9 max-w-[540px] text-[18px] leading-[1.6] text-[#b9b4cc] md:text-[20px]">
              Bayne Studio makes its own apps and builds custom software for the places people go. Our app tells Hoboken what&apos;s on tonight, and we build for the bars on it too.
            </p>
            <div className="mt-9 flex flex-wrap gap-3.5">
              <a href="#barzi" className={`${pillPrimary} text-[#07060d]`} style={{ background: PINK }}>See barzi</a>
              <a href="#contact" className={pillGhost}>Build something with us</a>
            </div>
          </div>
          <div className="relative flex min-h-[520px] flex-[0_1_380px] justify-center md:min-h-[600px]">
            <div aria-hidden="true" className="absolute left-1/2 top-1/2 h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 md:h-[520px] md:w-[520px]" style={{ borderColor: PINK, boxShadow: `0 0 70px ${PINK}66, inset 0 0 70px ${PINK}33` }} />
            <Phone src="/work/barzi-tonight.webp" alt={shots[0].alt} className="relative w-[240px] -rotate-[4deg] shadow-[0_40px_90px_-20px_#000,0_0_60px_#5ef2ff22] md:w-[280px]" frame="rounded-[46px] p-[9px]" radius="rounded-[38px]" />
          </div>
        </section>
      </div>

      {/* Stats */}
      <div className="border-y border-[#221f33] bg-[#0b0a14]">
        <div className="mx-auto grid max-w-[1200px] grid-cols-2 gap-6 px-6 py-7 md:grid-cols-4 md:px-8">
          {stats.map((s) => (
            <div key={s.label}>
              <div className="font-[family-name:var(--font-night-display)] text-[30px] font-extrabold md:text-[36px]" style={s.color ? { color: s.color } : undefined}>{s.value}</div>
              <div className="mt-1 text-[14px] text-[#8f89a8]">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* barzi */}
      <section id="barzi" className="mx-auto max-w-[1200px] scroll-mt-6 px-6 pb-24 pt-24 md:px-8 md:pt-28">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-8">
          <div className="min-w-0 flex-[1_1_520px]">
            <span className={eyebrow} style={{ color: PINK }}>Our app · Live in Hoboken</span>
            <img src="/work/barzi-logo.svg" alt="barzi" width={300} height={74} className="my-6 block h-[56px] w-auto md:h-[72px]" />
            <h2 className={`${h2} text-[clamp(30px,4vw,52px)]`}>What&apos;s up tonight, at every bar in town.</h2>
          </div>
          <p className="m-0 flex-[1_1_360px] text-[18px] leading-[1.65] text-[#b9b4cc]">
            Trivia, karaoke, live music, happy hours and the game, plus which bars have a pool table, a rooftop or room for the dog. We designed it, built the iOS app, the data behind it and a portal where bars keep their own nights up to date.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-5 md:gap-7 lg:grid-cols-4">
          {shots.map((s) => (
            <figure key={s.title} className="m-0">
              <Phone src={s.src} alt={s.alt} />
              <figcaption className="mt-4">
                <div className="font-[family-name:var(--font-night-display)] text-[15px] font-semibold md:text-[16px]">{s.title}</div>
                <div className="mt-1 text-[14px] text-[#8f89a8]">{s.caption}</div>
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="mt-12 flex flex-wrap gap-3.5">
          <a href={APP_STORE} target="_blank" rel="noopener noreferrer" className={`${pillPrimary} bg-[#ece9f6] text-[#07060d]`}>Get it on the App Store</a>
          <a href={BARZI} target="_blank" rel="noopener noreferrer" className={pillGhost}>gobarzi.com ↗</a>
        </div>
      </section>

      {/* Mulligan's */}
      <section id="work" className="scroll-mt-6 border-y border-[#221f33] bg-[#0d0b18]">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-14 px-6 py-24 md:px-8">
          <div className="relative min-h-[380px] min-w-0 flex-[1_1_520px] md:min-h-[460px]">
            <img src="/work/mulligans-porch.jpg" alt="Mulligan's Pub on First Street, Hoboken" width={731} height={440} className="block h-[340px] w-[86%] rounded-[24px] object-cover md:h-[420px]" loading="lazy" />
            <Phone src="/work/barzi-venue.webp" alt="Mulligan's Pub's page in barzi" className="absolute -bottom-2.5 right-0 w-[150px] rotate-[5deg] shadow-[0_30px_60px_-10px_#000] md:w-[190px]" frame="rounded-[30px] p-[6px]" radius="rounded-[25px]" />
          </div>
          <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-5">
            <span className={eyebrow} style={{ color: CYAN }}>Client work · Hoboken</span>
            <h2 className={`${h2} text-[clamp(30px,4vw,48px)]`}>Mulligan&apos;s Pub: from a pin on barzi to a whole new setup.</h2>
            <p className="m-0 text-[18px] leading-[1.65] text-[#b9b4cc]">
              We moved a Hoboken pub off an outdated site and old hosting: a new website on its own domain, Google email with the old inbox brought over, and a custom manager where the owner posts the week&apos;s fixtures, adds photos and handles party bookings himself.
            </p>
            <ul className="m-0 grid list-none grid-cols-2 gap-3 p-0 text-[15px]">
              {["Website + domain", "Email migration", "Fixtures manager", "Party inquiries + calendar"].map((item) => (
                <li key={item} className="border-t border-[#2c2840] pt-2.5">{item}</li>
              ))}
            </ul>
            <a href={MULLIGANS} target="_blank" rel="noopener noreferrer" className="font-bold" style={{ color: PINK }}>mulliganshoboken.com ↗</a>
          </div>
        </div>
      </section>

      {/* The Backroom */}
      <section className="mx-auto max-w-[1200px] px-6 pt-24 md:px-8">
        <div className="relative flex flex-wrap items-center justify-between gap-8 overflow-hidden rounded-[28px] border border-[#2c2840] p-8 md:p-12">
          <div aria-hidden="true" className="absolute -right-20 -top-20 hidden h-[260px] md:block w-[260px] rounded-full border-2" style={{ borderColor: CYAN, boxShadow: `0 0 50px ${CYAN}44` }} />
          <div className="relative min-w-0 flex-[1_1_480px]">
            <span className={eyebrow} style={{ color: CYAN }}>Exit · October 2025</span>
            <h2 className={`${h2} mb-3 mt-3.5 text-[clamp(28px,3.6vw,44px)]`}>The Backroom</h2>
            <p className="m-0 max-w-[560px] text-[18px] leading-[1.65] text-[#b9b4cc]">
              Our first product: a nightlife discovery platform for iOS, built from zero on React Native, Node and Supabase. It was acquired in October 2025, and we took everything we learned straight into barzi.
            </p>
          </div>
          <span className="relative -rotate-[4deg] rounded-full px-5 py-3.5 font-[family-name:var(--font-night-display)] text-[18px] font-black text-[#07060d] md:text-[22px]" style={{ background: CYAN }}>ACQUIRED</span>
        </div>
      </section>

      {/* What we build */}
      <section id="build" className="mx-auto max-w-[1200px] scroll-mt-6 px-6 pb-24 pt-24 md:px-8 md:pt-28">
        <h2 className={`${h2} mb-3 text-[clamp(30px,4vw,52px)]`}>What we build</h2>
        <p className="mb-12 max-w-[600px] text-[18px] text-[#b9b4cc]">If it runs on a phone or in a browser, we can make it. Some recent examples:</p>
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-[20px] border border-[#221f33] bg-[#221f33] sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <div key={s.title} className="bg-[#07060d] p-8">
              <div className="h-2.5 w-2.5 rounded-full" style={{ background: s.color, boxShadow: `0 0 14px ${s.color}` }} />
              <h3 className="mb-2 mt-5 font-[family-name:var(--font-night-display)] text-[19px] font-semibold">{s.title}</h3>
              <p className="m-0 text-[15px] leading-[1.6] text-[#8f89a8]">{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Studio */}
      <section id="studio" className="scroll-mt-6 border-t border-[#221f33]">
        <div className="mx-auto flex max-w-[1200px] flex-wrap gap-12 px-6 py-24 md:px-8">
          <h2 className="m-0 flex-[1_1_400px] font-[family-name:var(--font-night-display)] text-[clamp(34px,4.6vw,60px)] font-black uppercase leading-[0.98] tracking-[-0.03em]">
            Small studio.<br /><span style={{ color: PINK }}>Real products.</span>
          </h2>
          <div className="flex min-w-0 flex-[1_1_460px] flex-col gap-4 text-[18px] leading-[1.7] text-[#b9b4cc]">
            <p className="m-0">Bayne Studio is run by Matthew Bayne, a software engineer with a computer science degree from Stevens Institute of Technology. We&apos;re based in Jersey City and work mostly next door in Hoboken.</p>
            <p className="m-0">We&apos;d rather show you something that works than send you a deck. Everything here is live, and we built all of it.</p>
          </div>
        </div>
      </section>

      {/* Contact */}
      <footer id="contact" className="scroll-mt-6 border-t border-[#221f33] bg-[#0b0a14]">
        <div className="mx-auto max-w-[1200px] px-6 pb-10 pt-24 md:px-8">
          <div className={`${eyebrow} mb-5 text-[13px]`} style={{ color: CYAN }}>Last call</div>
          <h2 className="m-0 font-[family-name:var(--font-night-display)] text-[clamp(38px,6vw,84px)] font-black uppercase leading-[0.95] tracking-[-0.03em]">
            Got something<br />to build?
          </h2>
          <a href={`mailto:${EMAIL}`} className="mt-8 inline-block border-b-2 pb-1.5 font-[family-name:var(--font-night-display)] text-[clamp(18px,2.6vw,32px)] font-semibold transition-colors hover:text-[#5ef2ff]" style={{ color: PINK, borderColor: PINK }}>{EMAIL}</a>
          <div className="mt-20 flex flex-wrap justify-between gap-4 border-t border-[#221f33] pt-6 text-[13px] text-[#8f89a8]">
            <span>© 2026 Matthew Bayne LLC, d/b/a Bayne Studio · Jersey City, NJ</span>
            <span className="flex flex-wrap gap-5">
              <a href={BARZI} target="_blank" rel="noopener noreferrer" className="hover:text-[#ece9f6]">barzi</a>
              <a href="https://www.linkedin.com/company/bayne-studio" target="_blank" rel="noopener noreferrer" className="hover:text-[#ece9f6]">LinkedIn</a>
              <a href="/privacy" className="hover:text-[#ece9f6]">Privacy</a>
              <a href="/terms" className="hover:text-[#ece9f6]">Terms</a>
              <a href="/barzi/support" className="hover:text-[#ece9f6]">barzi support</a>
            </span>
          </div>
        </div>
      </footer>
    </main>
  )
}
