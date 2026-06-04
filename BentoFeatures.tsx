import { motion } from "motion/react";

const stats = [
  { value: "99.99%", label: "Uptime SLA", sub: "[Доступность]" },
  { value: "$2.4B", label: "Secured TVL", sub: "[Объем активов]" },
  { value: "< 2мс", label: "Latency", sub: "[Отклик узлов]" },
  { value: "AES-256", label: "Standard", sub: "[Шифрование]" },
];

export default function Stats() {
  return (
    <section
      id="metrics"
      className="w-full bg-transparent pt-12 pb-24 relative z-10"
    >
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-4 border-t border-border-subtle">
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: i * 0.1 }}
            className="pt-12 pb-16 px-6 md:px-10 border-b md:border-b-0 md:border-r border-border-subtle last:border-r-0 flex flex-col justify-between group first:md:pl-0 last:md:pr-0"
          >
            <div className="text-[70px] md:text-[90px] font-serif text-transparent text-stroke tracking-tighter group-hover:text-brand-accent group-hover:text-stroke-0 transition-all duration-700 font-light leading-[0.9]">
              {stat.value}
            </div>
            <div className="mt-16 space-y-3 relative z-10">
              <div className="font-sans text-sm md:text-base text-text-heading font-light">
                {stat.label}
              </div>
              <div className="font-mono text-[8px] tracking-[0.2em] text-text-body uppercase">
                {stat.sub}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
