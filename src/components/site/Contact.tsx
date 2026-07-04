import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Clock, Send } from "lucide-react";
import { useState, type FormEvent } from "react";

const services = ["Website Development", "Data Analysis", "Digital Marketing", "All the above"];
const budgets = ["< ₹5,000", "₹5,000 – ₹10,000", "₹10,000 – ₹15,000", "₹15,000+"];

export function Contact() {

  return (
    <section id="contact" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-primary">
            Contact
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-5xl">
            Let's build something <span className="gradient-text">remarkable</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            Tell us about your project — we usually reply within one business day.
          </p>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-[1fr_1.4fr]">
          <motion.aside
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            {[
              { icon: Mail, label: "Email", value: "agstechproducts@gmail.com" },
              { icon: Phone, label: "Phone", value: "+91 7010937672, +91 6385037067" },
              { icon: MapPin, label: "Location", value: "Remote · Serving globally" },
              { icon: Clock, label: "Working Hours", value: "Mon–Fri · 9:00 – 18:00" },
            ].map((c) => (
              <div
                key={c.label}
                className="flex items-start gap-4 rounded-2xl border border-border bg-card p-5 shadow-card"
              >
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl gradient-primary shadow-glow">
                  <c.icon className="h-5 w-5 text-primary-foreground" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    {c.label}
                  </div>
                  <div className="mt-1 truncate text-sm font-semibold text-foreground">{c.value}</div>
                </div>
              </div>
            ))}
          </motion.aside>

          <motion.form
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              action="https://formspree.io/f/xgojrprl"
              method="POST"
              className="rounded-3xl border border-border bg-card p-6 shadow-elegant md:p-10"
            >
            <div className="grid gap-5 md:grid-cols-2">
              <Field label="Full Name" name="name" placeholder="Gokul " required />
              <Field label="Company Name" name="company" placeholder="Acme Inc." />
              <Field label="Email Address" name="email" type="email" placeholder="you@company.com" required />
              <Field label="Phone Number" name="phone" type="tel" placeholder="+91 9876543210" />
              <SelectField label="Service Required" name="service" options={services} />
              <SelectField label="Project Budget" name="budget" options={budgets} />
            </div>

            <label className="mt-5 block">
              <span className="text-sm font-medium text-foreground">Message</span>
              <textarea
                name="message"
                required
                rows={5}
                placeholder="Tell us about your project, goals, and timeline…"
                className="mt-2 w-full resize-none rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground outline-none transition-all placeholder:text-muted-foreground focus:border-primary focus:ring-4 focus:ring-primary/15"
              />
            </label>

            <button
              type="submit"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full gradient-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-elegant transition-transform hover:scale-[1.02] hover:shadow-glow md:w-auto"
            >
              <Send className="h-4 w-4" />
              Send Message
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  required,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-foreground">{label}</span>
      <input
        type={type}
        name={name}
        required={required}
        placeholder={placeholder}
        className="mt-2 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground outline-none transition-all placeholder:text-muted-foreground focus:border-primary focus:ring-4 focus:ring-primary/15"
      />
    </label>
  );
}

function SelectField({ label, name, options }: { label: string; name: string; options: string[] }) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-foreground">{label}</span>
      <select
        name={name}
        defaultValue=""
        className="mt-2 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground outline-none transition-all focus:border-primary focus:ring-4 focus:ring-primary/15"
      >
        <option value="" disabled>
          Select…
        </option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </label>
  );
}
