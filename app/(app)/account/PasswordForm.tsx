"use client";
import { useActionState } from "react";
import { changePassword } from "./actions";
export default function PasswordForm() {
  const [state, action, pending] = useActionState(changePassword, {});
  return <form action={action} className="card mt-6 max-w-lg space-y-4 p-6">
    <p className="muted text-sm">Gunakan 12–128 karakter. Setelah berhasil, semua perangkat akan keluar. Masuk kembali dengan password baru.</p>
    {[
      ["current", "Password lama", "current-password"],
      ["password", "Password baru", "new-password"],
      ["confirmation", "Konfirmasi password baru", "new-password"],
    ].map(([name, label, autocomplete]) => <div key={name}>
      <label className="label" htmlFor={name}>{label}</label>
      <input id={name} name={name} type="password" autoComplete={autocomplete} className="input" required minLength={name === "current" ? undefined : 12} maxLength={128} />
    </div>)}
    {state.error && <p className="alert alert-error" role="alert">{state.error}</p>}
    <button className="btn btn-primary" disabled={pending}>{pending ? "Menyimpan…" : "Ganti password"}</button>
  </form>;
}
