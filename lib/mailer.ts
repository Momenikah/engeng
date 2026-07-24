import "server-only";
import nodemailer from "nodemailer";

/**
 * Pengiriman email lewat SMTP. Kredensial diambil dari env — lihat
 * .env.example. Bila belum diisi, `mailerReady()` bernilai false dan fitur
 * kirim-email dimatikan dengan rapi (tidak ada yang error).
 */
const HOST = process.env.SMTP_HOST;
const PORT = Number(process.env.SMTP_PORT ?? 587);
const USER = process.env.SMTP_USER;
const PASS = process.env.SMTP_PASS;
const FROM = process.env.SMTP_FROM ?? USER;

export function mailerReady(): boolean {
  return Boolean(HOST && USER && PASS && FROM);
}

let cached: nodemailer.Transporter | null = null;

function transporter() {
  if (!cached) {
    cached = nodemailer.createTransport({
      host: HOST,
      port: PORT,
      secure: PORT === 465, // 465 = SMTPS; 587 pakai STARTTLS
      auth: { user: USER, pass: PASS },
    });
  }
  return cached;
}

export type Attachment = {
  filename: string;
  content: Buffer;
  contentType: string;
};

export async function sendMail(opts: {
  to: string;
  subject: string;
  text: string;
  html?: string;
  attachments?: Attachment[];
}): Promise<void> {
  if (!mailerReady()) throw new Error("SMTP belum dikonfigurasi.");
  await transporter().sendMail({ from: FROM, ...opts });
}
