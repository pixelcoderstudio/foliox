import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { Check, Info, X } from 'lucide-react';

type Notice = { text: string; warning: boolean };
const ToastContext = createContext<(message: string, warning?: boolean) => void>(() => {});
export const useToast = () => useContext(ToastContext);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [notice, setNotice] = useState<Notice>();
  const notify = useCallback((text: string, warning = false) => setNotice({ text, warning }), []);
  useEffect(() => {
    if (!notice) return;
    const timeout = window.setTimeout(() => setNotice(undefined), notice.warning ? 6000 : 3000);
    return () => window.clearTimeout(timeout);
  }, [notice]);

  return (
    <ToastContext.Provider value={notify}>
      {children}
      <div aria-live="polite" aria-atomic="true" className="toast-layer">
        {notice && <ToastNotification notice={notice} close={() => setNotice(undefined)} />}
      </div>
    </ToastContext.Provider>
  );
}

function ToastNotification({ notice, close }: { notice: Notice; close: () => void }) {
  return (
    <div className="toast">
      {notice.warning ? <Info size={18} /> : <Check size={18} />}
      <span>{notice.text}</span>
      <button onClick={close} aria-label="Dismiss notification">
        <X size={16} />
      </button>
    </div>
  );
}
