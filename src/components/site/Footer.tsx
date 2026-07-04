import { Sparkles, Twitter, Linkedin, Github, Instagram, Mail, Phone } from "lucide-react";

export function Footer() {
  const cols = [
    {
      title: "Quick Links",
      links: [
        { label: "Home", href: "#home" },
        { label: "About", href: "#about" },
        { label: "Why Us", href: "#why" },
        { label: "Testimonials", href: "#testimonials" },
      ],
    },
    {
      title: "Services",
      links: [
        { label: "Website Development", href: "#services" },
        { label: "Data Analysis", href: "#services" },
        { label: "Digital Marketing", href: "#services" },
      ],
    },
  ];

  return (
    <footer className="relative border-t border-border bg-muted/40">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <a href="#home" className="flex items-center gap-2 font-display text-xl font-bold">
              <div className="grid h-9 w-9 place-items-center rounded-xl gradient-primary shadow-glow">
                <Sparkles className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="gradient-text">AGS</span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              A freelance agency helping ambitious teams grow through modern websites, data,
              and digital marketing.
            </p>
            <div className="mt-6 flex gap-2">
              {[Twitter, Linkedin, Github, Instagram].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Social"
                  className="grid h-9 w-9 place-items-center rounded-full border border-border bg-card text-muted-foreground transition-colors hover:gradient-primary hover:text-primary-foreground"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {cols.map((c) => (
            <div key={c.title}>
              <h4 className="text-sm font-semibold uppercase tracking-wider text-foreground">
                {c.title}
              </h4>
              <ul className="mt-4 space-y-3">
                {c.links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-primary"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-foreground">Contact</h4>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-primary" /> agstechproducts@gmail.com
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-primary" /> +91 7010937672
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-primary" /> +91 6385037067
              </li>
              <li>Remote · Serving globally</li>
              <li>Mon–Fri · 9:00 – 18:00</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-6 text-center text-xs text-muted-foreground">
          © 2026 All Rights Reserved. Empowering Businesses Through Technology, Data, and Digital Marketing.
        </div>
      </div>
    </footer>
  );
}
