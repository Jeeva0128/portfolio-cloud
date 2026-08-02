'use server'

import dns from 'dns'

export async function verifyEmailDomain(email: string): Promise<boolean> {
  try {
    const domain = email.split('@')[1]
    
    if (!domain) return false

    return new Promise((resolve) => {
      dns.resolveMx(domain, (err, addresses) => {
        if (err || !addresses || addresses.length === 0) {
          resolve(false)
        } else {
          resolve(true)
        }
      })
    })
  } catch (error) {
    console.error('DNS MX check failed:', error)
    return false
  }
}
