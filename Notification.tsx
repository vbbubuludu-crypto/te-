import { motion } from "motion/react";
import { Download } from "lucide-react";

export default function CTA({ onNotify }: { onNotify: (msg: string) => void }) {
  return (
    <section className="py-24 px-4 md:px-12 bg-bg-dark border-t border-border-subtle flex flex-col items-center justify-center text-center relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-accent/5 blur-[200px] rounded-full pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="z-10 max-w-4xl px-4 flex flex-col items-center"
      >
        <h2 className="font-sans text-4xl md:text-5xl lg:text-6xl font-bold text-text-heading mb-6 tracking-tight">
          Торгуйте где угодно
        </h2>

        <p className="font-sans text-text-body mb-12 max-w-xl mx-auto text-lg">
          Все возможности десктопной платформы теперь в вашем кармане. Скачайте
          приложение для iOS и Android.
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <button
            onClick={() => onNotify("Открытие App Store...")}
            className="flex items-center justify-center gap-3 bg-card-bg border border-border-subtle hover:border-brand-accent px-6 py-4 rounded w-full sm:w-auto transition-colors"
          >
            <Download size={20} className="text-text-heading" />
            <div className="text-left">
              <div className="text-[10px] text-text-body uppercase">
                Скачайте в
              </div>
              <div className="font-bold text-text-heading leading-tight">
                App Store
              </div>
            </div>
          </button>
          <button
            onClick={() => onNotify("Открытие Google Play...")}
            className="flex items-center justify-center gap-3 bg-card-bg border border-border-subtle hover:border-brand-accent px-6 py-4 rounded w-full sm:w-auto transition-colors"
          >
            <Download size={20} className="text-text-heading" />
            <div className="text-left">
              <div className="text-[10px] text-text-body uppercase">
                Скачайте в
              </div>
              <div className="font-bold text-text-heading leading-tight">
                Google Play
              </div>
            </div>
          </button>
        </div>
      </motion.div>
    </section>
  );
}
