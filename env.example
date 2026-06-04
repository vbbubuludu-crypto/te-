import { motion } from "motion/react";
import { ArrowRightLeft, CreditCard, Wallet, ChevronDown } from "lucide-react";

export default function BuyCrypto({
  onNotify,
  setActiveView,
}: {
  onNotify: (msg: string) => void;
  setActiveView: (view: string) => void;
}) {
  return (
    <section className="pt-32 pb-24 px-4 md:px-12 bg-bg-dark min-h-screen flex justify-center">
      <div className="max-w-[1200px] w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12 text-center md:text-left"
        >
          <h1 className="font-sans text-4xl md:text-5xl font-bold text-text-heading mb-4">
            Купить криптовалюту
          </h1>
          <p className="text-text-body text-lg">
            Пополняйте баланс множеством удобных способов без скрытых комиссий.
          </p>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Main Exchange Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="flex-1 bg-card-bg border border-border-subtle rounded-2xl p-6 md:p-8"
          >
            <div className="flex items-center space-x-2 mb-8 bg-bg-dark p-1 rounded-lg w-full md:w-max border border-border-subtle">
              <button className="px-6 py-2 bg-card-bg rounded-md text-text-heading font-medium shadow">
                Покупка
              </button>
              <button className="px-6 py-2 text-text-body hover:text-text-heading font-medium transition-colors">
                Продажа
              </button>
            </div>

            <div className="space-y-6">
              <div className="bg-bg-dark border border-border-subtle rounded-xl p-4 md:p-6 relative group hover:border-brand-accent/50 transition-colors">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-text-body text-sm font-medium">
                    Списать
                  </span>
                  <span className="text-text-heading font-mono text-xl font-medium">
                    10,000
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2 bg-card-bg border border-border-subtle px-3 py-1.5 rounded cursor-pointer hover:bg-border-subtle/50 transition-colors">
                    <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center text-xs font-bold text-white">
                      RUB
                    </div>
                    <span className="font-bold text-text-heading">RUB</span>
                    <ChevronDown size={16} className="text-text-body" />
                  </div>
                  <span className="text-text-body text-xs">Баланс: ---</span>
                </div>
              </div>

              <div className="flex justify-center -my-3 relative z-10">
                <div className="bg-bg-dark border border-border-subtle p-2 rounded-full cursor-pointer hover:border-brand-accent transition-colors group">
                  <ArrowRightLeft
                    className="text-text-body group-hover:text-brand-accent rotate-90"
                    size={20}
                  />
                </div>
              </div>

              <div className="bg-bg-dark border border-border-subtle rounded-xl p-4 md:p-6 relative group hover:border-brand-accent/50 transition-colors">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-text-body text-sm font-medium">
                    Получить
                  </span>
                  <span className="text-brand-accent font-mono text-xl font-medium">
                    0.1554
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2 bg-card-bg border border-border-subtle px-3 py-1.5 rounded cursor-pointer hover:bg-border-subtle/50 transition-colors">
                    <div className="w-6 h-6 rounded-full bg-[#F7931A] flex items-center justify-center text-xs font-bold text-white">
                      BTC
                    </div>
                    <span className="font-bold text-text-heading">BTC</span>
                    <ChevronDown size={16} className="text-text-body" />
                  </div>
                  <span className="text-text-body text-xs">
                    1 BTC = 64,320.50 USD
                  </span>
                </div>
              </div>

              <button
                onClick={() => onNotify("Переход к оплате...")}
                className="w-full bg-brand-accent text-black font-bold py-4 rounded-xl mt-4 hover:scale-[1.02] transition-transform text-lg"
              >
                Купить BTC
              </button>
            </div>
          </motion.div>

          {/* Payment Methods */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="w-full lg:w-[400px] flex flex-col gap-6"
          >
            <div className="bg-card-bg border border-border-subtle rounded-2xl p-6 relative overflow-hidden group hover:border-border-subtle/80 cursor-pointer">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-[40px] group-hover:bg-blue-500/20 transition-colors" />
              <div className="flex items-center gap-4 mb-4 relative z-10">
                <div className="w-12 h-12 bg-bg-dark border border-border-subtle rounded-xl flex items-center justify-center text-text-heading group-hover:text-brand-accent transition-colors">
                  <CreditCard size={24} />
                </div>
                <div>
                  <h3 className="font-sans font-bold text-lg text-text-heading">
                    Банковская карта
                  </h3>
                  <p className="text-sm text-text-body">
                    Visa, Mastercard, MIR
                  </p>
                </div>
              </div>
              <p className="text-sm text-text-body/80 relative z-10">
                Мгновенное зачисление. Комиссия от 1.5%.
              </p>
            </div>

            <div className="bg-card-bg border border-border-subtle rounded-2xl p-6 relative overflow-hidden group hover:border-border-subtle/80 cursor-pointer">
              <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/10 rounded-full blur-[40px] group-hover:bg-green-500/20 transition-colors" />
              <div className="flex items-center gap-4 mb-4 relative z-10">
                <div className="w-12 h-12 bg-bg-dark border border-border-subtle rounded-xl flex items-center justify-center text-text-heading group-hover:text-brand-accent transition-colors">
                  <ArrowRightLeft size={24} />
                </div>
                <div>
                  <h3 className="font-sans font-bold text-lg text-text-heading">
                    P2P Торговля
                  </h3>
                  <p className="text-sm text-text-body">0% Комиссии</p>
                </div>
              </div>
              <p className="text-sm text-text-body/80 relative z-10">
                Покупка напрямую у других пользователей.
              </p>
            </div>

            <div className="bg-card-bg border border-border-subtle rounded-2xl p-6 relative overflow-hidden group hover:border-border-subtle/80 cursor-pointer">
              <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-[40px] group-hover:bg-purple-500/20 transition-colors" />
              <div className="flex items-center gap-4 mb-4 relative z-10">
                <div className="w-12 h-12 bg-bg-dark border border-border-subtle rounded-xl flex items-center justify-center text-text-heading group-hover:text-brand-accent transition-colors">
                  <Wallet size={24} />
                </div>
                <div>
                  <h3 className="font-sans font-bold text-lg text-text-heading">
                    Фиатный баланс
                  </h3>
                  <p className="text-sm text-text-body">SEPA, Swift, AdvCash</p>
                </div>
              </div>
              <p className="text-sm text-text-body/80 relative z-10">
                Идеально для крупных сумм. Комиссия от 0%.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
