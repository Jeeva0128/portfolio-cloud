'use server'

/**
 * Validates an email address using a robust RFC 5322-compatible regex.
 * This replaces the previous dns.resolveMx() approach which broke in
 * serverless/sandboxed environments (ECONNREFUSED), silently blocking
 * all contact form submissions.
 */
export async function verifyEmailDomain(email: string): Promise<boolean> {
  try {
    if (!email || typeof email !== 'string') return false

    const trimmed = email.trim()

    // RFC 5322 compliant regex — catches typos, missing TLDs, bad formats
    const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*\.[a-zA-Z]{2,}$/

    if (!emailRegex.test(trimmed)) return false

    // Ensure the domain part has at least one dot (e.g. no "user@localhost")
    const domain = trimmed.split('@')[1]
    if (!domain || !domain.includes('.')) return false

    return true
  } catch (error) {
    console.error('Email validation failed:', error)
    return false
  }
}
