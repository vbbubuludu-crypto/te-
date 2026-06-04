import { motion } from "motion/react";
import {
  Wallet,
  PieChart,
  ArrowUpRight,
  ArrowDownRight,
  History,
  Bell,
  LogOut,
  CheckCircle2,
} from "lucide-react";

export default function Dashboard({
  onNotify,
  onLogout,
  setActiveView,
}: {
  onNotify: (msg: string) => void;
  onLogout: () => void;
  setActiveView: (view: string) => void;
}) {
  return (
    <section className="pt-24 pb-24 px-4 md:px-12 bg-bg-dark min-h-screen flex justify-center">
      <div className="max-w-[1200px] w-full flex flex-col md:flex-row gap-8">
        {/* Sidebar */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="w-full md:w-64 flex flex-col gap-4 shrink-0"
        >
          <div className="bg-card-bg border border-border-subtle rounded-2xl p-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 bg-blue-500/20 text-blue-400 rounded-full flex items-center justify-center text-xl font-bold border border-blue-500/30">
                U
              </div>
              <div>
                <div className="font-bold text-text-heading flex items-center gap-1">
                  User7892
                  <CheckCircle2 size={14} className="text-brand-accent" />
                </div>
                <div className="text-xs text-text-body">UID: 94827104</div>
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <button className="flex items-center gap-3 text-brand-accent bg-brand-accent/10 p-3 rounded-xl font-medium transition-colors text-sm">
                <Wallet size={18} /> Обзор активов
              </button>
              <button className="flex items-center gap-3 text-text-body hover:text-text-heading hover:bg-border-subtle p-3 rounded-xl font-medium transition-colors text-sm">
                <History size={18} /> История транзакций
              </button>
              <button className="flex items-center gap-3 text-text-body hover:text-text-heading hover:bg-border-subtle p-3 rounded-xl font-medium transition-colors text-sm">
                <PieChart size={18} /> PnL Аналитика
              </button>
              <button className="flex items-center gap-3 text-text-body hover:text-text-heading hover:bg-border-subtle p-3 rounded-xl font-medium transition-colors text-sm">
                <Bell size={18} /> Уведомления
              </button>
            </div>
          </div>

          <button
            onClick={onLogout}
            className="flex items-center justify-center gap-2 text-text-body hover:text-red-400 p-4 border border-border-subtle rounded-2xl bg-card-bg transition-colors mt-auto"
          >
            <LogOut size={18} /> Выйти
          </button>
        </motion.div>

        {/* Main Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex-1 flex flex-col gap-8"
        >
          {/* Main Balance Card */}
          <div className="bg-card-bg border border-border-subtle rounded-2xl p-6 md:p-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-accent/5 blur-[80px] rounded-full pointer-events-none" />
            <div className="relative z-10">
              <h2 className="text-text-body text-sm font-medium mb-2">
                Ориентировочный баланс
              </h2>
              <div className="flex items-baseline gap-4 mb-2">
                <span className="font-mono text-4xl md:text-5xl font-bold text-text-heading tracking-tight">
                  412,890.50
                </span>
                <span className="text-text-body font-mono text-xl">USDT</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <span className="text-text-body">≈ 6.42 BTC</span>
                <span className="flex items-center text-brand-green bg-brand-green/10 px-2 py-0.5 rounded font-mono">
                  <ArrowUpRight size={14} /> +2.4% Доход (Сегодня)
                </span>
              </div>

              <div className="flex gap-4 mt-8">
                <button
                  onClick={() => setActiveView("buy")}
                  className="bg-brand-accent text-black font-bold px-6 md:px-8 py-3 rounded-xl hover:scale-105 transition-transform"
                >
                  Депозит
                </button>
                <button
                  onClick={() => onNotify("Открытие окна вывода...")}
                  className="bg-bg-dark border border-border-subtle text-text-heading font-medium px-6 md:px-8 py-3 rounded-xl hover:border-text-heading transition-colors"
                >
                  Вывод
                </button>
                <button
                  onClick={() => onNotify("Открытие окна перевода...")}
                  className="bg-bg-dark border border-border-subtle text-text-heading font-medium px-6 md:px-8 py-3 rounded-xl hover:border-text-heading transition-colors hidden sm:block"
                >
                  Перевод
                </button>
              </div>
            </div>
          </div>

          <h3 className="font-sans text-xl font-bold text-text-heading mt-4">
            Мои активы
          </h3>

          <div className="bg-card-bg border border-border-subtle rounded-2xl p-4">
            <div className="space-y-2">
              {[
                {
                  symbol: "USDT",
                  name: "Tether",
                  amount: "124,500.00",
                  value: "$124,500.00",
                },
                {
                  symbol: "BTC",
                  name: "Bitcoin",
                  amount: "2.45",
                  value: "$157,363.50",
                },
                {
                  symbol: "ETH",
                  name: "Ethereum",
                  amount: "32.4",
                  value: "$111,786.48",
                },
                {
                  symbol: "SOL",
                  name: "Solana",
                  amount: "135.0",
                  value: "$19,239.00",
                },
              ].map((coin, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between p-4 hover:bg-border-subtle/30 rounded-xl cursor-pointer transition-colors"
                  onClick={() => setActiveView("trade")}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-bg-dark rounded-full flex items-center justify-center font-bold text-text-heading border border-border-subtle">
                      {coin.symbol[0]}
                    </div>
                    <div>
                      <div className="font-bold text-text-heading">
                        {coin.symbol}
                      </div>
                      <div className="text-sm text-text-body hidden sm:block">
                        {coin.name}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-mono text-text-heading font-medium">
                      {coin.amount}
                    </div>
                    <div className="text-sm text-text-body font-mono">
                      {coin.value}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
