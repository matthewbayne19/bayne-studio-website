import { NextRequest, NextResponse } from "next/server"

const redirects: Record<string, string> = {
  "/barzi": "https://www.gobarzi.com",
  "/barzi/privacy": "https://www.gobarzi.com/privacy",
  "/barzi/terms": "https://www.gobarzi.com/terms",
}

export function proxy(request: NextRequest) {
  const destination = redirects[request.nextUrl.pathname]

  if (!destination) {
    return NextResponse.next()
  }

  return NextResponse.redirect(destination, 301)
}

export const config = {
  matcher: ["/barzi", "/barzi/privacy", "/barzi/terms"],
}
