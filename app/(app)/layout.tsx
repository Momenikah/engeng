import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { signOut } from "@/app/login/actions";
import Sidebar from "@/components/Sidebar";

export default async function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const me = await getCurrentUser();
  if (!me) redirect("/login");

  const signOutButton = (
    <form action={signOut}>
      <button className="btn btn-ghost w-full">Keluar</button>
    </form>
  );

  // Akun yang dinonaktifkan admin tidak boleh mengakses konten apa pun.
  if (me.status === "suspended") {
    return (
      <main className="flex min-h-screen items-center justify-center p-6">
        <div className="card animate-pop-in max-w-md p-8 text-center">
          <div className="text-5xl" aria-hidden>
            🚫
          </div>
          <h1 className="mt-4 text-xl font-bold">Akun dinonaktifkan</h1>
          <p className="muted mt-2 text-sm">
            Akun <strong>{me.email}</strong> sedang dinonaktifkan. Hubungi admin
            untuk mengaktifkannya kembali.
          </p>
          <div className="mx-auto mt-6 w-40">{signOutButton}</div>
        </div>
      </main>
    );
  }

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-6 p-4 md:flex-row md:p-6">
      <Sidebar
        isAdmin={me.role === "admin"}
        name={me.fullName}
        email={me.email}
        signOutButton={signOutButton}
      />
      <main className="animate-fade-up min-w-0 flex-1 pb-10">{children}</main>
    </div>
  );
}
