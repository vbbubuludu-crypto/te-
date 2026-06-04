import { motion } from "motion/react";
import { UserPlus, CreditCard, TrendingUp } from "lucide-react";

const steps = [
  {
    icon: UserPlus,
    title: "Пройдите регистрацию",
    desc: "Создайте аккаунт и пройдите верификацию личности менее чем за 5 минут для полной безопасности.",
  },
  {
    icon: CreditCard,
    title: "Пополните счет",
    desc: "Депозиты в фиате, P2P-переводы или переводы криптовалюты с других кошельков с нулевой комиссией.",
  },
  {
    icon: TrendingUp,
    title: "Начните торговлю",
    desc: "Покупайте и продавайте криптоактивы, создавая свой портфель с помощью профессиональных инструментов.",
  },
];

export default function Showcase({
  onNotify,
  onOpenAuth,
}: {
  onNotify: (msg: string) => void;
  onOpenAuth: () => void;
}) {
  return (
    <section id="onboarding" className="py-24 px-4 md:px-12 bg-card-bg">
      <div className="max-w-[1200px] mx-auto">
        <div className="text-center mb-20">
          <h2 className="font-sans text-3xl md:text-5xl font-bold text-text-heading mb-6">
            Сделайте первый шаг
          </h2>
          <p className="text-text-body text-lg">
            Начать инвестировать проще, чем вы думаете.
          </p>
        </div>

        <div className="flex flex-col md:flex-row justify-between gap-12 md:gap-6 relative">
          {/* Connector line for large screens */}
          <div className="hidden md:block absolute top-[40px] left-[10%] right-[10%] h-[2px] bg-border-subtle" />

          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              className="flex-1 flex flex-col items-center text-center relative z-10"
            >
              <div className="w-20 h-20 bg-bg-dark border-4 border-card-bg rounded-full flex items-center justify-center mb-6 shadow-xl relative">
                <step.icon size={32} className="text-brand-accent" />
                <div className="absolute -top-1 -right-1 w-6 h-6 bg-brand-accent rounded-full text-black font-bold text-xs flex items-center justify-center">
                  {i + 1}
                </div>
              </div>
              <h3 className="font-sans text-xl font-bold text-text-heading mb-3">
                {step.title}
              </h3>
              <p className="text-text-body">{step.desc}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 flex justify-center">
          <button
            onClick={() => onOpenAuth()}
            className="bg-brand-accent text-black font-bold px-10 py-4 rounded hover:scale-105 transition-transform"
          >
            Создать аккаунт
          </button>
        </div>
      </div>
    </section>
  );
}
