import { motion } from "motion/react";
import {
  Copy,
  Briefcase,
  Webkam,
  Database,
  Smartphone,
  ShieldCheck,
} from "lucide-react";

export default function BentoFeatures({
  onNotify,
  setActiveView,
}: {
  onNotify: (msg: string) => void;
  setActiveView: (view: string) => void;
}) {
  const products = [
    {
      title: "Спотовая торговля",
      desc: "Торгуйте сотнями криптовалют на спотовом рынке с минимальными комиссиями от 0.01% и высокой ликвидностью.",
      icon: Briefcase,
      onClick: () => setActiveView("trade"),
    },
    {
      title: "Деривативы и маржа",
      desc: "Увеличьте потенциал прибыли с кредитным плечом до 100x. Доступны бессрочные фьючерсы и опционы.",
      icon: Database,
      onClick: () => setActiveView("trade"),
    },
    {
      title: "Копитрейдинг",
      desc: "Автоматически копируйте сделки лучших трейдеров платформы и зарабатывайте вместе с профессионалами.",
      icon: Copy,
      onClick: () => setActiveView("trade"),
    },
    {
      title: "Безопасность SAFU",
      desc: "Большая часть средств хранится на холодных кошельках. Регулярные проверки Proof of Reserves (PoR).",
      icon: ShieldCheck,
      onClick: () => onNotify("Открытие раздела безопасности..."),
    },
  ];

  return (
    <section
      id="services"
      className="py-24 px-4 md:px-12 bg-bg-dark flex justify-center"
    >
      <div className="max-w-[1200px] w-full">
        <div className="text-center mb-16">
          <h2 className="font-sans text-3xl md:text-5xl font-bold text-text-heading mb-4">
            Создано для каждой потребности
          </h2>
          <p className="text-text-body text-lg max-w-2xl mx-auto">
            Один аккаунт для всех необходимых криптоинструментов. Наша
            экосистема покрывает всё от простой покупки до сложного
            алготрейдинга.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {products.map((product, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              onClick={product.onClick}
              className="bg-card-bg border border-border-subtle p-8 rounded-xl hover:border-border-subtle/80 hover:bg-border-subtle/20 transition-all cursor-pointer group"
            >
              <div className="w-14 h-14 bg-bg-dark rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <product.icon className="w-7 h-7 text-text-heading group-hover:text-brand-accent transition-colors" />
              </div>
              <h3 className="font-sans text-xl font-bold text-text-heading mb-3">
                {product.title}
              </h3>
              <p className="text-text-body leading-relaxed">{product.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
