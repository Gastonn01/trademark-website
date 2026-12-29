import Link from "next/link"
import { BlogArticle } from "@/components/blog-article"
import { pageMetadata, type FaqItem } from "@/lib/seo"

const path = "/blog/richardson-rockstar-gta-6-likeness-lawsuit"
const title = "George Anthony Richardson Sues Rockstar Over Alleged Use of His Likeness in GTA 6"
const seoTitle = "GTA 6 Likeness Lawsuit: What Richardson vs Rockstar Means"
const description =
  "Actor George Anthony Richardson alleges Rockstar Games used his likeness in GTA 6 without permission. What artists, athletes and creators should check before signing."

export const metadata = pageMetadata({
  title: `${seoTitle} | Just Protected`,
  description,
  path,
  type: "article",
  keywords:
    "George Anthony Richardson Rockstar, GTA 6 likeness lawsuit, Boobie Ike, actor likeness permission, performer contract scope",
})

const faqs: FaqItem[] = [
  {
    question: "Has a court found that Rockstar used George Anthony Richardson’s likeness?",
    answer:
      "No. IGN reported Richardson’s lawsuit and his allegations. IGN also reported that Rockstar had not publicly commented. The claims against Rockstar are allegations attributed to Richardson. They are not a judgment.",
  },
  {
    question: "What work does Richardson say he did, and what does he allege went beyond the deal?",
    answer:
      "Richardson said he began working with the team in June 2022 on motion capture, voice work and other performances, and that he was paid for that work. He alleged that the studio used “identifiable facial, physical, and performance characteristics” that were not included in the original negotiated terms.",
  },
  {
    question: "Who is credited with playing Boobie in the released game?",
    answer:
      "IGN reported that actor Mike Forbs is credited for playing Boobie in the version released in November. That credit is a fact in the reporting. It is not a finding about Richardson’s allegations.",
  },
]

export default function RichardsonRockstarGta6News() {
  return (
    <BlogArticle
      kicker="News · December 29, 2026"
      title={title}
      dek="IGN reported that actor George Anthony Richardson sued Rockstar Games, alleging the studio used his likeness for a GTA 6 character. The claims are allegations. Rockstar had not publicly commented."
      path={path}
      description={description}
      datePublished="2026-12-29"
      faqs={faqs}
      ctaHref="/free-search?audience=creator"
    >
      <h2>What happened</h2>
      <p>
        IGN reported on 28 December 2026 that actor George Anthony Richardson had sued Rockstar Games, alleging that
        the studio used his likeness for one of Grand Theft Auto VI’s most recognisable characters. The source is
        Michael Cripe’s{" "}
        <a href="https://www.ign.com/articles/actor-sues-rockstar-games-alleges-dev-used-his-likeness-for-gta-6-character-boobie">
          “Actor Sues Rockstar Games, Alleges Dev Used His Likeness for GTA 6 Character Boobie”
        </a>
        . This page stays inside that report. IGN cited an earlier report by TMZ that Richardson had filed the lawsuit
        in New York the previous week.
      </p>
      <p>
        Richardson alleges that Rockstar violated its deal with him by using his likeness to create the character
        Boobie Ike. He said he began working with the team in June 2022 on motion capture, voice work and other
        performances. He was paid for that work. He alleged that the studio used “identifiable facial, physical, and
        performance characteristics” that were not included in the original negotiated terms.
      </p>
      <p>
        According to Richardson, a casting director told him that Rockstar had not based the character’s appearance on
        his likeness and that his credit in the game would not be updated. IGN reported that another actor, Mike Forbs,
        is credited with playing Boobie in the version released in November.
      </p>
      <p>
        Richardson is suing the studio and related parties for breach of contract, unjust enrichment and other claims.
        IGN reported that Rockstar had not publicly commented. The case, as described by IGN, is based on Richardson’s
        allegations. His claim raises a question for anyone who lends their voice, performance or appearance to a
        commercial project: how far does the permission you give actually go?
      </p>

      <h2>Why it matters for artists, athletes and creators</h2>
      <p>
        Richardson’s dispute, as IGN described it, is about the scope of an agreement. Being hired and paid for a job
        is one matter. Defining which parts of a person’s identity the other party may use, and where, is another.
      </p>
      <p>
        Performers are not the only ones who sign this kind of agreement. Musicians record sessions and appear in
        promotional campaigns. Athletes provide images and recordings for sponsorships. Creators license photos, videos
        and voice recordings to brands. In each case, the final product or its promotion may differ from what the
        person expected when they agreed to take part.
      </p>
      <p>
        Long development periods can make this harder to follow. Richardson says his work began in June 2022, and IGN
        reported that the game came out in November 2026. If a project takes years, it helps to have a written record of
        what was originally agreed and to revisit those terms when the project changes. The{" "}
        <Link href="/blog/how-creators-protect-name-brand-and-likeness">creator likeness guide</Link> and the{" "}
        <Link href="/blog/athlete-nil-name-image-likeness-protection">athlete NIL guide</Link> cover the difference
        between a name used as a brand and permission to use a face, voice or performance.
      </p>

      <h2>Practical steps to protect your name</h2>
      <h3>List permitted uses before you sign</h3>
      <p>
        Separate your name, voice, appearance, photographs and motion or performance recordings. State whether each can
        be used in the main product, in advertising, on packaging or on merchandise. Check whether the agreement allows
        digital alterations or AI training. Those are contract questions to settle in writing. They are not a finding
        about this lawsuit.
      </p>
      <h3>Set limits and agree on credit</h3>
      <p>
        Record how long the permission lasts, where it applies and whether the other party can pass it on to someone
        else. Write down how you will be credited and what approval you need for any new use.
      </p>
      <h3>Keep the paperwork</h3>
      <p>
        Save signed contracts, amendments and emails about the work. If discussions change what was agreed, ask for the
        change to be confirmed in writing. If you later notice a use you did not expect, save dated screenshots and
        links before raising the issue.
      </p>
      <h3>Check your name as a trademark</h3>
      <p>
        If you sell music, merchandise, coaching or other goods and services under your own name or a stage name, find
        out whether anyone else has registered that name for similar goods or services. A trademark can help protect a
        name used as a brand. It does not replace a clear contract covering your voice and appearance. The{" "}
        <Link href="/blog/how-to-trademark-a-username-or-brand-name">username and brand-name guide</Link> is the filing
        overview. A <Link href="/free-search?audience=creator">free name check</Link> is a starting point, not a
        clearance and not legal advice.
      </p>

      <h2>Check your name</h2>
      <p>
        If you work under a personal name, stage name or brand, start with a{" "}
        <Link href="/free-search?audience=creator">free name check at Just Protected</Link>. You can see whether
        existing trademarks may conflict with the name you use.
      </p>

      <h2>Related reading</h2>
      <ul>
        <li>
          <Link href="/blog/how-creators-protect-name-brand-and-likeness">
            How creators protect their name, brand, and likeness
          </Link>
        </li>
        <li>
          <Link href="/blog/athlete-nil-name-image-likeness-protection">
            Athlete NIL protection: name, image, and likeness
          </Link>
        </li>
        <li>
          <Link href="/blog/how-to-trademark-a-username-or-brand-name">How to trademark a username or brand name</Link>
        </li>
      </ul>

      <h2>Source</h2>
      <p>
        Michael Cripe, “Actor Sues Rockstar Games, Alleges Dev Used His Likeness for GTA 6 Character Boobie,” IGN, 28
        December 2026.{" "}
        <a href="https://www.ign.com/articles/actor-sues-rockstar-games-alleges-dev-used-his-likeness-for-gta-6-character-boobie">
          Read the IGN article
        </a>
        .
      </p>
    </BlogArticle>
  )
}
