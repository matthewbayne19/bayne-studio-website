import type { ReactNode } from "react"
import Image from "next/image"
import styles from "./stories.module.css"

export const EMAIL = "hello@baynestudio.com"

export type Slide = {
  id: string
  name: string
  color: string
  copy: ReactNode
  // Images load with the slide before theirs, so only the first two slides load up front.
  art: (loading: "eager" | "lazy") => ReactNode
}

type ShotProps = { src: string; alt: string; className: string; loading: "eager" | "lazy" }

// A plain app screenshot inside a phone bezel.
function Phone({ src, alt, className, loading }: ShotProps) {
  return (
    <div className={`${styles.phone} ${className}`}>
      <Image src={src} alt={alt} width={780} height={1696} loading={loading} />
    </div>
  )
}

// Pupdate's screenshots already include the phone.
function Cutout({ src, alt, className, loading, width, height }: ShotProps & { width: number; height: number }) {
  return <Image src={src} alt={alt} width={width} height={height} loading={loading} className={className} />
}

export const slides: Slide[] = [
  {
    id: "hello",
    name: "Hello",
    color: "#ff7bac",
    copy: (
      <>
        <h2 className={styles.heading}>We make apps for real life.</h2>
        <p>Bars. Dogs. Whatever you&apos;ve got.</p>
      </>
    ),
    art: (loading) => (
      <div className={`${styles.art} ${styles.hello}`}>
        <Phone className={styles.p1} src="/work/barzi-tonight.webp" alt="barzi on a phone" loading={loading} />
        <Cutout className={styles.p2} src="/work/pupdate-growth.webp" alt="Pupdate's growth chart on a phone" width={720} height={1254} loading={loading} />
      </div>
    ),
  },
  {
    id: "barzi",
    name: "barzi",
    color: "#8c7bff",
    copy: (
      <>
        <h2 className={styles.heading}>barzi</h2>
        <p>What&apos;s on tonight at 60+ hand-picked Hoboken bars.</p>
        <a className={styles.link} href="https://www.gobarzi.com">Get the app</a>
      </>
    ),
    art: (loading) => (
      <div className={`${styles.art} ${styles.barzi}`}>
        <Phone className={styles.p1} src="/work/barzi-discover.webp" alt="barzi's Discover screen" loading={loading} />
        <Phone className={`${styles.p2} ${styles.wideOnly}`} src="/work/barzi-tonight.webp" alt="barzi's Tonight screen" loading={loading} />
        <Phone className={`${styles.p3} ${styles.wideOnly}`} src="/work/barzi-map.webp" alt="barzi's map" loading={loading} />
      </div>
    ),
  },
  {
    id: "pupdate",
    name: "Pupdate",
    color: "#7fd39a",
    copy: (
      <>
        <h2 className={styles.heading}>Pupdate</h2>
        <p>The baby book for your dog. One photo a month, all the way up.</p>
        <a className={styles.link} href="https://www.getpupdate.com">Get the app</a>
      </>
    ),
    art: (loading) => (
      <div className={`${styles.art} ${styles.pupdate}`}>
        <Cutout className={styles.p1} src="/work/pupdate-camera.webp" alt="Pupdate's camera lining up a new photo with last month's" width={720} height={1235} loading={loading} />
        <Cutout className={`${styles.p2} ${styles.wideOnly}`} src="/work/pupdate-home.webp" alt="Pupdate's home screen" width={720} height={1256} loading={loading} />
        <Cutout className={`${styles.p3} ${styles.wideOnly}`} src="/work/pupdate-recap.webp" alt="A Pupdate recap video" width={720} height={1256} loading={loading} />
      </div>
    ),
  },
  {
    id: "mulligans",
    name: "Mulligan's",
    color: "#ffc52e",
    copy: (
      <>
        <h2 className={`${styles.heading} ${styles.medium}`}>Mulligan&apos;s Pub</h2>
        <p>New site, new email, and a manager the owner runs from their phone.</p>
        <a className={styles.link} href="https://www.mulliganshoboken.com">See the site</a>
      </>
    ),
    art: (loading) => (
      <div className={`${styles.art} ${styles.mulligans}`}>
        <Image className={styles.p1} src="/work/mulligans-home.webp" alt="The Mulligan's Pub home page" width={1600} height={1000} loading={loading} />
      </div>
    ),
  },
  {
    id: "the-backroom",
    name: "The Backroom",
    color: "#ff6b3d",
    copy: (
      <>
        <h2 className={`${styles.heading} ${styles.medium}`}>Our first app got bought.</h2>
        <p>The Backroom helped people find a night out. It was acquired in October 2025.</p>
      </>
    ),
    art: () => (
      <div className={`${styles.art} ${styles.backroom}`} aria-hidden="true">
        <div className={styles.p1}>SOLD</div>
      </div>
    ),
  },
  {
    id: "your-turn",
    name: "Your turn",
    color: "#54c8f5",
    copy: (
      <>
        <h2 className={styles.heading}>Your turn.</h2>
        <p>We build iPhone apps, web apps, websites and custom tools. Tell us your idea.</p>
        <a className={styles.link} href={`mailto:${EMAIL}`}>{EMAIL}</a>
        <div className={styles.legal}>
          <span>© 2026 Matthew Bayne LLC, Jersey City, NJ</span>
          <span>
            <a href="/privacy">Privacy</a>
            <a href="/terms">Terms</a>
            <a href="/accessibility">Accessibility</a>
          </span>
        </div>
      </>
    ),
    art: () => (
      <div className={`${styles.art} ${styles.yourTurn}`} aria-hidden="true">
        <div className={styles.p1}>Your app here</div>
      </div>
    ),
  },
]
