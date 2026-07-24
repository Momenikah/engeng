import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { query } from "@/lib/db";
import CreateUserForm from "@/components/CreateUserForm";
import UserTable, { type UserRow } from "@/components/UserTable";

export const dynamic = "force-dynamic";

type Row = {
  id: string;
  email: string;
  full_name: string;
  role: "admin" | "student";
  status: "active" | "suspended";
  created_at: Date;
  attempts: string;
  avg: string | null;
};

export default async function AdminPage() {
  const me = await getCurrentUser();
  if (!me || me.role !== "admin") redirect("/");

  // Statistik latihan digabung di SQL — hindari N+1 query per user.
  const rows = await query<Row>(
    `select u.id,
            u.email,
            u.full_name,
            u.role,
            u.status,
            u.created_at,
            count(a.id)::text                              as attempts,
            avg(a.score::numeric / nullif(a.total, 0))::text as avg
       from users u
       left join attempts a on a.user_id = u.id
      group by u.id
      order by u.created_at desc`
  );

  const users: UserRow[] = rows.map((r) => ({
    id: r.id,
    email: r.email,
    fullName: r.full_name || "—",
    role: r.role,
    status: r.status,
    createdAt: r.created_at.toISOString(),
    attempts: Number(r.attempts),
    avg: r.avg ? Math.round(Number(r.avg) * 100) : null,
  }));

  const tiles = [
    { icon: "👥", value: users.length, label: "Total user", color: "#4f46e5" },
    {
      icon: "👑",
      value: users.filter((u) => u.role === "admin").length,
      label: "Admin",
      color: "#9333ea",
    },
    {
      icon: "🎓",
      value: users.filter((u) => u.role === "student").length,
      label: "Siswa",
      color: "#0891b2",
    },
    {
      icon: "🚫",
      value: users.filter((u) => u.status === "suspended").length,
      label: "Dinonaktifkan",
      color: "#dc2626",
    },
  ];

  return (
    <div className="space-y-6">
      <header>
        <h1 className="page-title">Kelola User</h1>
        <p className="muted text-sm">
          Admin hanya mengelola akun. Materi dan latihan soal sudah tersedia
          bawaan di aplikasi.
        </p>
      </header>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {tiles.map((s, i) => (
          <div
            key={s.label}
            className="card animate-fade-up p-4"
            style={{ animationDelay: `${i * 40}ms` }}
          >
            <span
              className="flex h-10 w-10 items-center justify-center rounded-xl text-lg"
              style={{ background: `${s.color}1a` }}
              aria-hidden
            >
              {s.icon}
            </span>
            <p className="mt-3 text-2xl font-bold">{s.value}</p>
            <p className="muted text-sm">{s.label}</p>
          </div>
        ))}
      </div>

      <CreateUserForm />
      <UserTable users={users} currentUserId={me.id} />
    </div>
  );
}
