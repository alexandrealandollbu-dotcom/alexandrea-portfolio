import Link from "next/link";
import { ArrowRight } from "lucide-react";
import FadeIn from "@/components/FadeIn";
import ImagePlaceholder from "@/components/ImagePlaceholder";

export const metadata = {
  title: "Social Media & Content — Alexandrea Landoll",
  description:
    "Managing content across platforms for brands spanning higher education, small business, and startups.",
};

/* ─── Stat pill ──────────────────────────────────────────── */
function StatPill({ value, label }: { value: string; label: string }) {
  return (
    <div className="inline-flex flex-col items-center px-5 py-3 border text-center"
      style={{ borderColor: "#e8c8cc", borderWidth: "0.5px", background: "#fdf5f6" }}>
      <span
        className="display text-2xl text-accent"
        style={{ fontFamily: "var(--cormorant-font), 'Cormorant Garamond', serif" }}
      >
        {value}
      </span>
      <span className="text-xs text-muted mt-0.5">{label}</span>
    </div>
  );
}

/* ─── Section header ─────────────────────────────────────── */
function SectionHeader({ index, org, role }: { index: string; org: string; role?: string }) {
  return (
    <div className="flex items-baseline gap-4 mb-8">
      <span className="text-xs text-muted tabular-nums">{index}</span>
      <div className="divider-accent" />
      <div>
        <h2
          className="display text-[2rem] text-ink leading-tight"
          style={{ fontFamily: "var(--cormorant-font), 'Cormorant Garamond', serif" }}
        >
          {org}
        </h2>
        {role && <p className="text-xs text-muted mt-1 tracking-wide">{role}</p>}
      </div>
    </div>
  );
}

export default function SocialMediaPage() {
  return (
    <>
      {/* ── Page intro ─────────────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-6 pt-16 pb-12">
        <FadeIn>
          <p className="text-xs tracking-[0.18em] uppercase text-accent mb-4">
            Social Media &amp; Content
          </p>
          <h1
            className="display text-[3rem] sm:text-[3.75rem] leading-[1.05] text-ink max-w-3xl"
            style={{ fontFamily: "var(--cormorant-font), 'Cormorant Garamond', serif" }}
          >
            Managing content across platforms for brands spanning higher
            education, small business, and startups.
          </h1>
        </FadeIn>
      </section>

      <div className="divider" />

      {/* ── 01 Belmont Alumni ──────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-6 section">
        <FadeIn>
          <SectionHeader
            index="01"
            org="Belmont University Alumni Engagement"
            role="Social Media & Communications Coordinator · Aug 2025 – Present"
          />
        </FadeIn>

        <FadeIn delay={80}>
          <div className="flex flex-wrap gap-3 mb-10">
            <StatPill value="486K+" label="Accounts reached" />
            <StatPill value="218" label="Posts tracked" />
            <StatPill value="2,232" label="Avg reach per post" />
            <StatPill value="28,722" label="Top post reach" />
          </div>
        </FadeIn>

        {/* Image grid */}
        <FadeIn delay={120}>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-8">
            {/* IMAGE PLACEHOLDER — Belmont Alumni Instagram post 1 */}
            <ImagePlaceholder label="Belmont Alumni — Instagram" aspectRatio="1/1" />
            {/* IMAGE PLACEHOLDER — Belmont Alumni Instagram post 2 */}
            <ImagePlaceholder label="Belmont Alumni — Instagram" aspectRatio="1/1" />
            {/* IMAGE PLACEHOLDER — Snowcoming top post */}
            <ImagePlaceholder label="Snowcoming post — 28K reach" aspectRatio="1/1" />
          </div>
        </FadeIn>

        {/* Callout card → Campaigns page */}
        <FadeIn delay={180}>
          <div className="callout flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-xs tracking-widest uppercase text-accent mb-1">Case Study</p>
              <p
                className="serif text-xl text-ink"
                style={{ fontFamily: "var(--cormorant-font), 'Cormorant Garamond', serif" }}
              >
                Homecoming 2026 — end-to-end campaign
              </p>
            </div>
            <Link href="/campaigns" className="btn-rose whitespace-nowrap">
              View Campaign
              <ArrowRight size={13} />
            </Link>
          </div>
        </FadeIn>
      </section>

      <div className="divider" />

      {/* ── 02 Mc.B Paving ─────────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-6 section">
        <FadeIn>
          <SectionHeader
            index="02"
            org="Mc.B Paving &amp; Sealcoating"
            role="Social Media + Email Marketing"
          />
        </FadeIn>

        <FadeIn delay={80}>
          <p className="text-sm text-muted mb-8 max-w-xl">
            Managed and analyzed through Meta Business Suite. Content included
            employee spotlights, branded graphics, and seasonal event posts.
          </p>
        </FadeIn>

        <FadeIn delay={120}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {/* IMAGE PLACEHOLDER — Mc.B employee spotlight */}
            <ImagePlaceholder label="Mc.B — employee spotlight" aspectRatio="1/1" />
            {/* IMAGE PLACEHOLDER — Mc.B branded graphic */}
            <ImagePlaceholder label="Mc.B — branded graphic" aspectRatio="1/1" />
            {/* IMAGE PLACEHOLDER — Mc.B event content */}
            <ImagePlaceholder label="Mc.B — event content" aspectRatio="1/1" />
            {/* IMAGE PLACEHOLDER — Mc.B social post */}
            <ImagePlaceholder label="Mc.B — social post" aspectRatio="1/1" />
          </div>
        </FadeIn>
      </section>

      <div className="divider" />

      {/* ── 03 BeBirthwise ─────────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-6 section">
        <FadeIn>
          <SectionHeader index="03" org="BeBirthwise" role="Social Media Manager" />
        </FadeIn>

        <FadeIn delay={80}>
          <p className="text-sm text-muted mb-6 max-w-xl">
            Midwifery and birth education organization in Nashville. Managed
            Instagram and TikTok strategy with a focus on in-person class
            promotions and community growth.
          </p>
        </FadeIn>

        <FadeIn delay={120}>
          <div className="flex flex-wrap gap-3 mb-10">
            <StatPill value="37%" label="Instagram growth" />
            <StatPill value="326.9%" label="TikTok engagement increase" />
            <StatPill value="Meta + TikTok" label="Platforms managed" />
          </div>
        </FadeIn>

        {/* Image grid */}
        <FadeIn delay={160}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {/* IMAGE PLACEHOLDER — BeBirthwise Instagram post 1 */}
            <ImagePlaceholder label="BeBirthwise — Instagram post" aspectRatio="1/1" />
            {/* IMAGE PLACEHOLDER — BeBirthwise Instagram post 2 */}
            <ImagePlaceholder label="BeBirthwise — Instagram post" aspectRatio="1/1" />
            {/* IMAGE PLACEHOLDER — BeBirthwise TikTok thumbnail */}
            <ImagePlaceholder label="BeBirthwise — TikTok content" aspectRatio="1/1" />
            {/* IMAGE PLACEHOLDER — BeBirthwise story/reel */}
            <ImagePlaceholder label="BeBirthwise — story / reel" aspectRatio="1/1" />
          </div>
        </FadeIn>
      </section>

      <div className="divider" />

      {/* ── 04 Video & Motion ──────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-6 section">
        <FadeIn>
          <SectionHeader index="04" org="Video &amp; Motion" />
        </FadeIn>

        <FadeIn delay={80}>
          <p className="text-sm text-muted mb-8">Short-form video content across platforms.</p>
        </FadeIn>

        <FadeIn delay={120}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* IMAGE PLACEHOLDER — Reel / embed 1 (replace with <iframe> or next/image) */}
            <ImagePlaceholder label="Reel embed 1" aspectRatio="9/16" />
            {/* IMAGE PLACEHOLDER — Reel / embed 2 */}
            <ImagePlaceholder label="Reel embed 2" aspectRatio="9/16" />
            {/* IMAGE PLACEHOLDER — Reel / embed 3 */}
            <ImagePlaceholder label="Reel embed 3" aspectRatio="9/16" />
          </div>
        </FadeIn>
      </section>
    </>
  );
}
