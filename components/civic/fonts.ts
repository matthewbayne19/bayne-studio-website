import localFont from "next/font/local"

// Self-hosted (latin, variable) because next/font/google has failed under Turbopack on Vercel.
export const serif = localFont({
  src: [
    { path: "./fonts/newsreader-latin-opsz-normal.woff2", style: "normal" },
    { path: "./fonts/newsreader-latin-opsz-italic.woff2", style: "italic" },
  ],
  weight: "200 800",
  variable: "--font-civic-serif",
  display: "swap",
})

export const sans = localFont({
  src: "./fonts/inter-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-civic-sans",
  display: "swap",
})
