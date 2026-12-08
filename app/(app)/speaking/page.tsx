import { requireUser } from "@/lib/auth";
import SpeechPractice from "./SpeechPractice";
export default async function SpeakingPage() {
  await requireUser();
  return <section className="space-y-6"><header><h1 className="page-title">Latihan Pengucapan</h1><p className="muted">Tulis kalimat, dengarkan pengucapannya, lalu tirukan dengan suaramu.</p></header><SpeechPractice kokoroConfigured={Boolean(process.env.KOKORO_BASE_URL)} /></section>;
}
