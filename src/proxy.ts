import { NextResponse, type NextRequest } from "next/server";

/**
 * Runs on the server before a protected page renders. There are only two
 * kinds of pages:
 * - Protected: the paths in `config.matcher` below. Without a session they
 *   redirect to /login, so the page never flashes for signed-out users.
 * - Public: every other page. The proxy does not run on them.
 *
 * This only checks that the session cookie exists. The API still verifies
 * the token on every request.
 */
export function proxy(request: NextRequest) {
  if (!request.cookies.has("refresh_token")) {
    return NextResponse.redirect(new URL("/login", request.url));
  }
}

export const config = {
  // Must be written out here: Next.js reads this list at build time.
  matcher: ["/dashboard", "/interviews", "/interview/:path*", "/coach"],
};
