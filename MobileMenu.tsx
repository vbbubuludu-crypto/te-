import { motion, AnimatePresence } from "motion/react";
import { X, Mail, Lock, ShieldCheck } from "lucide-react";
import { useState } from "react";

export default function AuthModal({
  isOpen,
  onClose,
  onSuccess,
}: {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}) {
  const [isLogin, setIsLogin] = useState(true);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="bg-card-bg border border-border-subtle rounded-2xl w-full max-w-md overflow-hidden relative shadow-[0_0_50px_rgba(0,255,65,0.1)] z-10"
          >
            <div className="flex items-center justify-between p-6 border-b border-border-subtle">
              <h2 className="font-sans text-2xl font-bold text-text-heading">
                {isLogin ? "С возвращением" : "Создать аккаунт"}
              </h2>
              <button
                onClick={onClose}
                className="text-text-body hover:text-white transition-colors p-1"
              >
                <X size={24} />
              </button>
            </div>

            <div className="p-6">
              <div className="flex gap-2 mb-8 bg-bg-dark p-1 rounded-lg border border-border-subtle">
                <button
                  onClick={() => setIsLogin(true)}
                  className={`flex-1 py-2 text-sm font-medium rounded-md transition-colors ${
                    isLogin
                      ? "bg-card-bg text-text-heading shadow"
                      : "text-text-body hover:text-text-heading"
                  }`}
                >
                  Вход
                </button>
                <button
                  onClick={() => setIsLogin(false)}
                  className={`flex-1 py-2 text-sm font-medium rounded-md transition-colors ${
                    !isLogin
                      ? "bg-card-bg text-text-heading shadow"
                      : "text-text-body hover:text-text-heading"
                  }`}
                >
                  Регистрация
                </button>
              </div>

              <div className="space-y-4 mb-6">
                <div>
                  <div className="relative">
                    <Mail
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-text-body"
                      size={20}
                    />
                    <input
                      type="email"
                      placeholder="Email адрес"
                      className="w-full bg-bg-dark border border-border-subtle rounded-lg py-3 pl-12 pr-4 text-text-heading placeholder-text-body focus:outline-none focus:border-brand-accent transition-colors"
                    />
                  </div>
                </div>
                <div>
                  <div className="relative">
                    <Lock
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-text-body"
                      size={20}
                    />
                    <input
                      type="password"
                      placeholder="Пароль"
                      className="w-full bg-bg-dark border border-border-subtle rounded-lg py-3 pl-12 pr-4 text-text-heading placeholder-text-body focus:outline-none focus:border-brand-accent transition-colors"
                    />
                  </div>
                </div>
              </div>

              <button
                onClick={() => {
                  onSuccess();
                  onClose();
                }}
                className="w-full bg-brand-accent text-black font-bold py-3 rounded-lg hover:bg-[#ffe35e] transition-colors mb-4 flex items-center justify-center gap-2"
              >
                {isLogin ? "Войти" : "Зарегистрироваться"}
              </button>

              <div className="flex items-center justify-center gap-2 text-xs text-text-body">
                <ShieldCheck size={16} className="text-brand-accent" />
                <span>Защищено шифрованием AES-256</span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
