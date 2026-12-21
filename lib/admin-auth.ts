import "server-only"

import { redirect } from "next/navigation"

import { auth } from "@/auth"

export const MAX_ADMIN_EMAILS = 3

function getRawAdminEmails() {
  return process.env.CALENDAR_ADMIN_EMAILS?.trim() ?? ""
}

export function getAdminEmails() {
  return [
    ...new Set(
      getRawAdminEmails()
        .split(",")
        .map((email) => email.trim().toLowerCase())
        .filter(Boolean)
    ),
  ]
}

export function getAdminConfigurationError() {
  const emails = getAdminEmails()

  if (!emails.length) {
    return "missing" as const
  }

  if (emails.length > MAX_ADMIN_EMAILS) {
    return "too_many" as const
  }

  if (emails.some((email) => !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))) {
    return "invalid" as const
  }

  return null
}

export function isAdminConfigured() {
  return getAdminConfigurationError() === null
}

export function isAdminEmail(email: string | null | undefined) {
  if (!email || !isAdminConfigured()) {
    return false
  }

  return getAdminEmails().includes(email.trim().toLowerCase())
}

export async function hasAdminSession() {
  const session = await auth()
  return isAdminEmail(session?.user?.email)
}

export async function requireAdminSession() {
  const session = await auth()

  if (!isAdminEmail(session?.user?.email)) {
    redirect("/admin")
  }

  return session
}
