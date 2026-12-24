import localFont from "next/font/local"

// Self-hosted (latin) because next/font/google has failed under Turbopack on Vercel.
export const display = localFont({
  src: "./fonts/dela-gothic-one-latin.woff2",
  weight: "400",
  variable: "--font-stories-display",
  display: "swap",
})

export const sans = localFont({
  src: "./fonts/dm-sans-latin.woff2",
  weight: "400 800",
  variable: "--font-stories-sans",
  display: "swap",
})
