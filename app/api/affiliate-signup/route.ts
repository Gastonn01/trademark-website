import { NextResponse } from "next/server"
import { Resend } from "resend"
import { v4 as uuidv4 } from "uuid"
import { ADMIN_NOTIFICATION_EMAIL, deliverEmail, escapeHtml, replyToAddress } from "@/lib/admin-notification"
import { getSupabaseClient } from "@/lib/supabase"
import { logDroppedSubmission, submissionSpamReason } from "@/lib/spam-guard"

let resend: Resend | null = null
try {
  if (process.env.RESEND_API_KEY) {
    resend = new Resend(process.env.RESEND_API_KEY)
  }
} catch (error) {
  console.error("[affiliate-signup] failed to initialize Resend:", error)
}

function field(value: unknown): string {
  if (value == null || value === "") return "Not provided"
  return escapeHtml(value)
}

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { name, email, platform, handle, followers, niche, hp, startedAt } = body ?? {}

    const spamReason = submissionSpamReason(hp, startedAt)
    if (spamReason) {
      logDroppedSubmission("affiliate-signup", spamReason, {
        name,
        email,
        platform,
        handle,
        followers,
        niche,
        startedAt,
      })
      return NextResponse.json({ message: "Signup received" })
    }

    if (!name || !email || !handle) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const signup = {
      id: uuidv4(),
      name,
      email,
      platform: platform || null,
      handle,
      followers: followers || null,
      niche: niche || null,
      status: "pending",
    }

    let saved = false
    try {
      const supabase = getSupabaseClient()
      const { error } = await supabase.from("affiliate_signups").insert(signup)
      if (error) {
        console.error("[affiliate-signup] insert failed:", error.message, {
          code: error.code,
          details: error.details,
          hint: error.hint,
          signup,
        })
      } else {
        saved = true
      }
    } catch (error) {
      console.error("[affiliate-signup] insert failed:", error instanceof Error ? error.message : error, { signup })
    }

    let emailed = false
    if (!resend) {
      console.error("[affiliate-signup] notification email failed: RESEND_API_KEY is not configured", { signup })
    } else {
      const delivery = await deliverEmail(resend, {
        from: "JustProtected <noreply@justprotected.com>",
        to: [ADMIN_NOTIFICATION_EMAIL],
        reply_to: replyToAddress(email),
        subject: `New affiliate sign-up: ${String(name).replace(/[\r\n]+/g, " ").slice(0, 120)}`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #059669;">New affiliate sign-up</h2>
            <p>Someone submitted the affiliate program form.</p>
            ${
              saved
                ? ""
                : `<p style="color: #9a3324;"><strong>The database insert failed.</strong> This email is the saved copy of the sign-up.</p>`
            }
            <div style="background-color: #f0fdf4; padding: 20px; border-radius: 8px; margin: 20px 0;">
              <p><strong>Name:</strong> ${field(name)}</p>
              <p><strong>Email:</strong> ${field(email)}</p>
              <p><strong>Platform:</strong> ${field(platform)}</p>
              <p><strong>Handle:</strong> ${field(handle)}</p>
              <p><strong>Followers:</strong> ${field(followers)}</p>
              <p><strong>Niche:</strong> ${field(niche)}</p>
              <p><strong>Status:</strong> ${field(signup.status)}</p>
              <p><strong>Signup id:</strong> ${field(signup.id)}</p>
              <p><strong>Submitted:</strong> ${new Date().toLocaleString()}</p>
            </div>
          </div>
        `,
      })
      emailed = delivery.ok
      if (!delivery.ok) {
        console.error("[affiliate-signup] notification email failed:", delivery.error, { signup })
      }
    }

    if (!saved && !emailed) {
      return NextResponse.json({ error: "Failed to save signup" }, { status: 500 })
    }

    return NextResponse.json({ message: "Signup received" })
  } catch (error) {
    console.error("[affiliate-signup] error:", error instanceof Error ? error.message : error)
    return NextResponse.json({ error: "Unexpected error" }, { status: 500 })
  }
}
