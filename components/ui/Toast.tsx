"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

type Toast = { id: number; kind: "ok" | "error"; text: string };

const ToastCtx = createContext<{
  ok: (text: string) => void;
  err: (text: string) => void;
}>({ ok: () => {}, err: () => {} });

export const useToast = () => useContext(ToastCtx);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const push = useCallback((kind: Toast["kind"], text: string) => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t, { id, kind, text }]);
  }, []);

  const ok = useCallback((text: string) => push("ok", text), [push]);
  const err = useCallback((text: string) => push("error", text), [push]);

  return (
    <ToastCtx.Provider value={{ ok, err }}>
      {children}
      <div
        className="pointer-events-none fixed inset-x-0 bottom-0 z-100 flex flex-col items-center gap-2 p-4"
        role="status"
        aria-live="polite"
      >
        {toasts.map((t) => (
          <ToastItem
            key={t.id}
            toast={t}
            onDone={() =>
              setToasts((all) => all.filter((x) => x.id !== t.id))
            }
          />
        ))}
      </div>
    </ToastCtx.Provider>
  );
}

function ToastItem({ toast, onDone }: { toast: Toast; onDone: () => void }) {
  useEffect(() => {
    const timer = setTimeout(onDone, toast.kind === "error" ? 6000 : 3500);
    return () => clearTimeout(timer);
  }, [onDone, toast.kind]);

  const isErr = toast.kind === "error";

  return (
    <div
      className="animate-toast-in pointer-events-auto flex max-w-md items-start gap-2.5 rounded-xl px-4 py-3 text-sm font-medium"
      style={{
        background: "var(--card)",
        border: `1px solid ${isErr ? "var(--danger)" : "var(--ok)"}`,
        color: isErr ? "var(--danger)" : "var(--ok)",
        boxShadow: "var(--shadow-lg)",
      }}
    >
      <span aria-hidden>{isErr ? "⚠️" : "✅"}</span>
      <span className="flex-1">{toast.text}</span>
      <button
        onClick={onDone}
        aria-label="Tutup notifikasi"
        className="muted -mr-1 px-1 leading-none"
      >
        ✕
      </button>
    </div>
  );
}
