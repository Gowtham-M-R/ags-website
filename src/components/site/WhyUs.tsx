import { motion } from "framer-motion";
import { Users, DollarSign, Zap, Settings, Headphones, Cpu } from "lucide-react";

const items = [
  { icon: Users, title: "Skilled Professionals", desc: "Senior-led team with real product & engineering experience." },
  { icon: DollarSign, title: "Affordable Pricing", desc: "Transparent, flexible packages — no surprises, no bloated retainers." },
  { icon: Zap, title: "Fast Delivery", desc: "Ship in weeks, not quarters. We optimize for momentum from day one." },
  { icon: Settings, title: "Custom Solutions", desc: "No cookie-cutter templates. Every solution is tailored to your goals." },
  { icon: Headphones, title: "Dedicated Support", desc: "One point of contact. Direct Slack access. Quick, thoughtful responses." },
  { icon: Cpu, title: "Modern Tech Stack", desc: "React, TypeScript, Python, and battle-tested best practices." },
];

export function WhyUs() {
  return (
    <section id="why" className="relative bg-muted/30 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-primary">
            Why Choose Us
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-5xl">
            Built to be the partner you'd <span className="gradient-text">recommend</span>
          </h2>
        </div>

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="group relative rounded-2xl border border-border bg-card p-6 shadow-card transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-elegant"
            >
              <div className="mb-4 grid h-11 w-11 place-items-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:gradient-primary group-hover:text-primary-foreground">
                <item.icon className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-semibold text-foreground">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
