import heroImg from "@/assets/hero-gym.jpg";
import { siteConfig } from "@/config/site";
import { Sparkles } from "lucide-react";

export function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden bg-gradient-hero">
      {/* Ambient glow effects */}
      <div className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full bg-primary/10 blur-[120px]" />
      <div className="absolute -bottom-40 -left-24 w-96 h-96 rounded-full bg-accent/8 blur-[100px]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[150px]" />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8 py-20 lg:py-32 grid lg:grid-cols-2 gap-12 items-center">
        <div className="animate-fade-up">
          <h1 className="font-display font-extrabold text-6xl md:text-7xl lg:text-8xl leading-[0.95] tracking-wider">
            {siteConfig.hero.titlePart1}
            <br />
            <span className="text-primary">{siteConfig.hero.titlePart2}</span>
          </h1>
          <p className="mt-6 text-lg md:text-xl text-foreground/60 max-w-xl leading-relaxed font-normal" style={{ fontFamily: 'var(--font-sans)', textTransform: 'none', letterSpacing: 'normal' }}>
            {siteConfig.hero.subtitle}
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href={siteConfig.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-primary text-primary-foreground px-8 py-4 text-base font-bold shadow-soft hover:scale-[1.03] hover:shadow-lg transition-all duration-300 animate-pulse-glow"
            >
              <Sparkles size={18} /> {siteConfig.hero.ctaPrimary}
            </a>
            <a
              href="#servicios"
              className="inline-flex items-center rounded-full border-2 border-white/10 bg-white/5 backdrop-blur px-7 py-4 text-base font-bold text-foreground hover:border-primary/50 hover:text-primary transition-all duration-300"
            >
              {siteConfig.hero.ctaSecondary}
            </a>
          </div>
        </div>

        <div className="relative animate-fade-up" style={{ animationDelay: "120ms" }}>
          <div className="relative rounded-3xl overflow-hidden shadow-card ring-1 ring-white/10">
            <img
              src={heroImg}
              alt={`${siteConfig.name} principal`}
              width={1536}
              height={1024}
              className="w-full h-auto object-cover"
            />
            {/* Dark overlay for cohesion */}
            <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
          </div>
          <div className="absolute -bottom-6 -left-6 bg-card/90 backdrop-blur-md rounded-2xl shadow-card p-4 flex items-center gap-3 animate-float border border-white/10">
            <div className="text-3xl">{siteConfig.hero.floatingBadge1.icon}</div>
            <div>
              <div className="font-bold text-foreground">{siteConfig.hero.floatingBadge1.title}</div>
              <div className="text-xs text-muted-foreground">{siteConfig.hero.floatingBadge1.subtitle}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
