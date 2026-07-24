"use client";

import { useActionState, useState } from "react";
import { useSearchParams } from "next/navigation";
import { signIn, type AuthState } from "./actions";

const initial: AuthState = {};

export default function LoginForm() {
  const params = useSearchParams();
  const next = params.get("next") ?? "/";
  const [show, setShow] = useState(false);
  const [state, action, pending] = useActionState(signIn, initial);

  return (
    <div className="card animate-fade-up p-6">
      <h2 className="text-lg font-bold">Selamat datang kembali</h2>
      <p className="muted mt-1 mb-6 text-sm">
        Masuk untuk mengakses materi dan latihan soal.
      </p>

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
              {show ? "🙈" : "👁️"}
            </button>
          </div>
        </div>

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
        Belum punya akun? Akun dibuatkan oleh admin — silakan hubungi adminmu.
      </p>
    </div>
  );
}
