import { motion, AnimatePresence } from "motion/react";
import { X } from "lucide-react";

interface NotificationProps {
  message: string;
  isVisible: boolean;
  onClose: () => void;
}

export default function Notification({
  message,
  isVisible,
  onClose,
}: NotificationProps) {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 50, x: "-50%" }}
          animate={{ opacity: 1, y: 0, x: "-50%" }}
          exit={{ opacity: 0, y: 20, x: "-50%" }}
          className="fixed bottom-8 left-1/2 z-[100] flex items-center gap-4 bg-bg-dark border border-brand-accent/50 px-8 py-5 shadow-[0_10px_40px_rgba(0,255,65,0.15)] backdrop-blur-md"
        >
          <div className="w-1.5 h-1.5 bg-brand-accent animate-pulse" />
          <span className="font-mono text-[10px] uppercase text-text-heading tracking-[0.1em]">
            {message}
          </span>
          <button
            onClick={onClose}
            className="ml-8 text-text-body hover:text-brand-accent transition-colors"
          >
            <X size={14} strokeWidth={1} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
