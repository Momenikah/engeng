import { NextResponse, type NextRequest } from "next/server";

const SESSION_COOKIE = "englishlab_session";
const PUBLIC_PATHS = ["/login"];

/**
 * Middleware berjalan di Edge runtime, jadi TIDAK bisa membuka koneksi
 * Postgres. Di sini kita hanya mengecek keberadaan cookie sesi sebagai
 * penyaring murah. Validasi sesungguhnya (token valid, belum kedaluwarsa,
 * akun tidak disuspend) dilakukan di layout & server action lewat
 * getCurrentUser() — yang berjalan di Node runtime.
 */
export function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname;
  const hasCookie = Boolean(request.cookies.get(SESSION_COOKIE)?.value);
  const isPublic = PUBLIC_PATHS.some((p) => path.startsWith(p));

  if (!hasCookie && !isPublic) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    url.searchParams.set("next", path);
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    // `fonts/` ikut dikecualikan seperti `materials/`: berkas font statis tidak
    // memuat data pengguna, dan kalau ikut dialihkan ke /login maka @font-face
    // gagal diam-diam (browser hanya melihat HTML, lalu jatuh ke font cadangan).
    "/((?!_next/static|_next/image|materials/|fonts/|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
