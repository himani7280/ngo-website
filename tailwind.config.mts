import type { Config } from "tailwindcss";
import plugin from "tailwindcss/plugin";

const HEADING_FONT = 'var(--font-heading-stack, "Fraunces", Georgia, serif)';
const BODY_FONT = 'var(--font-body-stack, "Nunito Sans", system-ui, sans-serif)';

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}", "./data/**/*.ts"],
  theme: {
    extend: {
      colors: {
        ink: "#0a1d40",
        navy: { DEFAULT: "#0f3d8c", soft: "#2459b3" },
        brand: { DEFAULT: "#2f8a2b", dark: "#236f20" },
        peach: "#e5f1dd",
        cream: "#f7f9f2",
        gold: "#f5a31a",
        leaf: "#3d9b2e",
        mist: "#edf2e6"
      },
      fontFamily: {
        heading: [HEADING_FONT],
        body: [BODY_FONT]
      },
      boxShadow: {
        card: "0 1px 2px rgb(16 34 63 / 0.06), 0 8px 24px -12px rgb(16 34 63 / 0.18)"
      },
      keyframes: {
        float: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-14px)" } },
        marquee: { to: { transform: "translateX(-50%)" } },
        kenburns: { from: { transform: "scale(1.02)" }, to: { transform: "scale(1.14)" } },
        rise: { from: { opacity: "0", transform: "translateY(36px)" }, to: { opacity: "1", transform: "none" } },
        "pulse-ring": { "0%": { boxShadow: "0 0 0 0 rgb(47 138 43 / .5)" }, "100%": { boxShadow: "0 0 0 18px rgb(47 138 43 / 0)" } }
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        marquee: "marquee 38s linear infinite",
        kenburns: "kenburns 14s ease-out forwards",
        rise: "rise 0.9s cubic-bezier(0.22, 1, 0.36, 1) both",
        "pulse-ring": "pulse-ring 2.4s ease-out infinite"
      }
    }
  },
  plugins: [
    plugin(({ addBase, addComponents }) => {
      addBase({
        h1: { fontFamily: HEADING_FONT, fontSize: "clamp(2.1rem, 1.4rem + 3.2vw, 4rem)", lineHeight: "1.08", letterSpacing: "-0.015em", textWrap: "balance" },
        h2: { fontFamily: HEADING_FONT, fontSize: "clamp(1.8rem, 1.3rem + 1.9vw, 2.75rem)", lineHeight: "1.15", letterSpacing: "-0.015em", textWrap: "balance" },
        h3: { fontFamily: HEADING_FONT, fontSize: "clamp(1.2rem, 1.05rem + 0.6vw, 1.5rem)", lineHeight: "1.25", letterSpacing: "-0.015em", textWrap: "balance" },
        h4: { fontFamily: HEADING_FONT, fontSize: "1.05rem", lineHeight: "1.15", letterSpacing: "-0.015em", textWrap: "balance" },
        p: { textWrap: "pretty" },
        ":focus-visible": { outline: "3px solid #f5a31a", outlineOffset: "3px", borderRadius: "6px" },
        "html.anim [data-reveal], html.anim [data-stagger] > *": { opacity: "0", willChange: "transform, opacity" },
        "html.anim [data-split]": { visibility: "hidden" },
        "html.anim [data-bar]": { width: "0" },
        "@media (prefers-reduced-motion: reduce)": {
          "*, *::before, *::after": { animationDuration: ".001ms !important", animationIterationCount: "1 !important", transitionDuration: ".001ms !important", scrollBehavior: "auto !important" }
        }
      });

      // Shared building blocks, defined once and reused across pages
      addComponents({
        ".container-x": { width: "100%", maxWidth: "1280px", marginInline: "auto", paddingInline: "1.25rem", "@media (min-width: 768px)": { paddingInline: "2rem" } },
        ".section-pad": { paddingBlock: "2.25rem", "@media (min-width: 768px)": { paddingBlock: "2.75rem" }, "@media (min-width: 1280px)": { paddingBlock: "3.25rem" } },
        ".grid-cards-3": { display: "grid", gap: "1.5rem", "@media (min-width: 640px)": { gridTemplateColumns: "repeat(2, minmax(0,1fr))" }, "@media (min-width: 1024px)": { gridTemplateColumns: "repeat(3, minmax(0,1fr))" } },
        ".grid-cards-4": { display: "grid", gap: "1.5rem", "@media (min-width: 640px)": { gridTemplateColumns: "repeat(2, minmax(0,1fr))" }, "@media (min-width: 1024px)": { gridTemplateColumns: "repeat(4, minmax(0,1fr))" } },
        ".panel": { borderRadius: "0.75rem", padding: "1.75rem", "@media (min-width: 640px)": { padding: "2.25rem" } },
        ".panel-lg": { "@media (min-width: 640px)": { padding: "3.5rem" } },
        ".panel-navy": { background: "#0f3d8c", color: "#fff" },
        ".panel-white": { background: "#fff", boxShadow: "0 20px 40px -20px rgb(16 34 63 / 0.3)" },
        ".panel-mist": { background: "#edf2e6" },
        ".eyebrow": { display: "flex", alignItems: "center", gap: "0.75rem", fontSize: "0.78rem", fontWeight: "800", letterSpacing: "0.16em", textTransform: "uppercase", "&::before": { content: '""', width: "2rem", height: "2px", background: "currentColor" } },
        ".dot-pattern": { backgroundImage: "radial-gradient(rgb(15 61 140 / .12) 1.5px, transparent 1.5px)", backgroundSize: "22px 22px" },
        ".text-gradient": { background: "linear-gradient(100deg, #2f8a2b, #f5a31a)", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" },
        ".no-scrollbar::-webkit-scrollbar": { display: "none" },
        ".prose-ngo p": { marginBottom: "1.1rem", lineHeight: "1.85", color: "#3d4b66" }
      });
    })
  ]
};

export default config;
