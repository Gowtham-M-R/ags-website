import { motion } from "framer-motion";
import { Code2, BarChart3, Megaphone, Check, ArrowUpRight, ShieldCheck, Globe, Zap, Bot } from "lucide-react";

const services = [
  {
    icon: Code2,
    title: "Digital Presence",
    image: "https://i.pinimg.com/736x/b1/14/3e/b1143e8edafc17d73450aa4f86f1175e.jpg",
    desc: "Fast, accessible, and beautifully engineered websites and web apps.",
    features: [
      "Business websites",
      "Portfolio websites",
      "E-commerce websites",
      "Responsive web applications",
      "Maintenance and support",
    ],
  },
  {
    icon: BarChart3,
    title: "Customer Growth",
    image: "https://www.finereport.com/en/wp-content/themes/blogs/images/2019083001L.png",
    desc: "Turn raw data into decisions with dashboards, reporting, and forecasting.",
    features: [ 
      "Business analytics dashboards",
      "Data visualization",
      "Sales and performance reports",
      "Predictive analytics",
      "Custom reporting solutions",
    ],
  },
  {
    icon: Megaphone,
    title: "Business Intelligence",
    image: "https://img.freepik.com/premium-photo/boost-your-brand-with-stunning-digital-marketing-images_1199394-14312.jpg?w=996",
    desc: "Compound growth through search, social, content, and performance channels.",
    features: [
      "SEO optimization",
      "Social media marketing",
      "Content marketing",
      "Performance marketing",
      "Brand awareness campaigns",
    ],
  },
  {
    icon: ShieldCheck,
    title: "Security Implementation",
    image: "https://static.vecteezy.com/system/resources/previews/025/466/198/original/cyber-security-technology-concept-in-the-shape-of-sphere-with-hexagon-pattern-in-wireframe-hand-information-protect-and-safe-cyber-data-security-or-network-security-idea-illustration-vector.jpg",
    desc: "Protect your business with secure applications and modern cybersecurity practices.",
    features: [
      "Secure web applications",
      "Authentication systems",
      "Authorization management",
      "Vulnerability assessment",
      "Secure coding practices",
    ],
  },
  {
    icon: Globe,
    title: "IoT Solutions",
    image: "https://www.e-micrologix.com/wp-content/uploads/2026/01/Untitled-design-27.png",
    desc: "Build smart connected systems for automation, monitoring, and industrial intelligence.",
    features: [
      "Smart monitoring systems",
      "Automation solutions",
      "Sensor integration",
      "IoT dashboards",
      "Industrial and Agriculture IoT",
    ],
  },
  {
    icon: Bot,
    title: "AI & Automation Solutions",
    image: "https://cxmlab.com/wp-content/uploads/2024/09/ai-chatbot.jpg",
    desc: "Leverage AI to automate workflows and improve business efficiency.",
    features: [
      "AI chatbots",
      "Business automation",
      "AI-powered insights",
      "Workflow automation",
      "Document processing",
      "Predictive analytics",
    ],
  },
];

export function Services() {
  return (
    <section id="services" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-primary">
            Our Services
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-5xl">
            End-to-end services for <span className="gradient-text">ambitious teams</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            Three focused disciplines. One senior team. Delivered as one experience.
          </p>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {services.map((s, i) => (
            <motion.article
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative flex flex-col overflow-hidden rounded-3xl border border-border bg-card p-8 shadow-card transition-all hover:-translate-y-2 hover:shadow-elegant"
            >
              <div className="absolute inset-x-0 top-0 h-1 gradient-primary opacity-0 transition-opacity group-hover:opacity-100" />

              <div className="grid h-14 w-14 place-items-center rounded-2xl gradient-primary shadow-glow">
                <s.icon className="h-7 w-7 text-primary-foreground" />
              </div>

              <h3 className="mt-6 text-2xl font-bold text-foreground">{s.title}</h3>
              <img src={s.image} alt={s.title} className="mt-4 h-58 w-full rounded-2xl object-cover"/>

              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>

              <ul className="mt-6 flex-1 space-y-3">
                {s.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm text-foreground">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-primary/10 text-primary">
                      <Check className="h-3 w-3" strokeWidth={3} />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className="mt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-primary/80"
              >
                Learn More
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
