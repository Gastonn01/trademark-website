# Outreach email tracking

Click and open tracking for messages sent from `trademarks@justprotected.com`. Zoho Mail does not record opens. Each recipient gets one random token. The public URL contains that token and nothing else: no email address, no name, no sequential id.

Events are written to Supabase (`outreach_recipients` and `outreach_events`). Vercel runtime logs and Web Analytics are not the record. Those tables are readable only with `OUTREACH_TRACKING_SECRET`.

## One-time setup

1. In the Supabase SQL Editor, run the section **Outreach email tracking** at the bottom of [`supabase-setup.sql`](../supabase-setup.sql). That creates the tables, indexes, and locks them so the anon key cannot read or write them. Re-running the script is safe.
2. Generate a secret and set it in Vercel for Production and Preview (server-only, not `NEXT_PUBLIC_`):

```bash
openssl rand -base64 32
```

| Variable | Purpose |
| --- | --- |
| `OUTREACH_TRACKING_SECRET` | Bearer secret for minting tokens and reading events. At least 32 characters. |
| `NEXT_PUBLIC_SUPABASE_URL` or `SUPABASE_URL` | Already used by the site. |
| `SUPABASE_SERVICE_ROLE_KEY` | Already used by server routes. Required because row level security blocks the anon key. |

Do not put the secret in a query string. Vercel would keep it in the request log.

The tracking routes respond before this setup is finished (a pixel still returns, a click still redirects). Events are stored only after the SQL has been applied and the Supabase variables are present. Until `OUTREACH_TRACKING_SECRET` is set, the lookup routes answer `503`.

## Public URL shapes

```text
https://justprotected.com/o/{token}.gif
https://justprotected.com/c/{token}
https://justprotected.com/c/{token}?to=%2Fhow-it-works
```

- `{token}` is 43 characters from `A-Za-z0-9_-` (32 random bytes). It is not a database sequence.
- The open URL returns a 1×1 transparent GIF and records an `open`.
- The click URL records a `click` and responds `302` to a path on the same host. `to` defaults to `/`. A host other than this site is ignored and the recipient lands on the homepage. The token is not added to the destination.
- Use the apex host. `www` is redirected before a click is recorded; the `.gif` open URL is not passed through that redirect, so a `www` open URL still records, but minted links always use `https://justprotected.com`.
- Preview deployments mint `https://{preview}.vercel.app/...` links. Use those to test a preview. Links that go out to real recipients should be minted on production after this is deployed, so they stay on `justprotected.com`.

Example in the Zoho message. Put the URLs in the message itself. Do not add the recipient's email to either URL.

```html
<a href="https://justprotected.com/c/TOKEN">See how Just Protected works</a>
<img src="https://justprotected.com/o/TOKEN.gif" width="1" height="1" alt="" style="display:none;border:0;height:1px;width:1px;" />
```

Encode `to` when the path contains `?` or `#`. `/how-it-works?plan=pro` is `?to=%2Fhow-it-works%3Fplan%3Dpro`.

## Mint a token

`label` is an optional private note, such as a Google Sheet row id. It is stored in Supabase and returned only by these authenticated routes. It is never placed in the public URL. Leave the email address in the sheet.

```bash
curl -sS -X POST https://justprotected.com/api/outreach/tokens \
  -H "Authorization: Bearer $OUTREACH_TRACKING_SECRET" \
  -H "Content-Type: application/json" \
  -d '{"label":"sheet-row-12","to":"/how-it-works"}'
```

```json
{
  "recipients": [
    {
      "token": "…",
      "label": "sheet-row-12",
      "created_at": "2026-11-30T12:00:00.000Z",
      "open_url": "https://justprotected.com/o/….gif",
      "click_url": "https://justprotected.com/c/…?to=%2Fhow-it-works"
    }
  ]
}
```

`count` (1–20) mints several tokens that share one label. Omit `to` when the click should land on the homepage. A body that includes an email or phone field is rejected.

Paste `token`, `open_url`, and `click_url` into that sheet row, then send the email.

List tokens you have already minted:

```bash
curl -sS "https://justprotected.com/api/outreach/tokens?limit=50" \
  -H "Authorization: Bearer $OUTREACH_TRACKING_SECRET"
```

Each row includes the same URL fields plus a `summary` of opens and clicks. `click_url` in this list has no `to` path (homepage). The per-recipient `click_url` from the mint response is the one to put in the email.

## Read events

One recipient, newest event first. `limit` defaults to 50 and maxes at 200. `type` may be `open`, `click`, or `all`. On a single-token lookup, `type` filters the event list and `summary` still counts both opens and clicks.

```bash
curl -sS "https://justprotected.com/api/outreach/events?token=TOKEN" \
  -H "Authorization: Bearer $OUTREACH_TRACKING_SECRET"
```

```json
{
  "recipient": { "token": "…", "label": "sheet-row-12", "created_at": "…" },
  "summary": {
    "opens": 2,
    "clicks": 1,
    "suspected_prefetch_opens": 1,
    "first_open_at": "…",
    "last_open_at": "…",
    "first_click_at": "…",
    "last_click_at": "…"
  },
  "events": [],
  "summary_capped": false
}
```

Recent events across recipients:

```bash
curl -sS "https://justprotected.com/api/outreach/events?limit=50" \
  -H "Authorization: Bearer $OUTREACH_TRACKING_SECRET"
```

Each event has `id`, `token`, `event_type` (`open` or `click`), `created_at`, `user_agent`, `destination` (clicks only), `country` (two letters from Vercel, when present), `referrer` (origin only), `accept_language`, `suspected_prefetch`, and `client_key`. The recent list also includes `label`.

There is no email field and no IP address. `client_key` is 16 hex characters of a one-way hash of the token, client address, and user agent, so repeat hits from the same client can be grouped. It cannot be turned back into an address, and the same person produces a different key for a different token.

A missing or wrong secret returns `401` with `{"error":"Unauthorized"}` and no events. These routes send `Cache-Control: private, no-store`.

Update the sheet from `summary`: an open is `first_open_at`, a click is `first_click_at`. Treat `suspected_prefetch_opens` as weaker evidence (see below).

## What a hit stores

| Column | Meaning |
| --- | --- |
| `token` | The recipient token. |
| `event_type` | `open` or `click`. |
| `created_at` | When this request was recorded. |
| `user_agent` | Truncated client user agent. |
| `destination` | Path the click redirected to. Empty for opens. |
| `country` | `x-vercel-ip-country`, when Vercel sends it. |
| `referrer` | Origin of the `Referer` header, without path or query. |
| `accept_language` | First language tag only. |
| `suspected_prefetch` | True for known image proxies, `Purpose: prefetch`, and `HEAD` requests. |
| `client_key` | One-way fingerprint. Not an IP address. |

Unregistered tokens still get a GIF or a redirect, and nothing is written. That keeps random requests out of the table. Mint the token before the email goes out.

## Caveats

Opens are approximate.

- Apple Mail Privacy Protection fetches images through a proxy, often as soon as the message is delivered, and then caches the image. An open can mean the proxy fetched the pixel, not that the person looked at the message. Later opens on that device often never reach us. Those requests usually look like a normal browser, so they are not marked `suspected_prefetch`.
- Gmail and Yahoo image proxies are marked `suspected_prefetch`. The open still happened at the proxy. It is a weaker signal than a click.
- Some clients block remote images. No request means no open row, even if they read the email.
- Clients retry. Two open rows can be one person. Compare `client_key` and `created_at` before counting twice.
- Clicks are the stronger signal. A `302` is not cached (`no-store`). Security tools that `HEAD` a link are stored with `suspected_prefetch: true`.
- The pixel sends `Cache-Control: private, no-store` plus Vercel's `Vercel-CDN-Cache-Control: no-store`, `Pragma: no-cache`, and `Expires: 0`, so the CDN should not answer from cache. Mail clients that ignore those headers still will.
- A click whose `to` is not a path on this site (or an absolute URL of this site) redirects to `/` and stores `/`. Query parameters named like an email, phone, or name, and any query value containing `@`, are removed before the redirect so a contact address is not stored in the destination.
- `summary_capped: true` means more than 1000 events were loaded for that token (or 5000 while summarizing a token list). That is outside normal outreach volume.

This does not change marketing pages. Do not merge the tracking pull request until you mean to deploy it: merging to `main` deploys `justprotected.com`. A preview deployment can be exercised first. Persistence on that preview still requires the SQL above and the same Supabase project the preview is configured to use.
