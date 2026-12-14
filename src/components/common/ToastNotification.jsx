import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export default function ToastNotification() {
  const { toast } = useStore();

  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          key={toast.id}
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          className="fixed bottom-6 right-6 z-50 bg-onyx border border-champagne/40 text-alabaster px-5 py-3.5 rounded-2xl shadow-2xl flex items-center gap-3 max-w-sm"
        >
          <CheckCircle2 className="w-5 h-5 text-champagne shrink-0" />
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-champagne">
              {toast.message}
            </p>
            {toast.detail && <p className="text-xs text-alabaster/80 mt-0.5">{toast.detail}</p>}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
