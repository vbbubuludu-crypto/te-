import { useState, useCallback } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import BentoFeatures from "./components/BentoFeatures";
import Showcase from "./components/Showcase";
import CTA from "./components/CTA";
import Cursor from "./components/Cursor";
import Notification from "./components/Notification";
import AuthModal from "./components/AuthModal";
import Dashboard from "./components/Dashboard";
import BuyCrypto from "./components/BuyCrypto";
import Trade from "./components/Trade";
import MobileMenu from "./components/MobileMenu";

export default function App() {
  const [notification, setNotification] = useState<{
    message: string;
    isVisible: boolean;
  }>({
    message: "",
    isVisible: false,
  });

  const [activeView, setActiveView] = useState("landing");
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const notify = useCallback((message: string) => {
    setNotification({ message, isVisible: true });
    setTimeout(() => {
      setNotification((prev) => ({ ...prev, isVisible: false }));
    }, 4000);
  }, []);

  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
    notify("Успешный вход в систему");
    setActiveView("cabinet");
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    notify("Вы вышли из системы");
    setActiveView("landing");
  };

  return (
    <div className="relative min-h-screen bg-bg-dark selection:bg-brand-accent selection:text-black overflow-x-hidden">
      <div
        className="fixed inset-0 pointer-events-none z-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      ></div>
      <Cursor />

      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onSuccess={handleLoginSuccess}
      />

      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        onNavigate={setActiveView}
        onLoginClick={() => setIsAuthOpen(true)}
        isLoggedIn={isLoggedIn}
      />

      <div className="relative z-10 w-full flex flex-col">
        <Navbar
          onNotify={notify}
          activeView={activeView}
          setActiveView={setActiveView}
          isLoggedIn={isLoggedIn}
          onOpenAuth={() => setIsAuthOpen(true)}
          onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
        />
        <main>
          {activeView === "landing" && (
            <>
              <Hero
                onNotify={notify}
                setActiveView={setActiveView}
                onOpenAuth={() => setIsAuthOpen(true)}
              />
              <Stats onNotify={notify} />
              <BentoFeatures onNotify={notify} setActiveView={setActiveView} />
              <Showcase
                onNotify={notify}
                onOpenAuth={() => setIsAuthOpen(true)}
              />
              <CTA onNotify={notify} />
            </>
          )}

          {activeView === "buy" && (
            <BuyCrypto onNotify={notify} setActiveView={setActiveView} />
          )}
          {activeView === "trade" && (
            <Trade onNotify={notify} setActiveView={setActiveView} />
          )}
          {activeView === "cabinet" && (
            <Dashboard
              onNotify={notify}
              onLogout={handleLogout}
              setActiveView={setActiveView}
            />
          )}
        </main>

        <footer className="w-full bg-bg-dark border-t border-border-subtle py-8 text-center z-20 relative mt-auto">
          <p className="font-sans text-sm text-text-body tracking-wide">
            Это демонстрационный образец сайта
          </p>
        </footer>

        <Notification
          message={notification.message}
          isVisible={notification.isVisible}
          onClose={() =>
            setNotification((prev) => ({ ...prev, isVisible: false }))
          }
        />
      </div>
    </div>
  );
}
