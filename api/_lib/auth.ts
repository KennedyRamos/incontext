import type { VercelRequest } from '@vercel/node'
import { verifyToken } from '@clerk/backend'

export class UnauthorizedError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'UnauthorizedError'
  }
}

function getAuthorizedParties() {
  const configured = (process.env.AUTHORIZED_PARTIES ?? 'http://localhost:3000')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean)

  const vercelUrls = [process.env.VERCEL_URL, process.env.VERCEL_BRANCH_URL]
    .filter((host): host is string => Boolean(host))
    .map((host) => `https://${host}`)

  return [...new Set([...configured, ...vercelUrls])]
}

export async function requireUserId(req: VercelRequest): Promise<string> {
  const header = req.headers.authorization
  const token = header?.startsWith('Bearer ') ? header.slice(7) : null

  if (!token) {
    throw new UnauthorizedError('Token ausente')
  }

  const secretKey = process.env.CLERK_SECRET_KEY

  if (!secretKey) {
    throw new Error('CLERK_SECRET_KEY não está definida')
  }

  try {
    const payload = await verifyToken(token, {
      secretKey,
      authorizedParties: getAuthorizedParties(),
    })
    return payload.sub
  } catch {
    throw new UnauthorizedError('Token inválido')
  }
}