import { motion } from "framer-motion";
import { Target, Eye, Rocket } from "lucide-react";

export function About() {
  return (
    <section id="about" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="text-sm font-semibold uppercase tracking-widest text-primary">
            About Us
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground md:text-5xl">
            A technology-driven agency built for <span className="gradient-text">growth</span>
          </h2>
          <p className="mt-6 text-base leading-relaxed text-muted-foreground md:text-lg">
            We are a technology-driven freelance agency specializing in Website Development,
            Data Analysis, and Digital Marketing. Our mission is to help startups, small
            businesses, and enterprises establish a strong digital presence through innovative
            solutions and data-driven decision-making.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {[
            {
              icon: Target,
              title: "Our Mission",
              desc: "Empower businesses of every size with modern digital tools that turn ambition into measurable outcomes.",
            },
            {
              icon: Eye,
              title: "Our Vision",
              desc: "To be the trusted partner behind the next generation of digitally-native brands and data-informed teams.",
            },
            {
              icon: Rocket,
              title: "Our Approach",
              desc: "Strategy, design, engineering, and analytics — delivered as one cohesive, senior-led experience.",
            },
          ].map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative overflow-hidden rounded-3xl border border-border bg-card p-8 shadow-card transition-all hover:-translate-y-1 hover:shadow-elegant"
            >
              <div className="absolute -top-8 -right-8 h-32 w-32 rounded-full gradient-primary opacity-0 blur-3xl transition-opacity group-hover:opacity-20" />
              <div className="grid h-12 w-12 place-items-center rounded-2xl gradient-primary shadow-glow">
                <item.icon className="h-6 w-6 text-primary-foreground" />
              </div>
              <h3 className="mt-6 text-xl font-semibold text-foreground">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
