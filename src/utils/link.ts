export interface MailAddress {
  user: string
  domain: string
}

export interface ResolvedLink {
  href: string
  target?: string
  rel?: string
}

// The address is assembled at runtime so the bundled source never contains
// a literal email for scrapers to harvest.
function buildMailto(parts: MailAddress): string {
  return `mailto:${parts.user}${String.fromCharCode(64)}${parts.domain}`
}

// Mailto links, anchors and in-app routes must open in the same tab.
function isExternalHref(href: string): boolean {
  return !href.startsWith('mailto:') && !href.startsWith('#') && !href.startsWith('/')
}

export function resolveLink(href: string, mail?: MailAddress): ResolvedLink {
  const external = isExternalHref(href)

  return {
    href: mail ? buildMailto(mail) : href,
    target: external ? '_blank' : undefined,
    rel: external ? 'noopener noreferrer' : undefined,
  }
}
