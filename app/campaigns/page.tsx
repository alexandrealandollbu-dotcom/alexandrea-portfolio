import FadeIn from "@/components/FadeIn";
import ImagePlaceholder from "@/components/ImagePlaceholder";

export const metadata = {
  title: "Marketing Campaigns — Alexandrea Landoll",
  description:
    "End-to-end campaign work — from strategy and coordination to execution and measurement.",
};

function StatPill({ label }: { label: string }) {
  return (
    <span className="pill pill-accent">{label}</span>
  );
}

function ToolTag({ label }: { label: string }) {
  return (
    <span className="pill pill-gray">{label}</span>
  );
}

function RoleBadge({ label }: { label: string }) {
  return (
    <span
      className="inline-block text-xs tracking-wide px-3 py-1"
      style={{ background: "#fafafa", border: "0.5px solid #ececec", color: "#888888" }}
    >
      {label}
    </span>
  );
}

export default function CampaignsPage() {
  return (
    <>
      {/* ── Page intro ─────────────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-6 pt-16 pb-12">
        <FadeIn>
          <p className="text-xs tracking-[0.18em] uppercase text-accent mb-4">
            Marketing Campaigns
          </p>
          <h1
            className="display text-[3rem] sm:text-[3.75rem] leading-[1.05] text-ink max-w-3xl"
            style={{ fontFamily: "var(--cormorant-font), 'Cormorant Garamond', serif" }}
          >
            A look at campaigns I&rsquo;ve built and contributed to, from content strategy and asset creation to execution and results.
          </h1>
          <p className="text-sm text-muted mt-4 max-w-xl">
            From building the strategy and coordinating across teams, to
            executing the content and measuring what moved the needle.
          </p>
        </FadeIn>
      </section>

      <div className="divider" />

      {/* ══════════════════════════════════════════════════════
          Campaign 1 — Homecoming 2026
      ══════════════════════════════════════════════════════ */}
      <section className="max-w-6xl mx-auto px-6 section">
        {/* Header */}
        <FadeIn>
          <div className="flex items-baseline gap-4 mb-6">
            <span className="text-xs text-muted">01</span>
            <div className="divider-accent" />
            <div>
              <p className="text-xs tracking-widest uppercase text-accent mb-1">
                Belmont University
              </p>
              <h2
                className="display text-[2.25rem] text-ink leading-tight"
                style={{ fontFamily: "var(--cormorant-font), 'Cormorant Garamond', serif" }}
              >
                Homecoming 2026
              </h2>
            </div>
          </div>
        </FadeIn>

        {/* Stats */}
        <FadeIn delay={80}>
          <div className="flex flex-wrap gap-2 mb-8">
            <StatPill label="5 phases" />
            <StatPill label="6+ departments coordinated" />
            <StatPill label="441 likes — Coming Soon carousel" />
            <StatPill label="154 shares — Events carousel" />
          </div>
        </FadeIn>

        {/* Role badges */}
        <FadeIn delay={120}>
          <div className="flex flex-wrap gap-2 mb-10">
            <RoleBadge label="Posting schedule" />
            <RoleBadge label="Asset creation & distribution" />
            <RoleBadge label="Cross-dept coordination" />
          </div>
        </FadeIn>

        {/* Phase timeline */}
        <FadeIn delay={140}>
          <div className="phase-strip flex-wrap mb-12 overflow-x-auto">
            {[
              { phase: "Building Awareness", dates: "Nov–Dec 2025" },
              { phase: "Cultivating Interest", dates: "Jan 2026" },
              { phase: "Countdown", dates: "Feb 1–19" },
              { phase: "Homecoming Event Coverage", dates: "Feb 18–21" },
              { phase: "Recap", dates: "Feb 23–27" },
            ].map((p, i) => (
              <div key={i} className="phase-item min-w-[7rem]">
                <p className="text-xs text-accent font-medium mb-1">{p.phase}</p>
                <p className="text-[0.65rem] text-muted">{p.dates}</p>
              </div>
            ))}
          </div>
        </FadeIn>

        {/* Overview + Approach */}
        <div className="grid md:grid-cols-2 gap-12 mb-12">
          <FadeIn>
            <h3
              className="serif text-xl font-light text-ink mb-4"
              style={{ fontFamily: "var(--cormorant-font), 'Cormorant Garamond', serif" }}
            >
              The Campaign
            </h3>
            <p className="text-sm text-muted leading-relaxed">
              Homecoming 2026 spanned five content phases across Instagram,
              Facebook, and email, building anticipation for the event, from a
              Save the Date in November through a post-event Recap in late
              February. I created and distributed visual assets, maintained the
              posting schedule, and coordinated with six-plus Belmont departments
              to align timing and messaging.
            </p>
          </FadeIn>
          <FadeIn delay={100}>
            <h3
              className="serif text-xl font-light text-ink mb-4"
              style={{ fontFamily: "var(--cormorant-font), 'Cormorant Garamond', serif" }}
            >
              The Approach
            </h3>
            <p className="text-sm text-muted leading-relaxed">
              Rather than treating Homecoming as a single announcement, I
              structured it as a narrative arc — each phase had a clear
              emotional goal. Save the Date generated early intrigue; Explore
              the Weekend drove event-page traffic; Countdown built momentum;
              Party Time captured the live energy; and Recap closed the loop
              and extended the emotional resonance post-event.
            </p>
          </FadeIn>
        </div>

        {/* Accent quote */}
        <FadeIn delay={120}>
          <div className="callout mb-12">
            <p
              className="serif text-[1.5rem] font-light text-ink leading-snug"
              style={{ fontFamily: "var(--cormorant-font), 'Cormorant Garamond', serif" }}
            >
              &ldquo;The Coming Soon carousel hit 441 likes — the highest
              engagement of the season — before a single event detail was
              published.&rdquo;
            </p>
          </div>
        </FadeIn>

        {/* Image grid */}
        <FadeIn delay={140}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {/* IMAGE PLACEHOLDER — Homecoming Coming Soon carousel (featured) */}
            <div className="col-span-2">
              <ImagePlaceholder
                label="Coming Soon carousel — 441 likes"
                aspectRatio="4/3"
                className="h-full"
              />
            </div>
            {/* IMAGE PLACEHOLDER — Chapel promo graphic */}
            <ImagePlaceholder label="Chapel promo graphic" aspectRatio="1/1" />
            {/* IMAGE PLACEHOLDER — Events carousel */}
            <ImagePlaceholder label="Events carousel — 154 shares" aspectRatio="1/1" />
            {/* IMAGE PLACEHOLDER — Story graphic */}
            <ImagePlaceholder label="Story graphic" aspectRatio="9/16" />
            {/* IMAGE PLACEHOLDER — Additional Homecoming content */}
            <ImagePlaceholder label="Homecoming content" aspectRatio="1/1" />
            {/* IMAGE PLACEHOLDER — Additional */}
            <ImagePlaceholder label="Homecoming content" aspectRatio="1/1" />
            {/* IMAGE PLACEHOLDER — Additional */}
            <ImagePlaceholder label="Homecoming content" aspectRatio="1/1" />
          </div>
        </FadeIn>
      </section>

      <div className="divider" />

      {/* ══════════════════════════════════════════════════════
          Campaign 2 — Mc.B Paving Email
      ══════════════════════════════════════════════════════ */}
      <section className="max-w-6xl mx-auto px-6 section">
        {/* Header */}
        <FadeIn>
          <div className="flex items-baseline gap-4 mb-6">
            <span className="text-xs text-muted">02</span>
            <div className="divider-accent" />
            <div>
              <p className="text-xs tracking-widest uppercase text-accent mb-1">
                Mc.B Paving &amp; Sealcoating
              </p>
              <h2
                className="display text-[2.25rem] text-ink leading-tight"
                style={{ fontFamily: "var(--cormorant-font), 'Cormorant Garamond', serif" }}
              >
                Email Campaign &amp; Customer Retention
              </h2>
            </div>
          </div>
        </FadeIn>

        {/* Stats */}
        <FadeIn delay={80}>
          <div className="flex flex-wrap gap-2 mb-10">
            <StatPill label="245% rebooking increase" />
            <StatPill label="11 → 38 rebookings" />
            <StatPill label="Monthly newsletter cadence" />
          </div>
        </FadeIn>

        {/* Three process cards */}
        <FadeIn delay={100}>
          <div className="grid md:grid-cols-3 gap-px bg-border mb-12" style={{ background: "#ececec" }}>
            {[
              {
                num: "01",
                title: "The Problem",
                body: "Mc.B had no formal system for following up with past customers. Estimates went untracked. Seasonal rebooking was purely word-of-mouth.",
              },
              {
                num: "02",
                title: "The Build",
                body: "I built a lightweight CRM to track estimate status and outcomes, layered with a Qualtrics satisfaction survey pipeline and a dashboard to monitor conversion rates.",
              },
              {
                num: "03",
                title: "The Campaign",
                body: "Monthly newsletters and targeted email sequences turned the CRM data into timely touchpoints — bringing customers back before competitor bids entered the picture.",
              },
            ].map((c) => (
              <div key={c.num} className="process-card bg-white">
                <p className="text-xs text-accent font-medium mb-4">{c.num}</p>
                <h4
                  className="serif text-lg font-light text-ink mb-3"
                  style={{ fontFamily: "var(--cormorant-font), 'Cormorant Garamond', serif" }}
                >
                  {c.title}
                </h4>
                <p className="text-sm text-muted leading-relaxed">{c.body}</p>
              </div>
            ))}
          </div>
        </FadeIn>

        {/* Tools */}
        <FadeIn delay={120}>
          <div className="flex flex-wrap gap-2 mb-8">
            {["Qualtrics", "Email Marketing", "CRM (custom build)", "Meta Business Suite", "Canva", "Excel / Dashboard"].map(
              (t) => <ToolTag key={t} label={t} />
            )}
          </div>
        </FadeIn>

        {/* Callout */}
        <FadeIn delay={140}>
          <div className="callout mb-12">
            <p className="text-xs tracking-widest uppercase text-accent mb-2">Key Build</p>
            <p
              className="serif text-[1.375rem] font-light text-ink leading-snug"
              style={{ fontFamily: "var(--cormorant-font), 'Cormorant Garamond', serif" }}
            >
              Built and maintained a lightweight CRM to monitor estimate
              outcomes and customer satisfaction — turning raw data into a
              retention engine.
            </p>
          </div>
        </FadeIn>

        {/* Image grid */}
        <FadeIn delay={160}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {/* IMAGE PLACEHOLDER — Mc.B newsletter sample 1 */}
            <ImagePlaceholder label="Newsletter sample — month 1" aspectRatio="3/4" />
            {/* IMAGE PLACEHOLDER — Mc.B newsletter sample 2 */}
            <ImagePlaceholder label="Newsletter sample — month 2" aspectRatio="3/4" />
            {/* IMAGE PLACEHOLDER — Email template design */}
            <ImagePlaceholder label="Email template design" aspectRatio="3/4" />
            {/* IMAGE PLACEHOLDER — Mc.B social graphic */}
            <ImagePlaceholder label="Mc.B — social graphic" aspectRatio="3/4" />
          </div>
        </FadeIn>
      </section>
    </>
  );
}
