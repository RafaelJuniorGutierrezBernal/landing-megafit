import logo from "@/assets/logo.png";
import { siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="mx-auto max-w-7xl px-5 lg:px-8 py-14 grid md:grid-cols-3 gap-10">
        <div>
          <div className="flex items-center gap-2">
            <img src={logo} alt="" width={40} height={40} className="h-10 w-10 brightness-0 invert opacity-90" />
            <span className="font-display font-extrabold text-2xl text-foreground tracking-wider">{siteConfig.shortName}</span>
          </div>
          <p className="mt-3 text-muted-foreground" style={{ fontFamily: 'var(--font-sans)', textTransform: 'none', letterSpacing: 'normal' }}>{siteConfig.slogan}</p>
        </div>
        <div>
          <h4 className="text-foreground font-bold mb-3 text-lg">Enlaces</h4>
          <ul className="space-y-2">
            {siteConfig.navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-muted-foreground hover:text-primary transition-colors" style={{ fontFamily: 'var(--font-sans)', textTransform: 'none', letterSpacing: 'normal' }}>{l.label}</a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="text-foreground font-bold mb-3 text-lg">Contacto</h4>
          <p className="text-muted-foreground" style={{ fontFamily: 'var(--font-sans)', textTransform: 'none', letterSpacing: 'normal' }}>{siteConfig.contact.address}</p>
          <p className="mt-2 text-muted-foreground" style={{ fontFamily: 'var(--font-sans)', textTransform: 'none', letterSpacing: 'normal' }}>Tel: {siteConfig.contact.phoneDisplay}</p>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto max-w-7xl px-5 lg:px-8 py-5 text-sm text-muted-foreground text-center" style={{ fontFamily: 'var(--font-sans)', textTransform: 'none', letterSpacing: 'normal' }}>
          {siteConfig.footer.copyright}
        </div>
      </div>
    </footer>
  );
}
