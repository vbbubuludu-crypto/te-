import { motion } from "motion/react";
import { Menu, UserCircle } from "lucide-react";

export default function Navbar({
  onNotify,
  activeView,
  setActiveView,
  isLoggedIn,
  onOpenAuth,
  onOpenMobileMenu,
}: {
  onNotify: (msg: string) => void;
  activeView: string;
  setActiveView: (view: string) => void;
  isLoggedIn: boolean;
  onOpenAuth: () => void;
  onOpenMobileMenu: () => void;
}) {
  const getLinkClass = (viewName: string) => {
    return `hover:text-text-heading transition-colors cursor-pointer ${activeView === viewName ? "text-brand-accent" : ""}`;
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 py-4 md:px-8 bg-bg-dark border-b border-border-subtle">
      <div className="flex items-center gap-8">
        <div
          className="flex items-center gap-2 cursor-pointer group"
          onClick={() => setActiveView("landing")}
        >
          <div className="w-6 h-6 bg-brand-accent rounded-[4px] flex items-center justify-center font-bold text-bg-dark text-xs">
            N
          </div>
          <span className="font-sans font-bold text-xl tracking-tight text-text-heading">
            NEXUS
          </span>
        </div>

        <div className="hidden lg:flex items-center gap-6 font-sans text-sm font-medium text-text-body">
          <span
            onClick={() => setActiveView("buy")}
            className={getLinkClass("buy")}
          >
            Купить крипту
          </span>
          <span
            onClick={() => setActiveView("trade")}
            className={getLinkClass("trade")}
          >
            Рынки
          </span>
          <span
            onClick={() => onNotify("В разработке...")}
            className="hover:text-text-heading transition-colors cursor-pointer"
          >
            Фьючерсы
          </span>
          <span
            onClick={() => onNotify("В разработке...")}
            className="hover:text-text-heading transition-colors cursor-pointer"
          >
            Earn
          </span>
        </div>
      </div>

      <div className="flex items-center gap-4">
        {!isLoggedIn ? (
          <>
            <button
              onClick={onOpenAuth}
              className="hidden sm:block font-sans text-sm font-medium text-text-heading hover:text-brand-accent transition-colors"
            >
              Войти
            </button>
            <button
              onClick={onOpenAuth}
              className="hidden sm:block font-sans text-sm font-semibold bg-brand-accent text-black px-4 py-2 rounded transition-all hover:bg-[#ffe35e]"
            >
              Регистрация
            </button>
          </>
        ) : (
          <button
            onClick={() => setActiveView("cabinet")}
            className="hidden sm:flex items-center gap-2 font-sans text-sm font-medium text-text-heading bg-card-bg border border-border-subtle hover:border-brand-accent px-4 py-2 rounded transition-all"
          >
            <UserCircle size={20} className="text-brand-accent" />
            Личный кабинет
          </button>
        )}
        <button
          onClick={onOpenMobileMenu}
          className="lg:hidden text-text-heading hover:text-brand-accent transition-colors flex items-center"
        >
          <Menu size={24} strokeWidth={2} />
        </button>
      </div>
    </nav>
  );
}
