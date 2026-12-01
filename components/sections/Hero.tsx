import HeroAvatar from "@/components/sections/HeroAvatar";
import ScrollReveal from "@/components/shared/ScrollReveal";
import { PORTFOLIO } from "@/lib/content";

export default function Hero() {
  const P = PORTFOLIO;
  return (
    /* mobile: less padding; lg+: full padding */
    <section className="max-w-7xl mx-auto px-4 pt-14 pb-14 md:pt-20 lg:pt-24 lg:pb-24" id="top">

      {/* annotation row */}
      <ScrollReveal>
        <div className="flex justify-between mb-5 md:mb-7.5">
          <span className="mono"><span className="acc">001</span> — index</span>
          <span className="mono hidden sm:block">{P.location}</span>
        </div>
      </ScrollReveal>

      {/* text and avatar: stacked on mobile, side by side on lg+ */}
      <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div>
          {/* headline — fluid size, capped lower on lg+ to leave room for the avatar */}
          <ScrollReveal delay={0.08}>
            <h1
              className="text-[length:clamp(20px,7.4vw,104px)] lg:text-[length:clamp(44px,5.6vw,76px)]"
              style={{
                fontWeight: 300,
                lineHeight: 1.04,
                letterSpacing: "-.02em",
                margin: 0,
                maxWidth: 1080,
              }}
            >
              {P.name}. Full-stack &amp; mobile developer building real-world{" "}
              <em style={{ fontStyle: "italic", color: "var(--accent-ink)", fontWeight: 400 }}>
            digital products.
              </em>
            </h1>
          </ScrollReveal>

          {/* sub tagline — smaller on mobile, larger on md+ */}
          <ScrollReveal delay={0.16}>
            <p
              className="mt-7 md:mt-9 text-[19px] md:text-[22px]"
              style={{ color: "var(--muted-ink)", maxWidth: 640, margin: undefined, lineHeight: 1.62 }}
            >
              {P.positioning}
            </p>
          </ScrollReveal>

          {/* availability badge */}
          <ScrollReveal delay={0.24}>
            <div className="flex flex-wrap gap-[14px] mt-9 md:mt-11 items-center">
              <span className="avail-badge">
                <i className="avail-dot blink-slow" aria-hidden="true" />
                {P.availability}
              </span>
            </div>
          </ScrollReveal>
        </div>

        <HeroAvatar name={P.name} />
      </div>
    </section>
  );
}
