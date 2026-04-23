import FadeIn from "@/components/FadeIn";
import ImagePlaceholder from "@/components/ImagePlaceholder";

export const metadata = {
  title: "Strategy & Analytics — Alexandrea Landoll",
  description:
    "Research, statistical analysis, and data visualization projects — where marketing meets data.",
};

function StatPill({ label }: { label: string }) {
  return <span className="pill pill-accent">{label}</span>;
}

function ToolTag({ label }: { label: string }) {
  return <span className="pill pill-gray">{label}</span>;
}

function BSACallout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mt-8 px-5 py-4 flex gap-4 items-start"
      style={{ background: "#fafafa", border: "0.5px solid #ececec" }}>
      <span className="text-xs tracking-widest uppercase text-accent whitespace-nowrap mt-0.5">BSA</span>
      <p className="text-xs text-muted leading-relaxed">{children}</p>
    </div>
  );
}

export default function StrategyPage() {
  return (
    <>
      {/* ── Page intro ─────────────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-6 pt-16 pb-12">
        <FadeIn>
          <p className="text-xs tracking-[0.18em] uppercase text-accent mb-4">
            Strategy &amp; Analytics
          </p>
          <h1
            className="display text-[3rem] sm:text-[3.75rem] leading-[1.05] text-ink max-w-3xl"
            style={{ fontFamily: "var(--cormorant-font), 'Cormorant Garamond', serif" }}
          >
            My marketing work is grounded in data.
          </h1>
          <p className="text-sm text-muted mt-4 max-w-xl">
            Three projects where research, statistical analysis, and data
            visualization drove real decisions.
          </p>
        </FadeIn>
      </section>

      <div className="divider" />

      {/* ══════════════════════════════════════════════════════
          Project 1 — Killer Candy
      ══════════════════════════════════════════════════════ */}
      <section className="max-w-6xl mx-auto px-6 section">
        <FadeIn>
          <div className="flex items-baseline gap-4 mb-6">
            <span className="text-xs text-muted">01</span>
            <div className="divider-accent" />
            <div>
              <p className="text-xs tracking-widest uppercase text-accent mb-1">MKT 4400</p>
              <h2
                className="display text-[2.25rem] text-ink leading-tight"
                style={{ fontFamily: "var(--cormorant-font), 'Cormorant Garamond', serif" }}
              >
                Killer Candy Market Research
              </h2>
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={80}>
          <div className="flex flex-wrap gap-2 mb-8">
            <StatPill label="200+ survey respondents" />
            <StatPill label="SPSS regression & correlation" />
            <StatPill label="Power BI visualization" />
          </div>
        </FadeIn>

        <FadeIn delay={100}>
          <div className="flex flex-wrap gap-2 mb-10">
            {["Qualtrics", "IBM SPSS", "Power BI", "Correlation Analysis", "Regression Analysis", "Consumer Segmentation", "Survey Design"].map(
              (t) => <ToolTag key={t} label={t} />
            )}
          </div>
        </FadeIn>

        {/* Process cards */}
        <FadeIn delay={120}>
          <div className="grid md:grid-cols-3 gap-px mb-12" style={{ background: "#ececec" }}>
            {[
              {
                num: "01",
                title: "The Brief",
                body: "Evaluate market demand for a new protein candy product — Killer Candy — using primary consumer research.",
              },
              {
                num: "02",
                title: "The Method",
                body: "Designed and deployed a 200+ respondent Qualtrics survey. Ran regression and correlation analysis in IBM SPSS to identify purchase drivers and segment buyers.",
              },
              {
                num: "03",
                title: "The Output",
                body: "Translated SPSS findings into Power BI visualizations and a strategic launch recommendation backed by consumer segmentation data.",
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

        {/* Key findings */}
        <FadeIn delay={140}>
          <h3
            className="serif text-lg font-light text-ink mb-4"
            style={{ fontFamily: "var(--cormorant-font), 'Cormorant Garamond', serif" }}
          >
            Key Findings
          </h3>
          <ul className="flex flex-col gap-2 mb-8">
            {[
              "Health-conscious 18–34 segment showed highest purchase intent",
              "Brand trust was a stronger predictor of intent than price sensitivity",
              "Three distinct buyer personas identified for targeted launch strategy",
            ].map((f, i) => (
              <li key={i} className="flex gap-3 text-sm text-muted">
                <span className="text-accent mt-0.5">—</span>
                {f}
              </li>
            ))}
          </ul>
        </FadeIn>

        {/* Images */}
        <FadeIn delay={160}>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {/* IMAGE PLACEHOLDER — SPSS output screenshot */}
            <ImagePlaceholder label="SPSS output screenshot" aspectRatio="4/3" />
            {/* IMAGE PLACEHOLDER — Power BI dashboard */}
            <ImagePlaceholder label="Power BI dashboard" aspectRatio="4/3" />
            {/* IMAGE PLACEHOLDER — Presentation slide */}
            <ImagePlaceholder label="Presentation slide" aspectRatio="4/3" />
          </div>
        </FadeIn>

        <BSACallout>
          Translating a business question into structured research methodology,
          applying statistical tools, communicating findings as actionable
          recommendations — this is the analyst skill set in practice.
        </BSACallout>
      </section>

      <div className="divider" />

      {/* ══════════════════════════════════════════════════════
          Project 2 — Tennessee Justice Center
      ══════════════════════════════════════════════════════ */}
      <section className="max-w-6xl mx-auto px-6 section">
        <FadeIn>
          <div className="flex items-baseline gap-4 mb-6">
            <span className="text-xs text-muted">02</span>
            <div className="divider-accent" />
            <div>
              <p className="text-xs tracking-widest uppercase text-accent mb-1">BSA 3820</p>
              <h2
                className="display text-[2.25rem] text-ink leading-tight"
                style={{ fontFamily: "var(--cormorant-font), 'Cormorant Garamond', serif" }}
              >
                Tennessee Justice Center Data Story
              </h2>
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={80}>
          <div className="flex flex-wrap gap-2 mb-8">
            <StatPill label="95 Tennessee counties analyzed" />
            <StatPill label="Real client — Tennessee Justice Center" />
            <StatPill label="Power BI" />
          </div>
        </FadeIn>

        <FadeIn delay={100}>
          <div className="flex flex-wrap gap-2 mb-10">
            {["Power BI", "Data Cleaning", "Data Integration", "Health Data", "Demographic Data", "Policy Recommendations", "Data Storytelling"].map(
              (t) => <ToolTag key={t} label={t} />
            )}
          </div>
        </FadeIn>

        {/* Real client callout */}
        <FadeIn delay={110}>
          <div className="callout mb-10">
            <p
              className="serif text-[1.375rem] font-light text-ink leading-snug"
              style={{ fontFamily: "var(--cormorant-font), 'Cormorant Garamond', serif" }}
            >
              This wasn&rsquo;t a classroom exercise — the Tennessee Justice
              Center is a real nonprofit. Our analysis was built to inform actual
              policy decisions.
            </p>
          </div>
        </FadeIn>

        {/* Problem + What We Did */}
        <div className="grid md:grid-cols-2 gap-12 mb-10">
          <FadeIn>
            <h3
              className="serif text-xl font-light text-ink mb-4"
              style={{ fontFamily: "var(--cormorant-font), 'Cormorant Garamond', serif" }}
            >
              The Problem
            </h3>
            <p className="text-sm text-muted leading-relaxed">
              Fentanyl overdose data for Tennessee was fragmented across multiple
              sources — county health records, state mortality reports, and
              demographic databases — with no unified view for policy analysis.
            </p>
          </FadeIn>
          <FadeIn delay={100}>
            <h3
              className="serif text-xl font-light text-ink mb-4"
              style={{ fontFamily: "var(--cormorant-font), 'Cormorant Garamond', serif" }}
            >
              What We Did
            </h3>
            <p className="text-sm text-muted leading-relaxed">
              Cleaned and integrated county-level health and demographic data
              across 95 Tennessee counties into a unified Power BI model.
              Identified geographic clusters, provider ratio gaps, and insurance
              coverage patterns driving mortality disparities.
            </p>
          </FadeIn>
        </div>

        {/* Key findings */}
        <FadeIn delay={120}>
          <ul className="flex flex-col gap-2 mb-10">
            {[
              "Rural counties with lowest provider ratios had highest mortality rates",
              "Insurance coverage gaps were the strongest single predictor of overdose mortality",
              "Three county clusters recommended for priority intervention",
            ].map((f, i) => (
              <li key={i} className="flex gap-3 text-sm text-muted">
                <span className="text-accent mt-0.5">—</span>
                {f}
              </li>
            ))}
          </ul>
        </FadeIn>

        {/* Images */}
        <FadeIn delay={140}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {/* IMAGE PLACEHOLDER — Power BI dashboard */}
            <ImagePlaceholder label="Power BI dashboard" aspectRatio="4/3" />
            {/* IMAGE PLACEHOLDER — Tennessee county map */}
            <ImagePlaceholder label="Tennessee county map" aspectRatio="4/3" />
            {/* IMAGE PLACEHOLDER — Chart / visualization */}
            <ImagePlaceholder label="Chart — provider ratios" aspectRatio="4/3" />
            {/* IMAGE PLACEHOLDER — Policy recommendation slide */}
            <ImagePlaceholder label="Policy slide" aspectRatio="4/3" />
          </div>
        </FadeIn>

        <BSACallout>
          End-to-end data pipeline — raw multi-source data cleaned, integrated,
          modeled, and visualized into a client-ready deliverable for a real
          nonprofit stakeholder.
        </BSACallout>
      </section>

      <div className="divider" />

      {/* ══════════════════════════════════════════════════════
          Project 3 — Dolly Parton IMC Strategy
      ══════════════════════════════════════════════════════ */}
      <section className="max-w-6xl mx-auto px-6 section">
        <FadeIn>
          <div className="flex items-baseline gap-4 mb-6">
            <span className="text-xs text-muted">03</span>
            <div className="divider-accent" />
            <div>
              <p className="text-xs tracking-widest uppercase text-accent mb-1">MKT 3210</p>
              <h2
                className="display text-[2.25rem] text-ink leading-tight"
                style={{ fontFamily: "var(--cormorant-font), 'Cormorant Garamond', serif" }}
              >
                Dolly Parton Broadway Musical IMC Strategy
              </h2>
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={80}>
          <div className="flex flex-wrap gap-2 mb-8">
            <StatPill label="Presented to industry professionals" />
            <StatPill label="CTK Enterprises stakeholder audience" />
            <StatPill label="Full IMC strategy" />
          </div>
        </FadeIn>

        <FadeIn delay={100}>
          <div className="flex flex-wrap gap-2 mb-10">
            {["Market Research", "Audience Segmentation", "Positioning Strategy", "IMC Framework", "Competitive Analysis", "Stakeholder Presentation", "PowerPoint"].map(
              (t) => <ToolTag key={t} label={t} />
            )}
          </div>
        </FadeIn>

        {/* Brief + Approach */}
        <div className="grid md:grid-cols-2 gap-12 mb-10">
          <FadeIn>
            <h3
              className="serif text-xl font-light text-ink mb-4"
              style={{ fontFamily: "var(--cormorant-font), 'Cormorant Garamond', serif" }}
            >
              The Brief
            </h3>
            <p className="text-sm text-muted leading-relaxed">
              Build a full integrated marketing communications strategy for a
              proposed Broadway musical based on Dolly Parton&rsquo;s brand and
              life story — presented live to CTK Enterprises and Results Global
              industry professionals.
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
              Built data-driven audience segmentation across three distinct
              personas, developed a full positioning strategy leveraging Dolly&rsquo;s
              cross-generational brand equity, and designed a complete channel
              plan spanning paid, owned, and earned media with a creative
              direction brief.
            </p>
          </FadeIn>
        </div>

        {/* Strategic outputs */}
        <FadeIn delay={120}>
          <h3
            className="serif text-lg font-light text-ink mb-4"
            style={{ fontFamily: "var(--cormorant-font), 'Cormorant Garamond', serif" }}
          >
            Strategic Outputs
          </h3>
          <ul className="flex flex-col gap-2 mb-10">
            {[
              "Audience segmentation — three defined personas with behavioral and psychographic profiles",
              "Positioning strategy — leveraging cross-generational brand equity",
              "Full channel plan — paid, owned, and earned media with budget allocation",
              "Creative direction brief — tone, visual language, and key messaging",
            ].map((f, i) => (
              <li key={i} className="flex gap-3 text-sm text-muted">
                <span className="text-accent mt-0.5">—</span>
                {f}
              </li>
            ))}
          </ul>
        </FadeIn>

        {/* Images */}
        <FadeIn delay={140}>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-4">
            {/* IMAGE PLACEHOLDER — IMC presentation slide 1 */}
            <ImagePlaceholder label="IMC strategy deck — slide 1" aspectRatio="16/9" />
            {/* IMAGE PLACEHOLDER — IMC presentation slide 2 */}
            <ImagePlaceholder label="IMC strategy deck — slide 2" aspectRatio="16/9" />
            {/* IMAGE PLACEHOLDER — IMC presentation slide 3 */}
            <ImagePlaceholder label="IMC strategy deck — slide 3" aspectRatio="16/9" />
            {/* IMAGE PLACEHOLDER — IMC presentation slide 4 */}
            <ImagePlaceholder label="IMC strategy deck — slide 4" aspectRatio="16/9" />
            {/* IMAGE PLACEHOLDER — IMC presentation slide 5 */}
            <ImagePlaceholder label="IMC strategy deck — slide 5" aspectRatio="16/9" />
          </div>
        </FadeIn>

        <BSACallout>
          Presenting data-driven recommendations to industry stakeholders and
          defending strategic decisions is a core competency for analyst roles —
          this project did exactly that, live, to real professionals.
        </BSACallout>
      </section>
    </>
  );
}
