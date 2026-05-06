import { MapPin, Phone, Clock, MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site";

const mapSrc =
  "https://www.google.com/maps?q=Cra.+26b+%2374C-20,+Suroccidente,+Barranquilla,+Atlantico&output=embed";

export function Contact() {
  return (
    <section id="contacto" className="py-20 lg:py-28 bg-card/50 relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-primary/5 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <div className="text-center max-w-2xl mx-auto reveal">
          <span className="text-primary font-bold uppercase tracking-[0.2em] text-sm">
            {siteConfig.contact.tagline}
          </span>
          <h2 className="mt-3 text-4xl md:text-5xl font-extrabold">{siteConfig.contact.title}</h2>
          <p className="mt-4 text-lg text-muted-foreground" style={{ fontFamily: 'var(--font-sans)', textTransform: 'none', letterSpacing: 'normal' }}>
            {siteConfig.contact.description}
          </p>
        </div>

        <div className="mt-14 grid lg:grid-cols-2 gap-8">
          <div className="reveal space-y-5">
            <InfoCard icon={<MapPin />} title="Dirección" lines={[siteConfig.contact.address]} />
            <InfoCard
              icon={<Phone />}
              title="Teléfono / WhatsApp"
              lines={[siteConfig.contact.phoneDisplay]}
              href={`tel:${siteConfig.contact.phoneUrl}`}
            />
            <InfoCard
              icon={<Clock />}
              title={siteConfig.contact.hoursTitle}
              lines={siteConfig.contact.hoursLines}
            />
            <a
              href={siteConfig.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 w-full rounded-xl bg-gradient-primary text-primary-foreground px-6 py-5 font-bold text-lg shadow-soft hover:scale-[1.01] transition-all duration-300"
            >
              <MessageCircle /> {siteConfig.contact.ctaPrimary}
            </a>
          </div>

          <div className="reveal rounded-2xl overflow-hidden shadow-card border border-border bg-card min-h-[400px]">
            <iframe
              title={`Ubicación ${siteConfig.name}`}
              src={mapSrc}
              className="w-full h-full min-h-[400px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function InfoCard({
  icon,
  title,
  lines,
  href,
}: {
  icon: React.ReactNode;
  title: string;
  lines: string[];
  href?: string;
}) {
  const content = (
    <div className="flex items-start gap-4 bg-card rounded-xl p-5 shadow-card border border-border hover:border-primary/30 transition-all duration-300">
      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">
        {icon}
      </div>
      <div>
        <div className="font-bold text-foreground">{title}</div>
        {lines.map((l) => (
          <div key={l} className="text-muted-foreground" style={{ fontFamily: 'var(--font-sans)', textTransform: 'none', letterSpacing: 'normal' }}>
            {l}
          </div>
        ))}
      </div>
    </div>
  );
  return href ? (
    <a href={href} className="block">
      {content}
    </a>
  ) : (
    content
  );
}
