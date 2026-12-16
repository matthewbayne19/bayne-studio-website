import type { Metadata } from "next"
import { CivicHome } from "@/components/civic/home"

export const metadata: Metadata = {
  title: "Bayne Studio: web accessibility for public institutions",
  description:
    "Bayne Studio helps New Jersey towns, libraries and local institutions meet ADA Title II and WCAG 2.1 AA: accessibility audits, remediation, accessible rebuilds and ongoing care.",
}

export default function Home() {
  return <CivicHome />
}
