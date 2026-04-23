import FadeIn from "@/components/FadeIn";
import ImagePlaceholder from "@/components/ImagePlaceholder";

export const metadata = {
  title: "Brand & Design — Alexandrea Landoll",
  description:
    "Design work focused on brand consistency and visual identity across multiple organizations.",
};

function SectionHeader({ index, title }: { index: string; title: string }) {
  return (
    <div className="flex items-baseline gap-4 mb-8">
      <span className="text-xs text-muted tabular-nums">{index}</span>
      <div className="divider-accent" />
      <h2
        className="display text-[2rem] text-ink leading-tight"
        style={{ fontFamily: "var(--cormorant-font), 'Cormorant Garamond', serif" }}
      >
        {title}
      </h2>
    </div>
  );
}

export default function BrandDesignPage() {
  return (
    <>
      {/* ── Page intro ─────────────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-6 pt-16 pb-12">
        <FadeIn>
          <p className="text-xs tracking-[0.18em] uppercase text-accent mb-4">
            Brand &amp; Design
          </p>
          <h1
            className="display text-[3rem] sm:text-[3.75rem] leading-[1.05] text-ink max-w-3xl"
            style={{ fontFamily: "var(--cormorant-font), 'Cormorant Garamond', serif" }}
          >
            Design work focused on brand consistency and visual identity across
            multiple organizations.
          </h1>
        </FadeIn>
      </section>

      <div className="divider" />

      {/* ── 01 Event Materials ─────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-6 section">
        <FadeIn>
          <SectionHeader index="01" title="Event Materials" />
        </FadeIn>

        <FadeIn delay={80}>
          <p className="text-sm text-muted mb-8 max-w-xl">
            Signage, graphics, and promotional assets designed for live events
            across Belmont University and community organizations.
          </p>
        </FadeIn>

        {/* Featured + mosaic grid */}
        <FadeIn delay={120}>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-3">
            {/* IMAGE PLACEHOLDER — BUYA Ball welcome signage (large/featured) */}
            <div className="col-span-2 row-span-2">
              <ImagePlaceholder
                label="BUYA Ball — welcome signage"
                aspectRatio="4/3"
                className="h-full"
              />
            </div>
            {/* IMAGE PLACEHOLDER — Almost Alumni Breakfast graphics */}
            <ImagePlaceholder
              label="Almost Alumni Breakfast — event graphics"
              aspectRatio="1/1"
            />
            {/* IMAGE PLACEHOLDER — Andrea Bocelli Facebook invite */}
            <ImagePlaceholder
              label="Andrea Bocelli — Facebook invite"
              aspectRatio="1/1"
            />
          </div>
        </FadeIn>

        <FadeIn delay={180}>
          <div className="grid grid-cols-2 gap-3">
            {/* IMAGE PLACEHOLDER — Parade float graphics */}
            <ImagePlaceholder label="Parade float graphics" aspectRatio="16/9" />
            {/* IMAGE PLACEHOLDER — Additional event material */}
            <ImagePlaceholder label="Event graphic — additional" aspectRatio="16/9" />
          </div>
        </FadeIn>
      </section>

      <div className="divider" />

      {/* ── 02 Brand Identity Assets ───────────────────────── */}
      <section className="max-w-6xl mx-auto px-6 section">
        <FadeIn>
          <SectionHeader index="02" title="Brand Identity Assets" />
        </FadeIn>

        <FadeIn delay={80}>
          <p className="text-sm text-muted mb-10 max-w-xl">
            Brand system components and template designs for Mc.B Paving and
            Belmont Alumni — built for consistency across digital and print.
          </p>
        </FadeIn>

        {/* Mc.B brand system */}
        <FadeIn delay={100}>
          <h3
            className="serif text-lg font-light text-muted uppercase tracking-widest text-xs mb-4"
          >
            Mc.B Paving &amp; Sealcoating
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-12">
            {/* IMAGE PLACEHOLDER — Mc.B email signature */}
            <ImagePlaceholder label="Mc.B — email signature" aspectRatio="3/2" />
            {/* IMAGE PLACEHOLDER — Mc.B employee spotlight template */}
            <ImagePlaceholder label="Mc.B — employee spotlight template" aspectRatio="3/2" />
            {/* IMAGE PLACEHOLDER — BTN infographic #1 */}
            <ImagePlaceholder label="BTN infographic — #1" aspectRatio="3/2" />
            {/* IMAGE PLACEHOLDER — BTN infographic #2 */}
            <ImagePlaceholder label="BTN infographic — #2" aspectRatio="3/2" />
          </div>
        </FadeIn>

        {/* Belmont alumni brand */}
        <FadeIn delay={140}>
          <h3 className="text-xs text-muted uppercase tracking-widest mb-4">
            Belmont Alumni
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {/* IMAGE PLACEHOLDER — Belmont Alumni brand template 1 */}
            <ImagePlaceholder label="Belmont Alumni — brand template" aspectRatio="1/1" />
            {/* IMAGE PLACEHOLDER — Belmont Alumni brand template 2 */}
            <ImagePlaceholder label="Belmont Alumni — brand template" aspectRatio="1/1" />
            {/* IMAGE PLACEHOLDER — Belmont Alumni graphic asset */}
            <ImagePlaceholder label="Belmont Alumni — graphic asset" aspectRatio="1/1" />
          </div>
        </FadeIn>
      </section>

      <div className="divider" />

      {/* ── 03 Infographics & Data Visuals ─────────────────── */}
      <section className="max-w-6xl mx-auto px-6 section">
        <FadeIn>
          <SectionHeader index="03" title="Infographics &amp; Data Visuals" />
        </FadeIn>

        <FadeIn delay={80}>
          <p className="text-sm text-muted mb-8 max-w-xl">
            The BTN (By the Numbers) series translates raw data into designed,
            shareable graphics — bridging analytics and brand communication.
          </p>
        </FadeIn>

        <FadeIn delay={120}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* IMAGE PLACEHOLDER — BTN infographic series — full spread */}
            <ImagePlaceholder label="BTN series — infographic spread" aspectRatio="3/4" />
            {/* IMAGE PLACEHOLDER — Designed chart / visual report */}
            <ImagePlaceholder label="Designed chart / data visual" aspectRatio="3/4" />
            {/* IMAGE PLACEHOLDER — Additional data visual */}
            <ImagePlaceholder label="Data visual — additional" aspectRatio="3/4" />
          </div>
        </FadeIn>
      </section>
    </>
  );
}
