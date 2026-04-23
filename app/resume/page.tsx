import Link from "next/link";
import { Download, Maximize, Mail, ExternalLink, MapPin, Briefcase } from "lucide-react";
import FadeIn from "@/components/FadeIn";
import ImagePlaceholder from "@/components/ImagePlaceholder";

export const metadata = {
  title: "Resume — Alexandrea Landoll",
  description:
    "Resume and contact information for Alexandrea Landoll — Marketing & Analytics, graduating May 2026.",
};

const portfolioLinks = [
  { href: "/social-media", label: "Social Media & Content" },
  { href: "/brand-design", label: "Brand & Design" },
  { href: "/campaigns", label: "Marketing Campaigns" },
  { href: "/strategy", label: "Strategy & Analytics" },
];

const honors = [
  "Dean's List 2022–Present",
  "The Swaney Mary & Charles Academic Scholarship — Spring 2023",
  "Double Major: Marketing & Business Systems & Analytics — May 2026",
];

export default function ResumePage() {
  return (
    <>
      {/* ── Page intro ─────────────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-6 pt-16 pb-10">
        <FadeIn>
          <p className="text-xs tracking-[0.18em] uppercase text-accent mb-4">Resume</p>
          <h1
            className="display text-[3rem] sm:text-[3.75rem] leading-[1.05] text-ink"
            style={{ fontFamily: "var(--cormorant-font), 'Cormorant Garamond', serif" }}
          >
            Alexandrea Landoll
          </h1>
        </FadeIn>
      </section>

      <div className="divider" />

      {/* ── Main content ───────────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-6 section">
        <div className="grid md:grid-cols-[1fr_360px] gap-16 items-start">

          {/* Left — resume preview */}
          <FadeIn>
            <p className="text-xs tracking-widest uppercase text-muted mb-5">
              Resume Preview
            </p>

            {/* IMAGE PLACEHOLDER — Resume PDF screenshot page 1 */}
            <ImagePlaceholder
              label="Resume — PDF page 1 screenshot"
              aspectRatio="8.5/11"
              className="w-full border"
            />

            <div className="flex flex-wrap gap-3 mt-5">
              {/* Download button */}
              <a href="/springresume.pdf" download className="btn-primary">
                Download PDF
                <Download size={14} />
              </a>
              {/* View full screen */}
              <a
                href="/springresume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-rose"
              >
                View Full Screen
                <Maximize size={14} />
              </a>
            </div>
          </FadeIn>

          {/* Right — contact + links */}
          <FadeIn delay={120}>
            {/* Availability */}
            <div className="flex items-center gap-2 mb-6">
              <span className="pulse-dot" />
              <p className="text-xs text-muted leading-snug">
                Available for full-time roles · graduating May 2026
              </p>
            </div>

            {/* Contact block */}
            <div
              className="p-6 mb-6 flex flex-col gap-4"
              style={{ border: "0.5px solid #ececec" }}
            >
              <p className="text-xs tracking-widest uppercase text-muted">Contact</p>

              <a
                href="mailto:alexandrealandoll@gmail.com"
                className="flex items-start gap-3 text-sm text-ink hover:text-accent transition-colors"
              >
                <Mail size={14} className="text-accent mt-0.5 shrink-0" />
                alexandrealandoll@gmail.com
              </a>

              <a
                href="https://linkedin.com/in/alexandrea-landoll/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 text-sm text-ink hover:text-accent transition-colors"
              >
                <ExternalLink size={14} className="text-accent mt-0.5 shrink-0" />
                linkedin.com/in/alexandrea-landoll/
              </a>

              <div className="flex items-start gap-3 text-sm text-muted">
                <MapPin size={14} className="text-accent mt-0.5 shrink-0" />
                <span>
                  Loudonville, OH
                  <br />
                  <span className="text-xs">Open to opportunities across Ohio &amp; remote</span>
                </span>
              </div>

              <div className="flex items-start gap-3 text-sm text-muted">
                <Briefcase size={14} className="text-accent mt-0.5 shrink-0" />
                <span className="text-xs leading-relaxed">
                  Marketing Analyst · Paid Social · Email Marketing
                  <br />
                  Business Systems Analyst · Brand
                </span>
              </div>
            </div>

            {/* Portfolio quick links */}
            <div
              className="p-6 mb-6"
              style={{ border: "0.5px solid #ececec" }}
            >
              <p className="text-xs tracking-widest uppercase text-muted mb-4">
                Portfolio
              </p>
              <ul className="flex flex-col gap-2">
                {portfolioLinks.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="text-sm text-ink hover:text-accent transition-colors flex items-center gap-2"
                    >
                      <span className="text-accent text-xs">→</span>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Honors */}
            <div
              className="p-6"
              style={{ background: "#fdf5f6", border: "0.5px solid #e8c8cc" }}
            >
              <p className="text-xs tracking-widest uppercase text-accent mb-4">Honors</p>
              <ul className="flex flex-col gap-2">
                {honors.map((h, i) => (
                  <li key={i} className="text-xs text-muted leading-relaxed flex gap-2">
                    <span className="text-accent mt-0.5">—</span>
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
