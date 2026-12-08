import { requireUser } from "@/lib/auth";
import PasswordForm from "./PasswordForm";
export default async function AccountPage() {
  await requireUser();
  return <section><h1 className="text-2xl font-bold">Keamanan akun</h1><PasswordForm /></section>;
}
