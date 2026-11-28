import type { Resend } from "resend"

/**
 * Every owner copy of a form submission goes here.
 * Set ADMIN_NOTIFICATION_EMAIL to override the default inbox.
 */
export const ADMIN_NOTIFICATION_EMAIL =
  process.env.ADMIN_NOTIFICATION_EMAIL?.trim() || "trademarks@justprotected.com"

export function replyToAddress(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined
  const trimmed = value.trim()
  if (!trimmed || /[\r\n]/.test(trimmed)) return undefined
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) return undefined
  return trimmed
}

export function escapeHtml(value: unknown): string {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
}

type SendPayload = Parameters<Resend["emails"]["send"]>[0]

export type DeliveryResult = { ok: true; id: string } | { ok: false; error: string }

/**
 * Resend's SDK resolves with `{ data, error }` when the API rejects a message.
 * It does not throw, so callers that only await send() report success for mail
 * that was never accepted.
 */
export async function deliverEmail(client: Resend, payload: SendPayload): Promise<DeliveryResult> {
  const to = payload.to
  const subject = payload.subject
  try {
    const result = await client.emails.send(payload)
    const id = result.data?.id
    if (result.error || !id) {
      const error = result.error?.message || "Resend accepted the request but returned no email id"
      console.error("[email] Resend rejected the message", {
        to,
        subject,
        name: result.error?.name,
        error,
      })
      return { ok: false, error }
    }
    console.log("[email] Resend accepted the message", { id, to, subject })
    return { ok: true, id }
  } catch (err) {
    const error = err instanceof Error ? err.message : String(err)
    console.error("[email] Resend send threw", { to, subject, error })
    return { ok: false, error }
  }
}
