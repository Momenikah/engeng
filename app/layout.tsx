import type { Metadata, Viewport } from "next";
import { DM_Sans } from "next/font/google";
import { ToastProvider } from "@/components/ui/Toast";
import "./globals.css";

// Di-self-host saat build — tidak ada request ke Google Fonts dari browser user.
const dmSans = DM_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-dm-sans",
});

export const metadata: Metadata = {
  title: "Podcast Bahasa — Video Pelajaran & Latihan Soal",
  description:
    "Belajar berbagai bahasa lewat video pelajaran dan latihan soal berpenilaian otomatis.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  // Jangan kunci zoom — user harus tetap bisa memperbesar teks.
  maximumScale: 5,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4f6fb" },
    { media: "(prefers-color-scheme: dark)", color: "#080c18" },
  ],
};

/** Dijalankan sebelum paint agar tema tidak berkedip saat halaman dimuat. */
const themeInit = `
(function () {
  try {
    var key = "englishlab-theme";
    var mq = window.matchMedia("(prefers-color-scheme: dark)");
    var apply = function () {
      var saved = localStorage.getItem(key);
      var dark = saved === "dark" || saved === "light" ? saved === "dark" : mq.matches;
      document.documentElement.dataset.theme = dark ? "dark" : "light";
    };
    apply();
    // Mode "Sistem": ikuti perubahan tema OS secara langsung.
    mq.addEventListener("change", function () {
      if (!localStorage.getItem(key)) apply();
    });
  } catch (e) {
    document.documentElement.dataset.theme = "light";
  }
})();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className={dmSans.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
      </head>
      <body className="min-h-screen">
        <ToastProvider>{children}</ToastProvider>
      </body>
    </html>
  );
}
