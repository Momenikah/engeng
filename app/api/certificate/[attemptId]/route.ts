import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { certificateForAttempt } from "@/lib/certificate";
import { renderCertificatePdf } from "@/lib/certificatePdf";

// @react-pdf/renderer butuh runtime Node, bukan edge.
export const runtime = "nodejs";

/** Unduh sertifikat sebagai PDF. Hanya pemilik attempt yang boleh. */
export async function GET(
  _req: Request,
  { params }: { params: Promise<{ attemptId: string }> }
) {
  const me = await getCurrentUser();
  if (!me) return new NextResponse("Unauthorized", { status: 401 });

  const { attemptId } = await params;
  const data = await certificateForAttempt(me.id, attemptId);
  if (!data) return new NextResponse("Not found", { status: 404 });

  const pdf = await renderCertificatePdf(data);

  return new NextResponse(new Uint8Array(pdf), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="Sertifikat-${data.serial}.pdf"`,
      "Cache-Control": "private, no-store",
    },
  });
}
