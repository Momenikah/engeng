"use client";

import { useActionState, useState } from "react";
import { useSearchParams } from "next/navigation";
import { signIn, type AuthState } from "./actions";

const initial: AuthState = {};

export default function LoginForm({ supportEmail }: { supportEmail?: string }) {
  const params = useSearchParams();
  const next = params.get("next") ?? "/";
  const [email, setEmail] = useState("");
  const [remember, setRemember] = useState(false);
  const [capsLock, setCapsLock] = useState(false);
  const [help, setHelp] = useState(false);
  const [show, setShow] = useState(false);
  const [state, action, pending] = useActionState(signIn, initial);

  return (
    <div className="card animate-fade-up p-6">
      <h2 className="text-lg font-bold">Selamat datang kembali</h2>
      <p className="muted mt-1 mb-6 text-sm">
        Masuk untuk mengakses materi dan latihan soal.
      </p>

      {params.get("passwordChanged") === "1" && <p role="status" className="alert alert-ok mb-4"><span aria-hidden>✓</span>Password berhasil diganti. Silakan masuk kembali dengan password baru.</p>}
      <form action={action} className="space-y-4">
        <input type="hidden" name="next" value={next} />

        <div>
          <label htmlFor="email" className="label">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            autoComplete="email"
            className="input"
            placeholder="kamu@email.com"
            required
            autoFocus
          />
        </div>

        <div>
          <label htmlFor="password" className="label">
            Password
          </label>
          <div className="relative">
            <input
              id="password"
              name="password"
              type={show ? "text" : "password"}
              autoComplete="current-password"
              aria-describedby="password-hint caps-lock"
              onKeyDown={(event) => setCapsLock(event.getModifierState("CapsLock"))}
              onKeyUp={(event) => setCapsLock(event.getModifierState("CapsLock"))}
              onBlur={() => setCapsLock(false)}
              className="input pr-11"
              placeholder="••••••••"
              required
            />
            <button
              type="button"
              onClick={() => setShow((s) => !s)}
              aria-label={show ? "Sembunyikan password" : "Tampilkan password"}
              className="muted absolute inset-y-0 right-0 px-3 text-sm"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
                <circle cx="12" cy="12" r="3" />
                {show && <path d="m3 3 18 18" />}
              </svg>
            </button>
          </div>
          <p id="password-hint" className="muted mt-2 text-xs">
            Gunakan password dari admin. Huruf besar dan kecil dibedakan.
            Gunakan ikon mata untuk melihat ketikan.
          </p>
        </div>

        <p id="caps-lock" role="status" className="text-sm">{capsLock ? "Caps Lock aktif." : ""}</p>
        <button type="button" className="text-sm underline" aria-expanded={help} aria-controls="login-help" onClick={() => setHelp(!help)}>Lupa password? Hubungi admin</button>
        {help && <div id="login-help" className="rounded-xl border p-3 text-sm" style={{ borderColor: "var(--line)" }}>
          <p>Hubungi admin yang membuat akunmu dan sebutkan email akun untuk meminta reset password.</p>
          {supportEmail && <a className="mt-2 inline-block underline" href={`mailto:${supportEmail}?subject=Bantuan%20akun%20Podcast%20Bahasa`}>Kirim email ke admin</a>}
        </div>}

        <label className="flex cursor-pointer items-start gap-3 rounded-xl border p-3" style={{ borderColor: "var(--line)" }}>
          <input
            type="checkbox"
            name="rememberMe"
            value="true"
            checked={remember}
            onChange={(event) => setRemember(event.target.checked)}
            className="mt-0.5 h-4 w-4 shrink-0 accent-[var(--brand)]"
          />
          <span>
            <span className="block text-sm font-medium">Ingat saya</span>
            <span className="muted block text-xs">Tetap masuk selama 30 hari di perangkat pribadi.</span>
          </span>
        </label>

        {state.error && (
          <p className="alert alert-error" role="alert">
            <span aria-hidden>⚠️</span>
            {state.error}
          </p>
        )}

        <button className="btn btn-primary w-full py-2.5" disabled={pending}>
          {pending && <span className="spinner" />}
          {pending ? "Memproses…" : "Masuk"}
        </button>
      </form>

      <p className="muted mt-6 border-t pt-4 text-center text-xs" style={{ borderColor: "var(--line)" }}>
        Belum punya akun? <button type="button" className="underline" onClick={() => setHelp(true)}>Lihat bantuan akun</button>.
      </p>
    </div>
  );
}
