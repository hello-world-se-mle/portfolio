import { BackToTop } from "@/components/BackToTop";
import { CommitCalendar } from "@/components/CommitCalendar";
import { Row, Section } from "@/components/Figure";
import { TimelineStrip } from "@/components/TimelineStrip";
import { VerticalTimeline } from "@/components/VerticalTimeline";
import { METRICS_AS_OF, person } from "@/content/site";

export default function Home() {
  return (
    <>
      <main className="mx-auto max-w-6xl px-6 pb-24 md:px-10">
        {/* The timeline is a margin element. Everything else — masthead
          included — shares one left and right edge inside the content
          column, so the page reads as a single measure. */}
        <div className="md:grid md:grid-cols-[112px_minmax(0,1fr)] md:gap-x-12">
          <div className="hidden md:block">
            <VerticalTimeline />
          </div>

          <div>
            {/* Masthead */}
            <header className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 py-8 font-mono text-[12px] tracking-[0.02em]">
              <p>
                <span className="tracking-[0.14em] uppercase">
                  {person.name}
                </span>
                <span className="text-faint"> · {person.location}</span>
              </p>
              <p className="text-graphite">
                {person.title} · {person.credential}
              </p>
            </header>

            {/* Thesis */}
            <div className="pt-6 pb-20 md:pt-16 md:pb-28">
              <h1 className="font-display text-[clamp(2.25rem,5.4vw,4.5rem)] leading-[0.98] tracking-[-0.015em]">
                Data scientist by day.
                <br />
                <em className="italic">Sole builder by night.</em>
              </h1>

              <div className="mt-10 grid gap-x-10 gap-y-6 md:grid-cols-[minmax(0,52ch)_minmax(0,1fr)]">
                <p className="text-[1.125rem] leading-[1.6] text-ink/85">
                  I own analytics at Meds.com — customer funnel, retention,
                  lifetime value, and the monitoring that keeps revenue from
                  breaking quietly. On my own time I designed, built, and now
                  run two live options-trading platforms.
                </p>
                <ul className="space-y-1 font-mono text-[11px] leading-[1.7] tracking-[0.02em] text-graphite">
                  <li>2 live products</li>
                  <li>150+ registered users</li>
                  <li>50 subscribers +</li>
                  <li className="text-products">2 iOS apps shipped</li>
                  <li className="pt-1 text-faint">as of {METRICS_AS_OF}</li>
                </ul>
              </div>

              {/* The sticky rail needs a margin a phone hasn't got, so narrow
                screens get the same two tracks lying down, once. */}
              <div className="mt-12">
                <TimelineStrip />
              </div>

              {/* The headline claims a night shift. This is the evidence. */}
              <div className="mt-12 md:mt-16">
                <CommitCalendar />
              </div>
            </div>

            <Section
              id="dte"
              track="products"
              kicker="Mar 2026 — now"
              title="My 0DTE Options"
              href="https://my0dteoptions.com"
            >
              <Row
                note={
                  <>
                    150+ registered users
                    <br />
                    50 subscribers +
                    <br />
                    <span className="text-faint">as of {METRICS_AS_OF}</span>
                  </>
                }
              >
                <p>
                  A subscription platform for traders working options that
                  expire the same day. It watches a universe of fourteen core
                  tickers plus a rotating set of featured names through the
                  session, scores where each one sits, and puts that read on the
                  web and on iOS before it goes stale.
                </p>
              </Row>
              <Row note="build · market · price · support">
                <p>
                  I designed it, built it, and I run it — and running it turns
                  out to be mostly not code. I do the marketing and the SEO,
                  write the content, set the pricing and the tiers, and answer
                  the support email. Nobody else has ever committed to the
                  repository, and every decision in it is one I had to live with
                  afterwards.
                </p>
              </Row>
            </Section>

            <Section
              id="wsob"
              track="products"
              kicker="Feb 2026 — now"
              title="Wall Street Option Bets"
              href="https://wallstreetoptionbets.com"
            >
              <Row note="3,600+ stocks scored daily">
                <p>
                  An AI stock-scoring platform. It scores thousands of stocks
                  every day, then puts that behind a screener, watchlists, paper
                  trading, and streaming AI chat. The iOS app is on the App
                  Store.
                </p>
              </Row>
              <Row>
                <p>
                  WSOB and 0DTE are separate products with separate customers
                  and separate billing. I build and run both — down to the blog,
                  the free tools, and the search work that brings people to the
                  door in the first place.
                </p>
              </Row>
            </Section>

            <Section
              id="monitoring"
              track="decisions"
              kicker="Apr 2026 — now"
              title="Watching the money move"
            >
              <Row note="3 revenue surfaces instrumented">
                <p>
                  At Meds.com I designed and deployed monitoring and alerting
                  across every revenue-critical touchpoint — the conversion
                  funnel on the site, order creation, and payment processing.
                  When one of them breaks, it surfaces in minutes instead of at
                  the end of the month.
                </p>
              </Row>
              <Row note="reporting to the c-suite">
                <p>
                  I am the data partner the executive team brings questions to,
                  which means the job is only half analysis. The other half is
                  turning a metric into a decision someone can actually make.
                </p>
              </Row>
            </Section>

            <Section
              id="growth"
              track="decisions"
              kicker="Sep 2022 — now"
              title="Where growth actually comes from"
            >
              <Row
                note={
                  <>
                    funnel · cohort · retention
                    <br />
                    ltv modelling
                  </>
                }
              >
                <p>
                  Advanced analytics across customer, payment, and marketing
                  data: finding which levers move conversion, retention,
                  revenue, and which ones only look like they do. The
                  interesting work is almost never the model — it is framing an
                  ambiguous question so that the answer can change what the
                  company does next.
                </p>
              </Row>
            </Section>

            <Section
              id="genome"
              track="decisions"
              kicker="Jan 2022 — Aug 2022"
              title="Patterns in the genome"
            >
              <Row note="machine learning · deep learning">
                <p>
                  At UT Southwestern I designed and trained convolutional
                  networks to find recurring structural and sequence patterns in
                  the human genome. It runs on the same instinct as the trading
                  work: find the thing that repeats, then do the harder work of
                  proving it is not noise.
                </p>
              </Row>
            </Section>

            {/* About */}
            <section
              id="about"
              className="scroll-mt-20 border-t border-rule pt-8 md:pt-10"
            >
              <p className="font-mono text-[11px] tracking-[0.16em] text-graphite uppercase">
                about
              </p>
              <div className="mt-7 space-y-5 pb-16 md:pb-24">
                <Row note="the same skill, twice">
                  <p>
                    By day I tell a company which levers move conversion and
                    retention. By night I run a subscription business where
                    retention is my own problem — my funnel, my churn, my
                    pricing, my money. The two halves of this page are one skill
                    pointed at someone else&rsquo;s business, and then at mine.
                  </p>
                </Row>
                <Row>
                  <p>
                    That loop is the part I find hard to get any other way. Most
                    analysis ends at a recommendation somebody else has to act
                    on, and you rarely learn whether you were right. Mine
                    doesn&rsquo;t get that luxury, which changes what I look at:
                    which numbers actually move behaviour, and which ones only
                    look decisive in a deck.
                  </p>
                </Row>
                <Row note={person.credential}>
                  <p>
                    I came to it through a Ph.D. in Biomedical Engineering,
                    which is mostly a long training in being careful about what
                    the evidence supports. That habit is the part I kept.
                  </p>
                </Row>
              </div>
            </section>

            {/* Contact */}
            <section
              id="contact"
              className="scroll-mt-20 border-t border-rule pt-8 md:pt-10"
            >
              <p className="font-mono text-[11px] tracking-[0.16em] text-graphite uppercase">
                contact
              </p>
              <h2 className="mt-3 font-display text-[clamp(1.9rem,4.2vw,2.9rem)] leading-[1.08]">
                Say hello.
              </h2>
              <p className="mt-5 max-w-[52ch] text-[1.0625rem] leading-[1.65] text-ink/85">
                Email is the fastest way to reach me, and I read all of it. I am
                always glad to talk about building and running products — how
                they get built, and what it takes to keep one alive afterwards.
              </p>
              <ul className="mt-8 space-y-2 pb-10 font-mono text-[13px]">
                <li>
                  <a
                    className="underline decoration-rule underline-offset-4 transition-colors hover:decoration-current"
                    href={`mailto:${person.email}`}
                  >
                    {person.email}
                  </a>
                </li>
                <li>
                  <a
                    className="underline decoration-rule underline-offset-4 transition-colors hover:decoration-current"
                    href={person.linkedin}
                    target="_blank"
                    rel="noreferrer"
                  >
                    linkedin ↗
                  </a>
                </li>
                <li>
                  <a
                    className="underline decoration-rule underline-offset-4 transition-colors hover:decoration-current"
                    href={person.github}
                    target="_blank"
                    rel="noreferrer"
                  >
                    github ↗
                  </a>
                </li>
              </ul>
            </section>
          </div>
        </div>
      </main>

      <BackToTop />
    </>
  );
}
