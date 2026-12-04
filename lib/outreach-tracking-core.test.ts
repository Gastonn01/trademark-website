import assert from "node:assert/strict"
import { describe, it } from "node:test"
import {
  PRODUCTION_ORIGIN,
  TOKEN_PATTERN,
  TRACKING_PIXEL,
  acceptedDestination,
  bearerToken,
  cleanCount,
  cleanLabel,
  clientKey,
  isSuspectedPrefetch,
  mintToken,
  normalizeToken,
  parseEventType,
  parseLimit,
  preferredHost,
  redirectLocation,
  requestMeta,
  safeDestination,
  secretsMatch,
  summarize,
  trackingOrigin,
  trackingSecretStatus,
  trackingUrls,
} from "./outreach-tracking-core.ts"

const ORIGIN = PRODUCTION_ORIGIN

describe("tracking tokens", () => {
  it("mints 43-character unguessable tokens", () => {
    const tokens = new Set(Array.from({ length: 20 }, () => mintToken()))
    assert.equal(tokens.size, 20)
    for (const token of tokens) {
      assert.match(token, TOKEN_PATTERN)
      assert.equal(normalizeToken(token), token)
      assert.equal(normalizeToken(`${token}.gif`), token)
      assert.equal(normalizeToken(`${token}.GIF`), token)
    }
  })

  it("rejects sequential and short ids", () => {
    assert.equal(normalizeToken("1"), null)
    assert.equal(normalizeToken("42"), null)
    assert.equal(normalizeToken("not-a-token"), null)
    assert.equal(normalizeToken(`${"a".repeat(42)}`), null)
    assert.equal(normalizeToken(`${"a".repeat(44)}`), null)
    assert.equal(normalizeToken(`${"a".repeat(43)}.gif`), "a".repeat(43))
  })
})

describe("destinations", () => {
  it("keeps same-site paths and drops contact details from the query", () => {
    assert.equal(safeDestination(null, ORIGIN), "/")
    assert.equal(safeDestination("/pricing", ORIGIN), "/pricing")
    assert.equal(safeDestination("/how-it-works?plan=pro#start", ORIGIN), "/how-it-works?plan=pro#start")
    assert.equal(safeDestination("https://justprotected.com/pricing", ORIGIN), "/pricing")
    assert.equal(safeDestination("https://www.justprotected.com/pricing", ORIGIN), "/pricing")
    assert.equal(
      safeDestination("/start?email=person@example.com&plan=pro", ORIGIN),
      "/start?plan=pro",
    )
    assert.equal(safeDestination("/?email=person@example.com", ORIGIN), "/")
  })

  it("refuses other hosts and protocol tricks", () => {
    const rejected = [
      "https://evil.example/phish",
      "//evil.example",
      "///evil.example",
      "javascript:alert(1)",
      "http://169.254.169.254/",
      "/\\evil.example",
      "https://justprotected.com.evil.example/",
      "https://evil.example/?next=https://justprotected.com",
      "https://user:pass@justprotected.com/pricing",
      `/${"a".repeat(600)}`,
    ]
    for (const value of rejected) {
      assert.equal(safeDestination(value, ORIGIN), "/", value)
      assert.equal(acceptedDestination(value, ORIGIN).ok, false, value)
    }
  })

  it("accepts a homepage path after an email query is removed", () => {
    const accepted = acceptedDestination("/?email=person@example.com", ORIGIN)
    assert.deepEqual(accepted, { ok: true, path: "/" })
    assert.deepEqual(acceptedDestination("/pricing", ORIGIN), { ok: true, path: "/pricing" })
  })

  it("builds a location only for an allowlisted host", () => {
    assert.equal(redirectLocation("/pricing", "justprotected.com"), "https://justprotected.com/pricing")
    assert.equal(redirectLocation("/pricing", "www.justprotected.com"), "https://justprotected.com/pricing")
    assert.equal(redirectLocation("/pricing", "localhost:3456"), "http://localhost:3456/pricing")
    assert.equal(
      redirectLocation("/pricing", "preview.vercel.app"),
      "https://preview.vercel.app/pricing",
    )
    assert.equal(redirectLocation("/pricing", "evil.example"), "/pricing")
    assert.equal(redirectLocation("/pricing", "preview.vercel.app.evil.example"), "/pricing")
    assert.equal(redirectLocation("//evil.example", "justprotected.com"), "https://justprotected.com/")
    assert.equal(trackingOrigin("evil.example"), PRODUCTION_ORIGIN)
    assert.equal(trackingOrigin("www.justprotected.com"), PRODUCTION_ORIGIN)
    assert.equal(
      preferredHost(new Headers({ host: "justprotected.com", "x-forwarded-host": "evil.vercel.app" })),
      "justprotected.com",
    )
    assert.equal(
      preferredHost(new Headers({ host: "internal.invalid", "x-forwarded-host": "branch.vercel.app" })),
      "branch.vercel.app",
    )
    assert.equal(preferredHost(new Headers({ host: "evil.example", "x-forwarded-host": "also-evil.example" })), null)
  })
})

describe("private api helpers", () => {
  it("compares secrets without accepting a short or empty value", () => {
    assert.equal(trackingSecretStatus(undefined), "OUTREACH_TRACKING_SECRET is not set")
    assert.match(trackingSecretStatus("short") || "", /at least 32/)
    assert.equal(trackingSecretStatus("x".repeat(32)), null)
    const secret = "x".repeat(40)
    assert.equal(secretsMatch(secret, secret), true)
    assert.equal(secretsMatch(`${secret}!`, secret), false)
    assert.equal(secretsMatch("", secret), false)
    assert.equal(bearerToken("Bearer secret-value"), "secret-value")
    assert.equal(bearerToken("Bearer secret-value extra"), "")
    assert.equal(bearerToken("Basic secret-value"), "")
  })

  it("validates labels, counts, and filters", () => {
    assert.deepEqual(cleanLabel("  sheet row 12  "), { ok: true, label: "sheet row 12" })
    assert.equal(cleanLabel("x".repeat(201)).ok, false)
    assert.deepEqual(cleanCount(undefined), { ok: true, count: 1 })
    assert.equal(cleanCount(21).ok, false)
    assert.equal(cleanCount(1.5).ok, false)
    assert.equal(parseLimit(null), 50)
    assert.equal(parseLimit("200"), 200)
    assert.equal(parseLimit("201"), null)
    assert.equal(parseEventType("open"), "open")
    assert.equal(parseEventType("bounce"), null)
  })
})

describe("request metadata", () => {
  it("flags known image proxies and does not store the ip", () => {
    const headers = new Headers({
      "user-agent": "Mozilla/5.0 (via ggpht.com GoogleImageProxy)",
      "x-forwarded-for": "203.0.113.8, 10.0.0.1",
      "x-vercel-ip-country": "us",
      referer: "https://mail.example/inbox?email=person@example.com",
      "accept-language": "en-GB,en;q=0.8",
    })
    assert.equal(isSuspectedPrefetch(headers.get("user-agent") || "", headers), true)
    const meta = requestMeta(headers, "a".repeat(43), "/pricing")
    assert.equal(meta.suspected_prefetch, true)
    assert.equal(meta.country, "US")
    assert.equal(meta.referrer, "https://mail.example")
    assert.equal(meta.accept_language, "en-GB")
    assert.equal(meta.destination, "/pricing")
    assert.equal(meta.client_key?.includes("203.0.113.8"), false)
    assert.equal(meta.client_key, clientKey("a".repeat(43), "203.0.113.8", meta.user_agent || ""))
    const again = requestMeta(headers, "b".repeat(43), null)
    assert.notEqual(again.client_key, meta.client_key)
  })

  it("flags purpose prefetch without treating a normal browser as one", () => {
    assert.equal(
      isSuspectedPrefetch("Mozilla/5.0", new Headers({ purpose: "prefetch" })),
      true,
    )
    assert.equal(isSuspectedPrefetch("Mozilla/5.0", new Headers()), false)
  })

  it("summarizes opens and clicks", () => {
    const summary = summarize([
      { event_type: "open", created_at: "2026-11-30T00:02:00.000Z", suspected_prefetch: true },
      { event_type: "click", created_at: "2026-11-30T00:03:00.000Z", suspected_prefetch: false },
      { event_type: "open", created_at: "2026-11-30T00:01:00.000Z", suspected_prefetch: false },
    ])
    assert.deepEqual(summary, {
      opens: 2,
      clicks: 1,
      suspected_prefetch_opens: 1,
      first_open_at: "2026-11-30T00:01:00.000Z",
      last_open_at: "2026-11-30T00:02:00.000Z",
      first_click_at: "2026-11-30T00:03:00.000Z",
      last_click_at: "2026-11-30T00:03:00.000Z",
    })
  })
})

describe("public urls and pixel", () => {
  it("uses the apex host and keeps the token out of the destination", () => {
    const token = mintToken()
    const urls = trackingUrls(PRODUCTION_ORIGIN, token, "/how-it-works")
    assert.equal(urls.open_url, `${PRODUCTION_ORIGIN}/o/${token}.gif`)
    assert.equal(urls.click_url, `${PRODUCTION_ORIGIN}/c/${token}?to=%2Fhow-it-works`)
    assert.equal(urls.click_url.includes("@"), false)
    assert.equal(trackingUrls(PRODUCTION_ORIGIN, token).click_url, `${PRODUCTION_ORIGIN}/c/${token}`)
  })

  it("is a 1x1 transparent gif", () => {
    assert.equal(TRACKING_PIXEL.byteLength, 43)
    assert.equal(Buffer.from(TRACKING_PIXEL).toString("ascii", 0, 6), "GIF89a")
    assert.equal(TRACKING_PIXEL[6] + (TRACKING_PIXEL[7] << 8), 1)
    assert.equal(TRACKING_PIXEL[8] + (TRACKING_PIXEL[9] << 8), 1)
    assert.equal(TRACKING_PIXEL[19], 0x21)
    assert.equal(TRACKING_PIXEL[20], 0xf9)
    assert.equal(TRACKING_PIXEL[22], 0x01)
  })
})
