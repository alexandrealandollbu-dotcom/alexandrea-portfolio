import Link from "next/link";
import { Download, ArrowRight, Mail, ExternalLink } from "lucide-react";
import FadeIn from "@/components/FadeIn";
import CountUp from "@/components/CountUp";
import ImagePlaceholder from "@/components/ImagePlaceholder";

/* ─── Stats data ─────────────────────────────────────────── */
const stats = [
  {
    value: 486629,
    suffix: "+",
    label: "Accounts reached",
    sub: "Belmont Alumni Instagram",
  },
  {
    value: 326,
    suffix: "%",
    decimals: 0,
    label: "TikTok engagement increase",
    sub: "BeBirthwise",
  },
  {
    value: 245,
    suffix: "%",
    label: "Rebooking increase",
    sub: "Mc.B Paving email campaign",
  },
  {
    value: 200,
    suffix: "+",
    label: "Survey respondents",
    sub: "Killer Candy market research",
  },
];

/* ─── Skills data ────────────────────────────────────────── */
const marketingSkills = [
  "Canva", "CapCut", "Buffer", "HeyOrca", "Meta Business Suite",
  "Qualtrics", "Adobe Express", "Asana", "WordPress", "TikTok",
  "Instagram", "Facebook", "Linktree / Rebrandly",
];
const dataSkills = [
  "Power BI", "IBM SPSS", "SQL", "Python",
  "SAP Analytics", "Excel", "Google Workspace", "Trello",
];

export default function HomePage() {
  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-6 pt-20 pb-24">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left — headshot */}
          <FadeIn>
            {/* IMAGE PLACEHOLDER — replace with headshot (3:4 ratio) */}
            <ImagePlaceholder
              label="Headshot photo"
              aspectRatio="3/4"
              className="w-full max-w-sm mx-auto md:mx-0"
            />
          </FadeIn>

          {/* Right — text */}
          <div className="flex flex-col gap-7">
            <FadeIn delay={100}>
              <p className="text-xs tracking-[0.18em] uppercase text-accent font-normal">
                Marketing &amp; Analytics
              </p>
            </FadeIn>

            <FadeIn delay={180}>
              <h1
                className="display text-[3.5rem] sm:text-[4.5rem] leading-[1.05] text-ink"
                style={{ fontFamily: "var(--cormorant-font), 'Cormorant Garamond', serif" }}
              >
                Alexandrea Landoll
              </h1>
            </FadeIn>

            <FadeIn delay={250}>
              <p className="text-base text-muted leading-relaxed max-w-md">
                Hello! My name is Alexandrea Landoll. I&rsquo;m a Marketing and
                Business Systems &amp; Analytics double major at Belmont
                University, graduating May 2026 — with a passion for creating
                content that connects and data that tells a story. Outside of
                work you&rsquo;ll probably find me picking up a new craft,
                reading my horoscope, or getting lost in a good book.
              </p>
            </FadeIn>

            <FadeIn delay={320}>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link href="/campaigns" className="btn-primary">
                  View My Work
                  <ArrowRight size={14} />
                </Link>
                <a href="/springresume.pdf" download className="btn-outline">
                  Download Resume
                  <Download size={14} />
                </a>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* ── Stats ────────────────────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-6 section">
        <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0"
          style={{ borderColor: "#ececec", border: "0.5px solid #ececec" }}>
          {stats.map((stat, i) => (
            <FadeIn key={i} delay={i * 80} className="p-8 text-center">
              <p
                className="display text-[3rem] sm:text-[3.5rem] text-accent mb-2"
                style={{ fontFamily: "var(--cormorant-font), 'Cormorant Garamond', serif" }}
              >
                <CountUp value={stat.value} suffix={stat.suffix} decimals={stat.decimals} />
              </p>
              <p className="text-sm font-medium text-ink mb-1">{stat.label}</p>
              <p className="text-xs text-muted">{stat.sub}</p>
            </FadeIn>
          ))}
        </div>
      </section>

      <div className="divider" />

      {/* ── Bio ──────────────────────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-6 section">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          <FadeIn>
            <p
              className="display text-[2.25rem] leading-snug text-ink"
              style={{ fontFamily: "var(--cormorant-font), 'Cormorant Garamond', serif" }}
            >
              Double major.
              <br />
              Data-driven.
              <br />
              <em className="text-accent">Northeast Ohio-based.</em>
            </p>
          </FadeIn>
          <FadeIn delay={120}>
            <p className="text-[0.9375rem] text-muted leading-relaxed">
              Over the past few years, I&rsquo;ve managed social media accounts
              and campaigns across Instagram, Facebook, LinkedIn, and TikTok for
              a university alumni office, a small business, and a healthcare
              startup, growing engagement, building content calendars, and
              tracking performance through analytics dashboards. I&rsquo;m
              comfortable owning a campaign end-to-end, from strategy and asset
              creation to scheduling, reporting, and iteration.
            </p>
            <p className="text-[0.9375rem] text-muted leading-relaxed mt-4">
              On the creative side, I design branded graphics, reels, and
              campaign assets using Canva and Adobe Express, from event signage
              and email templates to social content across multiple brand voices.
              On the analytics side, I&rsquo;ve worked with Power BI, IBM SPSS,
              SQL, Python, and SAP Analytics on projects ranging from consumer
              market research and regression analysis to public health data
              storytelling for real clients.
            </p>
          </FadeIn>
        </div>
      </section>

      <div className="divider" />

      {/* ── Skills ───────────────────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-6 section bg-surface" style={{ background: "#fafafa" }}>
        <div className="max-w-6xl">
          <FadeIn>
            <p className="text-xs tracking-[0.18em] uppercase text-muted mb-8">Skills &amp; Tools</p>
          </FadeIn>
          <div className="grid md:grid-cols-2 gap-12">
            {/* Marketing */}
            <FadeIn delay={80}>
              <h3
                className="serif text-xl font-light mb-5 text-ink"
                style={{ fontFamily: "var(--cormorant-font), 'Cormorant Garamond', serif" }}
              >
                Marketing &amp; Content
              </h3>
              <div className="flex flex-wrap gap-2">
                {marketingSkills.map((s) => (
                  <span key={s} className="pill pill-accent">{s}</span>
                ))}
              </div>
            </FadeIn>

            {/* Data */}
            <FadeIn delay={160}>
              <h3
                className="serif text-xl font-light mb-5 text-ink"
                style={{ fontFamily: "var(--cormorant-font), 'Cormorant Garamond', serif" }}
              >
                Data &amp; Analytics
              </h3>
              <div className="flex flex-wrap gap-2">
                {dataSkills.map((s) => (
                  <span key={s} className="pill pill-gray">{s}</span>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* ── Contact ──────────────────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-6 section">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          <FadeIn>
            <h2
              className="display text-[2.5rem] leading-tight text-ink mb-3"
              style={{ fontFamily: "var(--cormorant-font), 'Cormorant Garamond', serif" }}
            >
              Open to new opportunities.
            </h2>
            <p className="text-sm text-muted">
              Marketing analyst, social media, brand, or email marketing roles.
            </p>
          </FadeIn>

          <FadeIn delay={120}>
            <ul className="flex flex-col gap-4">
              <li>
                <a
                  href="mailto:alexandrealandoll@gmail.com"
                  className="flex items-center gap-3 text-sm text-ink hover:text-accent transition-colors"
                >
                  <Mail size={15} className="text-accent" />
                  alexandrealandoll@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="https://linkedin.com/in/alexandrea-landoll/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-sm text-ink hover:text-accent transition-colors"
                >
                  <ExternalLink size={15} className="text-accent" />
                  linkedin.com/in/alexandrea-landoll/
                </a>
              </li>
              <li className="pt-2">
                <a href="/springresume.pdf" download className="btn-primary inline-flex">
                  Download Resume
                  <Download size={14} />
                </a>
              </li>
            </ul>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
