"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import Modal from "@/components/ui/Modal";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import { useToast } from "@/components/ui/Toast";
import {
  deleteUser,
  resetPassword,
  setRole,
  setStatus,
  type ActionState,
} from "@/app/(app)/admin/actions";

export type UserRow = {
  id: string;
  email: string;
  fullName: string;
  role: "admin" | "student";
  status: "active" | "suspended";
  createdAt: string;
  attempts: number;
  avg: number | null;
};

const initials = (name: string) =>
  name
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("") || "?";

export default function UserTable({
  users,
  currentUserId,
}: {
  users: UserRow[];
  currentUserId: string;
}) {
  const [pending, startTransition] = useTransition();
  const [q, setQ] = useState("");
  const [resetting, setResetting] = useState<UserRow | null>(null);
  const [deleting, setDeleting] = useState<UserRow | null>(null);
  const [newPassword, setNewPassword] = useState("");
  const toast = useToast();
  const router = useRouter();

  function run(fn: () => Promise<ActionState>, after?: () => void) {
    startTransition(async () => {
      const res = await fn();
      if (res.error) {
        toast.err(res.error);
        return;
      }
      if (res.message) toast.ok(res.message);
      after?.();
      router.refresh();
    });
  }

  const filtered = users.filter((u) =>
    `${u.fullName} ${u.email}`.toLowerCase().includes(q.toLowerCase())
  );

  const Avatar = ({ u }: { u: UserRow }) => (
    <span
      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white"
      style={{
        background:
          u.status === "active" ? "var(--brand)" : "var(--line-strong)",
      }}
      aria-hidden
    >
      {initials(u.fullName)}
    </span>
  );

  const StatusBadge = ({ u }: { u: UserRow }) => {
    const active = u.status === "active";
    return (
      <span
        className="badge"
        style={{
          background: active ? "var(--ok-soft)" : "var(--danger-soft)",
          color: active ? "var(--ok)" : "var(--danger)",
        }}
      >
        ● {active ? "Aktif" : "Nonaktif"}
      </span>
    );
  };

  const RoleSelect = ({ u, self }: { u: UserRow; self: boolean }) => (
    <select
      value={u.role}
      disabled={self || pending}
      aria-label={`Peran ${u.email}`}
      onChange={(e) =>
        run(() => setRole(u.id, e.target.value as "admin" | "student"))
      }
      className="input w-auto"
    >
      <option value="student">🎓 Siswa</option>
      <option value="admin">👑 Admin</option>
    </select>
  );

  const Actions = ({ u, self }: { u: UserRow; self: boolean }) => {
    const active = u.status === "active";
    return (
      <>
        <button
          disabled={self || pending}
          onClick={() => run(() => setStatus(u.id, active ? "suspended" : "active"))}
          className="btn btn-ghost btn-sm"
        >
          {active ? "Nonaktifkan" : "Aktifkan"}
        </button>
        <button
          disabled={pending}
          onClick={() => {
            setNewPassword("");
            setResetting(u);
          }}
          className="btn btn-ghost btn-sm"
        >
          Reset password
        </button>
        <button
          disabled={self || pending}
          onClick={() => setDeleting(u)}
          className="btn btn-ghost btn-sm"
          style={{ color: "var(--danger)" }}
        >
          Hapus
        </button>
      </>
    );
  };

  const Score = ({ u }: { u: UserRow }) =>
    u.attempts ? (
      <>
        {u.attempts}× ·{" "}
        <strong
          style={{ color: (u.avg ?? 0) >= 70 ? "var(--ok)" : "var(--warn)" }}
        >
          {u.avg}%
        </strong>
      </>
    ) : (
      <>belum pernah latihan</>
    );

  return (
    <section className="card overflow-hidden">
      <div className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5 sm:pb-4">
        <div>
          <h2 className="font-semibold">👥 Daftar user</h2>
          <p className="muted text-sm">
            {filtered.length} dari {users.length} user
          </p>
        </div>
        <div className="relative sm:min-w-56">
          <span
            className="muted pointer-events-none absolute inset-y-0 left-3 flex items-center"
            aria-hidden
          >
            🔍
          </span>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Cari nama atau email…"
            aria-label="Cari user"
            className="input pl-9"
          />
        </div>
      </div>

      {/* ---------- Mobile: daftar kartu ---------- */}
      <ul className="md:hidden">
        {filtered.map((u) => {
          const self = u.id === currentUserId;
          return (
            <li
              key={u.id}
              className="border-t p-4"
              style={{ borderColor: "var(--line)" }}
            >
              <div className="flex items-center gap-3">
                <Avatar u={u} />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium">
                    {u.fullName}
                    {self && <span className="muted ml-1.5 text-sm">(kamu)</span>}
                  </p>
                  <p className="muted truncate text-sm">{u.email}</p>
                </div>
                <StatusBadge u={u} />
              </div>

              <p className="muted mt-2 text-sm">
                <Score u={u} />
              </p>

              <div className="mt-3 flex flex-wrap items-center gap-2">
                <RoleSelect u={u} self={self} />
              </div>
              <div className="mt-2 flex flex-wrap gap-2">
                <Actions u={u} self={self} />
              </div>
            </li>
          );
        })}
      </ul>

      {/* ---------- Desktop: tabel ---------- */}
      <div className="scroll-x hidden md:block">
        <table className="w-full text-left">
          <thead>
            <tr
              className="border-y"
              style={{
                borderColor: "var(--line)",
                background: "var(--bg-soft)",
              }}
            >
              <th className="muted p-3 text-sm font-semibold">User</th>
              <th className="muted p-3 text-sm font-semibold">Peran</th>
              <th className="muted p-3 text-sm font-semibold">Status</th>
              <th className="muted p-3 text-sm font-semibold">Latihan</th>
              <th className="muted p-3 text-right text-sm font-semibold">
                Aksi
              </th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((u) => {
              const self = u.id === currentUserId;
              return (
                <tr
                  key={u.id}
                  className="border-b last:border-0"
                  style={{ borderColor: "var(--line)" }}
                >
                  <td className="p-3">
                    <div className="flex items-center gap-3">
                      <Avatar u={u} />
                      <div className="min-w-0">
                        <p className="font-medium">
                          {u.fullName}
                          {self && (
                            <span className="muted ml-1.5 text-sm">(kamu)</span>
                          )}
                        </p>
                        <p className="muted text-sm">{u.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-3">
                    <RoleSelect u={u} self={self} />
                  </td>
                  <td className="p-3">
                    <StatusBadge u={u} />
                  </td>
                  <td className="muted p-3 text-sm">
                    <Score u={u} />
                  </td>
                  <td className="p-3">
                    <div className="flex flex-wrap justify-end gap-1.5">
                      <Actions u={u} self={self} />
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {!filtered.length && (
        <p className="muted border-t py-10 text-center text-sm" style={{ borderColor: "var(--line)" }}>
          Tidak ada user yang cocok dengan “{q}”.
        </p>
      )}

      {resetting && (
        <Modal
          title={`Reset password — ${resetting.fullName}`}
          onClose={() => setResetting(null)}
        >
          <div className="space-y-3 p-5">
            <p className="muted text-sm">
              Password baru untuk <strong>{resetting.email}</strong>. Bagikan ke
              user, lalu minta mereka menggantinya setelah login.
            </p>
            <div>
              <label htmlFor="new-pw" className="label">
                Password baru
              </label>
              <input
                id="new-pw"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="input"
                placeholder="minimal 6 karakter"
                autoFocus
              />
            </div>
          </div>
          <div
            className="flex justify-end gap-2 border-t px-5 py-3"
            style={{ borderColor: "var(--line)", background: "var(--bg-soft)" }}
          >
            <button
              onClick={() => setResetting(null)}
              className="btn btn-ghost"
              disabled={pending}
            >
              Batal
            </button>
            <button
              disabled={pending || newPassword.length < 6}
              onClick={() =>
                run(
                  () => resetPassword(resetting.id, newPassword),
                  () => setResetting(null)
                )
              }
              className="btn btn-primary"
            >
              {pending && <span className="spinner" />}
              Simpan password
            </button>
          </div>
        </Modal>
      )}

      {deleting && (
        <ConfirmDialog
          title="Hapus user?"
          danger
          confirmLabel="Ya, hapus permanen"
          pending={pending}
          body={
            <p>
              <strong>{deleting.fullName}</strong> ({deleting.email}) akan
              dihapus beserta seluruh riwayat nilainya. Tindakan ini tidak bisa
              dibatalkan.
            </p>
          }
          onConfirm={() =>
            run(
              () => deleteUser(deleting.id),
              () => setDeleting(null)
            )
          }
          onCancel={() => setDeleting(null)}
        />
      )}
    </section>
  );
}
