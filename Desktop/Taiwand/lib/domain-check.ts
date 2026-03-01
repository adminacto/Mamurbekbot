export function checkDomainAccess(): boolean {
  if (typeof window === "undefined") return true // SSR

  const hostname = window.location.hostname
  const allowedDomains = ["render.com", "vercel.app", "localhost", "127.0.0.1"]

  return allowedDomains.some((domain) => hostname.includes(domain) || hostname === domain)
}

export function getDomainInfo() {
  if (typeof window === "undefined") return { hostname: "server", isAllowed: true }

  const hostname = window.location.hostname
  const isAllowed = checkDomainAccess()

  return { hostname, isAllowed }
}
