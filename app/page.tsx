import type { Metadata, Viewport } from "next"
import { Stories } from "@/components/stories/stories"

const title = "Bayne Studio: apps for real life"
const description =
  "Bayne Studio is an independent app studio in Jersey City. We make barzi and Pupdate, and build iPhone apps, web apps, websites and custom tools."

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, url: "https://www.baynestudio.com", siteName: "Bayne Studio", type: "website" },
}

export const viewport: Viewport = { themeColor: "#ff7bac" }

export default function Home() {
  return <Stories />
}
