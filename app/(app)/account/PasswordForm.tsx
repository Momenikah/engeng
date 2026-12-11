"use client";
import { useActionState, useEffect, useRef, useState } from "react";
import { changePassword, type PasswordField, type PasswordState } from "./actions";

const MIN = 12;
const MAX = 128;

const FIELDS: { name: PasswordField; label: string; autoComplete: string }[] = [
  { name: "current", label: "Password lama", autoComplete: "current-password" },
  { name: "password", label: "Password baru", autoComplete: "new-password" },
  { name: "confirmation", label: "Konfirmasi password baru", autoComplete: "new-password" },
];

/** Perkiraan kekuatan sederhana: panjang + variasi jenis karakter. */
function strength(pw: string): { score: 0 | 1 | 2 | 3; label: string; color: string } {
  if (!pw) return { score: 0, label: "", color: "var(--line)" };
  const variety = [/[a-z]/, /[A-Z]/, /\d/, /[^A-Za-z0-9]/].filter((r) => r.test(pw)).length;
  if (pw.length < MIN) return { score: 1, label: "Terlalu pendek", color: "var(--danger)" };
  if (pw.length >= 16 && variety >= 3) return { score: 3, label: "Kuat", color: "var(--ok)" };
  if (pw.length >= 14 || variety >= 3) return { score: 2, label: "Cukup", color: "var(--warn)" };
  return { score: 1, label: "Lemah", color: "var(--danger)" };
}

export default function PasswordForm() {
  const [state, action, pending] = useActionState<PasswordState, FormData>(changePassword, {});
  // Input dikontrol agar isian tidak hilang saat server menolak & validasi bisa langsung.
  const [values, setValues] = useState<Record<PasswordField, string>>({ current: "", password: "", confirmation: "" });
  const [visible, setVisible] = useState<Record<PasswordField, boolean>>({ current: false, password: false, confirmation: false });
  const [touched, setTouched] = useState<Record<PasswordField, boolean>>({ current: false, password: false, confirmation: false });
  // Error dari server disembunyikan begitu field terkait diubah.
  const [staleField, setStaleField] = useState<PasswordField | null>(null);
  const refs = useRef<Partial<Record<PasswordField, HTMLInputElement | null>>>({});

  useEffect(() => {
    setStaleField(null);
    if (state.field) refs.current[state.field]?.focus();
  }, [state]);

  const { current, password, confirmation } = values;
  const rules = [
    { ok: password.length >= MIN && password.length <= MAX, text: `${MIN}–${MAX} karakter` },
    { ok: !!password && password !== current, text: "Berbeda dari password lama" },
    { ok: !!confirmation && password === confirmation, text: "Konfirmasi cocok" },
  ];
  const valid = !!current && rules.every((r) => r.ok);
  const meter = strength(password);

  const clientError: Partial<Record<PasswordField, string>> = {
    password: touched.password && password && password.length < MIN ? `Minimal ${MIN} karakter.` : undefined,
    confirmation: touched.confirmation && confirmation && password !== confirmation ? "Belum cocok dengan password baru." : undefined,
  };
  const errorFor = (f: PasswordField) => clientError[f] ?? (state.field === f && staleField !== f ? state.error : undefined);

  return (
    <form action={action} className="mt-5 space-y-4" aria-busy={pending} noValidate>
      {FIELDS.map(({ name, label, autoComplete }) => {
        const err = errorFor(name);
        return (
          <div key={name}>
            <label className="label" htmlFor={name}>{label}</label>
            <div className="relative">
              <input
                ref={(el) => { refs.current[name] = el; }}
                id={name}
                name={name}
                type={visible[name] ? "text" : "password"}
                value={values[name]}
                onChange={(e) => {
                  setValues((v) => ({ ...v, [name]: e.target.value }));
                  if (name === state.field) setStaleField(name);
                }}
                onBlur={() => setTouched((t) => ({ ...t, [name]: true }))}
                disabled={pending}
                autoComplete={autoComplete}
                className="input pr-20"
                required
                maxLength={MAX}
                aria-invalid={err ? true : undefined}
                aria-describedby={[err && `${name}-error`, name === "password" && "password-rules"].filter(Boolean).join(" ") || undefined}
                style={err ? { borderColor: "var(--danger)" } : undefined}
              />
              <button
                type="button"
                onClick={() => setVisible((v) => ({ ...v, [name]: !v[name] }))}
                disabled={pending}
                className="absolute inset-y-0 right-1 my-1 rounded-lg px-2.5 text-xs font-semibold"
                style={{ color: "var(--brand-text)" }}
                aria-label={`${visible[name] ? "Sembunyikan" : "Tampilkan"} ${label.toLowerCase()}`}
                aria-pressed={visible[name]}
              >
                {visible[name] ? "Sembunyikan" : "Tampilkan"}
              </button>
            </div>
            {err && <p id={`${name}-error`} className="mt-1.5 text-xs font-medium" style={{ color: "var(--danger)" }}>{err}</p>}

            {name === "password" && password && (
              <div className="mt-2" aria-live="polite">
                <div className="flex gap-1" aria-hidden>
                  {[1, 2, 3].map((i) => (
                    <span key={i} className="h-1.5 flex-1 rounded-full transition-colors" style={{ background: meter.score >= i ? meter.color : "var(--line)" }} />
                  ))}
                </div>
                <p className="mt-1 text-xs" style={{ color: meter.color }}>Kekuatan: {meter.label}</p>
              </div>
            )}
          </div>
        );
      })}

      <ul id="password-rules" className="grid gap-1.5 rounded-xl p-3 text-sm sm:grid-cols-3" style={{ background: "var(--bg-soft)" }}>
        {rules.map((r) => (
          <li key={r.text} className="flex items-center gap-1.5" style={{ color: r.ok ? "var(--ok)" : "var(--muted)" }}>
            <span aria-hidden className="grid h-4 w-4 shrink-0 place-items-center rounded-full text-[10px] font-bold" style={{ background: r.ok ? "var(--ok-soft)" : "var(--line)" }}>{r.ok ? "✓" : ""}</span>
            {r.text}
            <span className="sr-only">{r.ok ? "(terpenuhi)" : "(belum terpenuhi)"}</span>
          </li>
        ))}
      </ul>

      {state.error && !state.field && <p className="alert alert-error" role="alert">{state.error}</p>}
      {state.error && state.field && <p className="sr-only" role="alert">{state.error}</p>}

      <div className="flex flex-col gap-3 border-t pt-4 sm:flex-row sm:items-center sm:justify-between" style={{ borderColor: "var(--line)" }}>
        <p className="flex items-start gap-2 text-xs" style={{ color: "var(--warn)" }}>
          <span aria-hidden>⚠️</span>
          <span>Setelah berhasil, kamu akan keluar dari semua perangkat dan perlu masuk lagi.</span>
        </p>
        <button className="btn btn-primary shrink-0" disabled={pending || !valid}>
          {pending && <span className="spinner" aria-hidden />}
          {pending ? "Menyimpan…" : "Ganti password"}
        </button>
      </div>
    </form>
  );
}
