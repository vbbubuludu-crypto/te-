import { motion } from "motion/react";
import { ArrowRight, ChevronRight, BarChart2 } from "lucide-react";

export default function Hero({
  onNotify,
  setActiveView,
  onOpenAuth,
}: {
  onNotify: (msg: string) => void;
  setActiveView: (view: string) => void;
  onOpenAuth: () => void;
}) {
  return (
    <section className="relative min-h-[90vh] flex flex-col justify-center px-6 md:px-12 pt-24 pb-12 overflow-hidden bg-bg-dark">
      {/* Background gradients */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-accent/5 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative z-10 w-full max-w-[1200px] mx-auto flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
        {/* Left Column: Text & CTA */}
        <div className="w-full lg:w-1/2 flex flex-col items-start pt-12 md:pt-0">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="flex items-center gap-2 mb-6 px-3 py-1.5 bg-card-bg border border-border-subtle rounded-full cursor-pointer hover:border-brand-accent/50 transition-colors"
            onClick={() => setActiveView("trade")}
          >
            <span className="bg-brand-accent text-black text-xs font-bold px-2 py-0.5 rounded-sm uppercase tracking-wide">
              Новое
            </span>
            <span className="font-sans text-sm text-text-heading">
              Запуск стейкинга Ethereum 2.0
            </span>
            <ChevronRight size={16} className="text-text-body" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
            className="font-sans text-5xl md:text-6xl lg:text-7xl font-bold text-text-heading leading-[1.1] tracking-tight mb-6"
          >
            150 000 000 <br />
            пользователей <br />
            <span className="text-brand-accent">выбирают нас</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
            className="text-lg text-text-body font-sans leading-relaxed mb-10 max-w-md"
          >
            Покупайте, торгуйте и храните более 350 криптовалют на платформе с
            самой надежной защитой активов и низкими комиссиями.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
            className="w-full flex items-center gap-4"
          >
            <div className="flex-1 bg-card-bg border border-border-subtle rounded flex items-center px-4 py-4 focus-within:border-brand-accent transition-colors">
              <input
                type="text"
                placeholder="Email или телефон"
                className="bg-transparent border-none outline-none text-text-heading w-full font-sans"
              />
            </div>
            <button
              onClick={() => onOpenAuth()}
              className="bg-brand-accent text-black font-semibold px-8 py-4 rounded hover:bg-[#ffe35e] transition-colors whitespace-nowrap"
            >
              Начать
            </button>
          </motion.div>
        </div>

        {/* Right Column: Visualization / Market Preview */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
          className="w-full lg:w-1/2 flex justify-center lg:justify-end"
        >
          <div className="relative w-full max-w-[500px]">
            {/* Mock abstract graph/app UI container */}
            <div className="bg-card-bg border border-border-subtle rounded-2xl p-6 shadow-2xl">
              <div className="flex items-center justify-between mb-8 pb-4 border-b border-border-subtle">
                <div>
                  <div className="text-text-body text-sm font-medium mb-1">
                    Баланс портфеля
                  </div>
                  <div className="text-3xl font-bold text-text-heading font-mono tracking-tight">
                    $412,890.50
                  </div>
                </div>
                <div className="w-12 h-12 bg-blue-500/10 rounded-full flex items-center justify-center text-blue-400">
                  <BarChart2 size={24} />
                </div>
              </div>

              <div className="space-y-4">
                {[
                  {
                    symbol: "BTC",
                    name: "Bitcoin",
                    price: "$64,230.00",
                    change: "+2.4%",
                    up: true,
                  },
                  {
                    symbol: "ETH",
                    name: "Ethereum",
                    price: "$3,450.20",
                    change: "+1.8%",
                    up: true,
                  },
                  {
                    symbol: "SOL",
                    name: "Solana",
                    price: "$145.40",
                    change: "-0.5%",
                    up: false,
                  },
                  {
                    symbol: "BNB",
                    name: "BNB",
                    price: "$602.10",
                    change: "+0.2%",
                    up: true,
                  },
                ].map((coin, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between p-3 hover:bg-border-subtle/50 rounded-lg cursor-pointer transition-colors"
                    onClick={() => setActiveView("trade")}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-bg-dark rounded-full flex items-center justify-center font-bold text-text-heading border border-border-subtle">
                        {coin.symbol[0]}
                      </div>
                      <div>
                        <div className="font-bold text-text-heading">
                          {coin.symbol}
                        </div>
                        <div className="text-xs text-text-body">
                          {coin.name}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-mono text-text-heading font-medium">
                        {coin.price}
                      </div>
                      <div
                        className={`text-xs font-mono font-medium ${coin.up ? "text-brand-green" : "text-brand-red"}`}
                      >
                        {coin.change}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
