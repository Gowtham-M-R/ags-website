import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const items = [
  {
    title: "Retail Stores & Wholesalers",
    image: "https://blog.4sgm.com/wp-content/uploads/2025/07/dollar-store-retail-trends-1200x675.png",
    desc: "Helping retail businesses and wholesalers establish a strong digital presence with inventory systems, analytics dashboards, and customer engagement solutions.",
  },
  {
    title: "Textile & Saree Businesses",
    image: "https://img.freepik.com/premium-photo/textile-spinning-mill-generative-ai_547471-1088.jpg",
    desc: "Modern websites, catalog management, online stores, and digital marketing solutions for textile and saree businesses.",
  },
  {
    title: "Manufacturers",
    image: "https://kaizen.com/wp-content/uploads/2024/05/capa-22-scaled.webp",
    desc: "Industrial automation, IoT monitoring systems, production analytics, and business intelligence solutions for manufacturers.",
  },
  {
    title: "Restaurants",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4",
    desc: "Restaurant websites, online ordering systems, customer analytics, and marketing solutions to grow your brand.",
  },
];

export function Industries() {
  return (
    <section id="industries" className="relative bg-muted/30 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xl font-semibold uppercase tracking-widest text-primary">
            Industries We Serve
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-5xl">
            Solutions for Every Industry
          </h2>
        </div>

        <div className="mt-16 space-y-16">
          {items.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`grid items-center gap-10 lg:grid-cols-2 ${
                i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
              }`}
            >
              {/* Image */}
              <div>
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-[350px] w-full rounded-3xl object-cover shadow-card"
                />
              </div>

              {/* Content */}
              <div>

                <h3 className="mt-4 text-3xl font-bold text-foreground">
                  {item.title}
                </h3>

                <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                  {item.desc}
                </p>

                <button
                  onClick={() => {
                    document.getElementById("contact")?.scrollIntoView({
                      behavior: "smooth",
                    });
                  }}
                  className="mt-6 rounded-xl bg-primary px-6 py-3 font-medium text-primary-foreground hover:bg-primary/90"
                >
                  Learn More
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
