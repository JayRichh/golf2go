import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

import { PRICES_PATH, eventTypes } from '~/lib/event-types'
import { locations } from '~/lib/locations'

const VALID_ROUTES = new Set([
  '',
  'about',
  'courses',
  'gallery',
  'book',
  'terms',
  'contact',
  // Location landing pages — derived from the single locations source so a new
  // location automatically becomes a valid route here.
  ...locations.map(l => l.path),
  // Event-type landing pages and the pricing page.
  ...eventTypes.map(e => e.path),
  PRICES_PATH
])

const BLOCKED_PATTERNS = [
  /\.(php|html|asp|aspx|jsp|cgi|pl|exe|dll|jar|json|sql|zip|tar|gz|log|bak)$/i,
  /wp-|wordpress|dup-installer|xmlrpc|install|admin|login|backup|cache|cgi-bin|bin|feed|rss/i,
  /\.well-known|\.env|\.git|\.svn|\.htaccess|\.htpasswd/i,
  /\/\d+u\d+/i, /\/[a-z]{2,8}\/\d+u\d+/i, /\/[a-z]{2,8}\/\d+/i,
  /\/category\/.*?\/\d+$/i, /\/category\/\d+\/\d+$/i, /\/category\/.*?\/listing$/i,
  /\/a2f6product\/product_id\/m\d+\/reviews$/i, /-\d{5,}\.html$/i,
  /\/20\d{2}-\d{2}-\d{2}\/\d+$/i,
  /\/(temp|tmp|updates|includes|misc|profiles|scripts|upgrade|vendor)/i,
  /\/tag\//i, /\/Fix-\d+\//i, /\/product\//i, /\/reviews\//i
]

const gone = () => new Response('Gone', { status: 410, headers: { 'X-Robots-Tag': 'noindex, nofollow' } })
// Unknown paths fall through to the app, which renders not-found.tsx with a 404 status.
const notFound = () => {
  const res = NextResponse.next()
  res.headers.set('X-Robots-Tag', 'noindex, nofollow')
  return res
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Allow all Next.js internal routes, API routes, static assets, and Vercel
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname.startsWith('/_vercel') ||
    pathname.startsWith('/images') ||
    pathname.startsWith('/assets') ||
    pathname.startsWith('/static') ||
    ['/favicon.ico', '/sitemap.xml', '/robots.txt', '/manifest.json', '/404'].includes(pathname) ||
    pathname.match(/\.(jpe?g|png|gif|svg|ico|webp|pdf|js|css|woff|woff2|ttf|eot)$/i)
  ) return NextResponse.next()

  // Block known spam/malicious patterns
  if (BLOCKED_PATTERNS.some(r => r.test(pathname))) return gone()

  // Allow valid routes
  if (!VALID_ROUTES.has(pathname.slice(1))) return notFound()

  return NextResponse.next()
}

export const config = { matcher: ['/((?!_next|_vercel).*)', '/api/:path*'] }
