import { motion, useInView, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useRef } from "react";

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const mv = useMotionValue(0);
  const spring = useSpring(mv, { duration: 1800, bounce: 0 });

  useEffect(() => {
    if (inView) mv.set(to);
  }, [inView, to, mv]);

  useEffect(() => {
    return spring.on("change", (v) => {
      if (ref.current) ref.current.textContent = Math.floor(v).toString() + suffix;
    });
  }, [spring, suffix]);

  return <span ref={ref}>0{suffix}</span>;
}

const stats = [
  { value: 5, suffix: "+", label: "Happy Clients" },
  { value: 10, suffix: "+", label: "Projects Completed" },
  { value: 1, suffix: "+", label: "Years of Experience" },
  { value: 95, suffix: "%", label: "Client Satisfaction" },
];

export function Stats() {
  return (
    <section className="relative -mt-8 py-16">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl gradient-primary p-1 shadow-elegant"
        >
          <div className="grid rounded-[calc(1.5rem-4px)] bg-card/95 backdrop-blur sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((s, i) => (
              <div
                key={s.label}
                className={`p-8 text-center md:p-10 ${
                  i > 0 ? "border-t border-border sm:border-t-0 sm:border-l" : ""
                } ${i === 2 ? "sm:border-t lg:border-t-0" : ""}`}
              >
                <div className="font-display text-4xl font-bold gradient-text md:text-5xl">
                  <Counter to={s.value} suffix={s.suffix} />
                </div>
                <div className="mt-2 text-sm font-medium uppercase tracking-wider text-muted-foreground">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
