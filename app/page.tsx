import type { Metadata } from "next"
import { NightShiftHome } from "@/components/night/home"

export const metadata: Metadata = {
  title: "Bayne Studio: independent app and software studio",
  description: "Bayne Studio is an independent software studio in Jersey City. We make our own apps, like barzi, and build custom software, portals and websites for the places people go.",
}

export default function Home() {
  return <NightShiftHome />
}
