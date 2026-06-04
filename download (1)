import { motion } from "motion/react";
import {
  LineChart,
  Search,
  ArrowUpRight,
  ArrowDownRight,
  Star,
} from "lucide-react";

export default function Trade({
  onNotify,
  setActiveView,
}: {
  onNotify: (msg: string) => void;
  setActiveView: (view: string) => void;
}) {
  const markets = [
    {
      pair: "BTC/USDT",
      price: "64,230.00",
      change: "+2.45%",
      vol: "1.2B",
      up: true,
    },
    {
      pair: "ETH/USDT",
      price: "3,450.20",
      change: "+1.80%",
      vol: "850M",
      up: true,
    },
    {
      pair: "SOL/USDT",
      price: "145.40",
      change: "-0.50%",
      vol: "420M",
      up: false,
    },
    {
      pair: "BNB/USDT",
      price: "602.10",
      change: "+0.20%",
      vol: "310M",
      up: true,
    },
    {
      pair: "XRP/USDT",
      price: "0.5840",
      change: "-1.20%",
      vol: "150M",
      up: false,
    },
    {
      pair: "ADA/USDT",
      price: "0.4520",
      change: "+3.10%",
      vol: "95M",
      up: true,
    },
    {
      pair: "AVAX/USDT",
      price: "35.20",
      change: "+5.40%",
      vol: "120M",
      up: true,
    },
    {
      pair: "LINK/USDT",
      price: "18.50",
      change: "-2.10%",
      vol: "80M",
      up: false,
    },
  ];

  return (
    <section className="pt-32 pb-24 px-4 md:px-12 bg-bg-dark min-h-screen flex justify-center">
      <div className="max-w-[1400px] w-full">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="font-sans text-4xl md:text-5xl font-bold text-text-heading mb-2">
              Обзор рынков
            </h1>
            <p className="text-text-body text-lg">
              Цены, объемы и изменения криптовалют в реальном времени.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="w-full md:w-auto relative"
          >
            <Search
              className="absolute left-4 top-1/2 -translate-y-1/2 text-text-body"
              size={20}
            />
            <input
              type="text"
              placeholder="Поиск монеты..."
              className="w-full md:w-80 bg-card-bg border border-border-subtle rounded-lg py-3 pl-12 pr-4 text-text-heading focus:outline-none focus:border-brand-accent transition-colors"
            />
          </motion.div>
        </div>

        <div className="flex flex-wrap gap-2 mb-8">
          {[
            "Избранное",
            "Все",
            "Спот",
            "Фьючерсы",
            "Новые",
            "DeFi",
            "AI",
            "Meme",
          ].map((tab, i) => (
            <button
              key={i}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${i === 1 ? "bg-bg-dark border border-brand-accent text-text-heading" : "bg-card-bg border border-border-subtle text-text-body hover:text-text-heading"}`}
            >
              {tab}
            </button>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-card-bg border border-border-subtle rounded-2xl overflow-hidden overflow-x-auto"
        >
          <table className="w-full text-left border-collapse min-w-[700px]">
            <thead>
              <tr className="border-b border-border-subtle bg-bg-dark/50">
                <th className="py-4 px-6 text-text-body font-medium text-sm w-12"></th>
                <th className="py-4 px-6 text-text-body font-medium text-sm">
                  Торговая пара
                </th>
                <th className="py-4 px-6 text-text-body font-medium text-sm text-right">
                  Цена
                </th>
                <th className="py-4 px-6 text-text-body font-medium text-sm text-right">
                  Изменение (24ч)
                </th>
                <th className="py-4 px-6 text-text-body font-medium text-sm text-right">
                  Объем (24ч)
                </th>
                <th className="py-4 px-6 text-text-body font-medium text-sm text-right">
                  Действие
                </th>
              </tr>
            </thead>
            <tbody>
              {markets.map((market, i) => (
                <tr
                  key={i}
                  className="border-b border-border-subtle/50 hover:bg-border-subtle/20 transition-colors group"
                >
                  <td className="py-4 px-6">
                    <Star
                      size={16}
                      className="text-text-body group-hover:text-yellow-500 cursor-pointer transition-colors"
                      fill={i === 0 ? "currentColor" : "none"}
                      color={i === 0 ? "#EAB308" : "currentColor"}
                    />
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-bg-dark border border-border-subtle flex items-center justify-center font-bold text-xs text-text-heading">
                        {market.pair.split("/")[0][0]}
                      </div>
                      <span className="font-bold text-text-heading font-sans">
                        {market.pair}
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-right font-mono font-medium text-text-heading group-hover:text-white transition-colors">
                    ${market.price}
                  </td>
                  <td className="py-4 px-6 text-right font-mono font-medium">
                    <div
                      className={`flex items-center justify-end gap-1 ${market.up ? "text-brand-green" : "text-brand-red"}`}
                    >
                      {market.up ? (
                        <ArrowUpRight size={16} />
                      ) : (
                        <ArrowDownRight size={16} />
                      )}
                      {market.change}
                    </div>
                  </td>
                  <td className="py-4 px-6 text-right font-mono text-text-body">
                    ${market.vol}
                  </td>
                  <td className="py-4 px-6 text-right">
                    <button
                      onClick={() =>
                        onNotify(`Переход к торговле ${market.pair}...`)
                      }
                      className="opacity-0 group-hover:opacity-100 bg-brand-accent text-black px-4 py-1.5 rounded text-sm font-semibold hover:scale-105 transition-all"
                    >
                      Торговать
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      </div>
    </section>
  );
}
