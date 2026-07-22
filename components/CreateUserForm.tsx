"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useToast } from "@/components/ui/Toast";
import { createUser, type ActionState } from "@/app/(app)/admin/actions";

const initial: ActionState = {};

/** Password acak yang mudah dibacakan (tanpa karakter ambigu seperti O/0, l/1). */
function randomPassword() {
  const chars = "abcdefghjkmnpqrstuvwxyzABCDEFGHJKMNPQRSTUVWXYZ23456789";
  return Array.from(
    { length: 10 },
    () => chars[Math.floor(Math.random() * chars.length)]
  ).join("");
}

export default function CreateUserForm() {
  const [state, action, pending] = useActionState(createUser, initial);
  const [open, setOpen] = useState(false);
  const [password, setPassword] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const toast = useToast();
  const router = useRouter();

  useEffect(() => {
    if (state.message) {
      toast.ok(state.message);
      formRef.current?.reset();
      setPassword("");
      setOpen(false);
      router.refresh();
    }
  }, [state.message, toast, router]);

  return (
    <section className="card overflow-hidden">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex w-full items-center gap-3 p-5 text-left"
      >
        <span
          className="flex h-10 w-10 items-center justify-center rounded-xl text-lg"
          style={{ background: "var(--brand-soft)" }}
          aria-hidden
        >
          ➕
        </span>
        <span className="flex-1">
          <span className="block font-semibold">Tambah user</span>
          <span className="muted block text-xs">
            Akun langsung aktif tanpa verifikasi email.
          </span>
        </span>
        <span className="muted text-sm" aria-hidden>
          {open ? "▲" : "▼"}
        </span>
      </button>

      {open && (
        <form
          ref={formRef}
          action={action}
          className="animate-fade-up grid gap-4 border-t p-5 md:grid-cols-2"
          style={{ borderColor: "var(--line)", background: "var(--bg-soft)" }}
        >
          <div>
            <label htmlFor="full_name" className="label">
              Nama lengkap
            </label>
            <input
              id="full_name"
              name="full_name"
              className="input"
              placeholder="Budi Santoso"
            />
          </div>

          <div>
            <label htmlFor="email" className="label">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              className="input"
              placeholder="budi@sekolah.sch.id"
              required
            />
          </div>

          <div>
            <label htmlFor="password" className="label">
              Password sementara
            </label>
            <div className="flex gap-2">
              <input
                id="password"
                name="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input"
                placeholder="minimal 6 karakter"
                minLength={6}
                required
              />
              <button
                type="button"
                onClick={() => setPassword(randomPassword())}
                className="btn btn-ghost"
                title="Buat password acak"
              >
                🎲
              </button>
            </div>
          </div>

          <div>
            <label htmlFor="role" className="label">
              Peran
            </label>
            <select id="role" name="role" defaultValue="student" className="input">
              <option value="student">🎓 Siswa</option>
              <option value="admin">👑 Admin</option>
            </select>
          </div>

          {state.error && (
            <p className="alert alert-error md:col-span-2" role="alert">
              <span aria-hidden>⚠️</span>
              {state.error}
            </p>
          )}

          <div className="flex gap-2 md:col-span-2">
            <button className="btn btn-primary" disabled={pending}>
              {pending && <span className="spinner" />}
              {pending ? "Membuat…" : "Buat user"}
            </button>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="btn btn-ghost"
              disabled={pending}
            >
              Batal
            </button>
          </div>
        </form>
      )}
    </section>
  );
}
