import { requireUser } from '@/lib/auth';
import { signOut } from '@/app/login/actions';
import PasswordForm from '../account/PasswordForm';
import ThemePicker from '@/components/ThemePicker';
import SettingsNav, { type SettingsSection } from '@/components/SettingsNav';

const SECTIONS: SettingsSection[] = [
  { id: 'profil', label: 'Profil', icon: '👤' },
  { id: 'keamanan', label: 'Keamanan', icon: '🔒' },
  { id: 'tampilan', label: 'Tampilan', icon: '🎨' },
  { id: 'sesi', label: 'Sesi', icon: '🚪' },
];

// Offset scroll: bar atas mobile + tab pengaturan yang menempel.
const SECTION_CLASS = 'card scroll-mt-40 p-5 sm:p-6 md:scroll-mt-24';

function SectionHeader({ id, icon, title, desc }: { id: string; icon: string; title: string; desc: string }) {
  return (
    <div className="flex items-start gap-3">
      <span aria-hidden className="grid h-9 w-9 shrink-0 place-items-center rounded-xl text-base" style={{ background: 'var(--bg-soft)' }}>{icon}</span>
      <div className="min-w-0">
        <h2 id={id} className="text-lg font-bold leading-tight">{title}</h2>
        <p className="muted mt-1 text-sm">{desc}</p>
      </div>
    </div>
  );
}

export default async function SettingsPage() {
  const me = await requireUser();
  // session.ts memakai email sebagai fallback nama — anggap belum diisi.
  const hasName = me.fullName && me.fullName !== me.email;
  const initials = hasName
    ? me.fullName.split(/\s+/).slice(0, 2).map((w) => w[0]?.toUpperCase() ?? '').join('')
    : me.email.slice(0, 1).toUpperCase();
  const isAdmin = me.role === 'admin';
  const active = me.status === 'active';

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <header>
        <p className="muted mb-2 text-sm">Akun & preferensi</p>
        <h1 className="page-title">Pengaturan</h1>
        <p className="muted mt-2">Kelola keamanan akun dan sesuaikan tampilan ruang belajarmu.</p>
      </header>

      <SettingsNav sections={SECTIONS} />

      <section id="profil" aria-labelledby="profil-title" className={SECTION_CLASS}>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <span aria-hidden className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl text-xl font-bold text-white" style={{ background: 'var(--brand)' }}>{initials || '?'}</span>
          <div className="min-w-0 flex-1">
            <h2 id="profil-title" className="truncate text-lg font-bold">{hasName ? me.fullName : 'Nama belum diisi'}</h2>
            <p className="muted truncate text-sm">{me.email}</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              <span className="badge" style={{ background: isAdmin ? 'var(--brand-soft)' : 'var(--bg-soft)', color: isAdmin ? 'var(--brand-text)' : 'var(--muted)' }}>{isAdmin ? '👑 Admin' : '🎓 Siswa'}</span>
              <span className="badge" style={{ background: active ? 'var(--ok-soft)' : 'var(--danger-soft)', color: active ? 'var(--ok)' : 'var(--danger)' }}>
                <span aria-hidden className="h-1.5 w-1.5 rounded-full" style={{ background: 'currentColor' }} />
                {active ? 'Akun aktif' : 'Dinonaktifkan'}
              </span>
            </div>
          </div>
        </div>
        <dl className="mt-5 grid gap-4 rounded-xl p-4 sm:grid-cols-2" style={{ background: 'var(--bg-soft)' }}>
          <div><dt className="muted text-xs font-semibold">Nama lengkap</dt><dd className="mt-0.5 break-words font-medium">{hasName ? me.fullName : <span className="muted italic">Belum diisi</span>}</dd></div>
          <div><dt className="muted text-xs font-semibold">Email</dt><dd className="mt-0.5 break-all font-medium">{me.email}</dd></div>
        </dl>
        <p className="muted mt-4 flex items-start gap-2 text-sm"><span aria-hidden>ℹ️</span><span>Nama dan email dikelola admin. Hubungi admin pengelola akun jika perlu diubah.</span></p>
      </section>

      <section id="keamanan" aria-labelledby="security-title" className={SECTION_CLASS}>
        <SectionHeader id="security-title" icon="🔒" title="Ganti password" desc="Gunakan password yang panjang dan unik agar akunmu tetap aman." />
        <PasswordForm />
      </section>

      <section id="tampilan" aria-labelledby="appearance-title" className={SECTION_CLASS}>
        <SectionHeader id="appearance-title" icon="🎨" title="Tampilan" desc="Pilih tema yang paling nyaman untuk matamu. Disimpan di browser ini." />
        <div className="mt-5"><ThemePicker /></div>
      </section>

      <section id="sesi" aria-labelledby="session-title" className={SECTION_CLASS}>
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <SectionHeader id="session-title" icon="🚪" title="Sesi akun" desc="Keluar dari browser ini, terutama setelah memakai perangkat bersama." />
          <form action={signOut} className="shrink-0">
            <button className="btn btn-ghost w-full sm:w-auto" style={{ color: 'var(--danger)', borderColor: 'color-mix(in srgb, var(--danger) 35%, var(--line))' }}>Keluar akun</button>
          </form>
        </div>
      </section>
    </div>
  );
}
