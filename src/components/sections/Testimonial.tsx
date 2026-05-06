import { siteConfig } from "@/config/site";
import { Star, Quote } from "lucide-react";

export function Testimonial() {
  return (
    <section className="py-20 lg:py-28 bg-background relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-primary/5 blur-[150px]" />

      <div className="relative mx-auto max-w-3xl px-5 lg:px-8">
        <div className="reveal relative bg-card rounded-2xl p-10 md:p-14 shadow-card border border-border">
          <Quote className="absolute -top-5 left-8 w-14 h-14 text-primary/60 fill-primary/20" />
          <div className="flex gap-1 mb-5">
            {[1, 2, 3, 4, 5].map((i) => (
              <Star key={i} size={22} className="fill-accent text-accent" />
            ))}
          </div>
          <p className="text-xl md:text-2xl font-medium text-foreground leading-relaxed" style={{ fontFamily: 'var(--font-sans)', textTransform: 'none', letterSpacing: 'normal' }}>
            {siteConfig.testimonial.quote}
          </p>
          <div className="mt-8 flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-gradient-primary flex items-center justify-center text-white font-extrabold text-lg shadow-soft">
              {siteConfig.testimonial.authorInitials}
            </div>
            <div>
              <div className="font-bold text-foreground">{siteConfig.testimonial.authorName}</div>
              <div className="text-sm text-muted-foreground">{siteConfig.testimonial.authorRole}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
