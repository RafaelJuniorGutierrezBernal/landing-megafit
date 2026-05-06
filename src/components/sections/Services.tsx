import { siteConfig } from "@/config/site";

export function Services() {
  return (
    <section id="servicios" className="py-20 lg:py-28 bg-background relative overflow-hidden">
      {/* Subtle ambient glow */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-primary/5 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <div className="text-center max-w-2xl mx-auto reveal">
          <span className="text-primary font-bold uppercase tracking-[0.2em] text-sm">
            {siteConfig.services.tagline}
          </span>
          <h2 className="mt-3 text-4xl md:text-5xl font-extrabold">
            {siteConfig.services.title}
          </h2>
          <p className="mt-4 text-lg text-muted-foreground" style={{ fontFamily: 'var(--font-sans)', textTransform: 'none', letterSpacing: 'normal' }}>
            {siteConfig.services.description}
          </p>
        </div>

        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {siteConfig.services.items.map((s, i) => (
            <div
              key={s.title}
              className="reveal group bg-card rounded-2xl p-7 border border-border hover:border-primary/40 hover:shadow-soft transition-all duration-300 hover:-translate-y-1"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center text-4xl group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">
                {s.icon}
              </div>
              <h3 className="mt-5 text-xl font-bold">{s.title}</h3>
              <p className="mt-2 text-muted-foreground leading-relaxed" style={{ fontFamily: 'var(--font-sans)', textTransform: 'none', letterSpacing: 'normal' }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
