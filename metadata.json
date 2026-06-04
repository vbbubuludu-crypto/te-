import { motion, AnimatePresence } from "motion/react";
import { X } from "lucide-react";

export default function MobileMenu({
  isOpen,
  onClose,
  onNavigate,
  onLoginClick,
  isLoggedIn,
}: {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (view: string) => void;
  onLoginClick: () => void;
  isLoggedIn: boolean;
}) {
  if (!isOpen) return null;

  const links = [
    { label: "Главная", view: "landing" },
    { label: "Рынки", view: "trade" },
    { label: "Купить крипту", view: "buy" },
  ];

  if (isLoggedIn) {
    links.push({ label: "Личный кабинет", view: "cabinet" });
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, x: "100%" }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: "100%" }}
          transition={{ type: "tween", duration: 0.3 }}
          className="fixed inset-0 z-[200] bg-bg-dark flex flex-col"
        >
          <div className="flex items-center justify-between p-4 border-b border-border-subtle">
            <span className="font-sans font-bold text-xl text-text-heading">
              МЕНЮ
            </span>
            <button onClick={onClose} className="p-2 text-text-heading">
              <X size={28} />
            </button>
          </div>

          <div className="flex flex-col p-6 gap-6">
            {links.map((link, i) => (
              <motion.button
                key={i}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                onClick={() => {
                  onNavigate(link.view);
                  onClose();
                }}
                className="text-left font-sans text-2xl font-medium text-text-heading hover:text-brand-accent transition-colors"
              >
                {link.label}
              </motion.button>
            ))}
          </div>

          <div className="mt-auto p-6 flex flex-col gap-4 border-t border-border-subtle">
            {!isLoggedIn ? (
              <>
                <button
                  onClick={() => {
                    onClose();
                    onLoginClick();
                  }}
                  className="w-full py-4 text-center font-bold text-text-heading bg-card-bg border border-border-subtle rounded-lg"
                >
                  Войти
                </button>
                <button
                  onClick={() => {
                    onClose();
                    onLoginClick();
                  }}
                  className="w-full py-4 text-center font-bold text-black bg-brand-accent rounded-lg"
                >
                  Регистрация
                </button>
              </>
            ) : (
              <button
                onClick={() => {
                  onClose();
                  onNavigate("cabinet");
                }}
                className="w-full py-4 text-center font-bold text-black bg-brand-accent rounded-lg"
              >
                В кабинет
              </button>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
