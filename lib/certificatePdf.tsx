import "server-only";
import { join } from "node:path";
import {
  Document,
  Font,
  Page,
  StyleSheet,
  Svg,
  Line,
  Rect,
  Circle,
  Path,
  Text,
  View,
  renderToBuffer,
} from "@react-pdf/renderer";
import type { ConvertedScoreResult } from "@/lib/quiz";

/**
 * Versi PDF dari sertifikat (lihat components/Certificate.tsx untuk versi
 * layar). Dipakai untuk tombol unduh dan lampiran email.
 *
 * Font: Cinzel (kapital Romawi — lazim untuk judul ijazah/sertifikat),
 * EB Garamond (serif klasik untuk teks), Great Vibes (skrip untuk nama).
 * Ketiganya lisensi OFL, berkasnya di public/fonts.
 *
 * Sengaja diterbitkan atas nama Podcast Bahasa dan berlabel simulasi — bukan
 * tiruan sertifikat resmi ETS. Lihat catatan di components/Certificate.tsx.
 */

const fontDir = join(process.cwd(), "public", "fonts");

Font.register({
  family: "Cinzel",
  fonts: [
    { src: join(fontDir, "Cinzel-Regular.ttf"), fontWeight: 400 },
    { src: join(fontDir, "Cinzel-Bold.ttf"), fontWeight: 700 },
  ],
});
Font.register({
  family: "EBGaramond",
  fonts: [
    { src: join(fontDir, "EBGaramond-Regular.ttf"), fontWeight: 400 },
    { src: join(fontDir, "EBGaramond-Bold.ttf"), fontWeight: 700 },
    { src: join(fontDir, "EBGaramond-Italic.ttf"), fontStyle: "italic" },
  ],
});
Font.register({
  family: "GreatVibes",
  fonts: [{ src: join(fontDir, "GreatVibes-Regular.ttf") }],
});

// Nama & nomor seri tidak boleh dipenggal di tengah.
Font.registerHyphenationCallback((w) => [w]);

const GOLD = "#b8952f";
const GOLD_LIGHT = "#dcc06a";
const GOLD_DEEP = "#8a6f1e";
const INK = "#1f1f1f";
const NAVY = "#23235c";
const MUTED = "#6f6f6f";

const s = StyleSheet.create({
  page: { backgroundColor: "#fff", fontFamily: "EBGaramond", color: INK },
  // Bingkai jadi lapisan latar seukuran halaman; isi mengalir normal di atasnya.
  // (Kalau isinya yang di-absolute-kan, SVG bingkai memakan satu halaman penuh
  // dan teksnya terdorong ke halaman kedua.)
  frameLayer: { position: "absolute", top: 0, left: 0, right: 0, bottom: 0 },
  // Garis bingkai dalam ada di 46pt; padding dibuat lebih besar dari itu supaya
  // isi tidak menabrak/terpotong bingkai.
  body: { flex: 1, paddingVertical: 62, paddingHorizontal: 74 },

  head: { flexDirection: "row", alignItems: "flex-start", justifyContent: "space-between" },
  brandRow: { flexDirection: "row", alignItems: "center" },
  brandMark: { marginRight: 6 },
  brand: { fontFamily: "Cinzel", fontWeight: 700, fontSize: 15, color: NAVY, letterSpacing: 1.5 },
  brandSub: { fontSize: 7.5, color: MUTED, letterSpacing: 1.6, marginTop: 3 },
  serialTop: { fontSize: 7.5, color: MUTED, textAlign: "right" },

  center: { flex: 1, justifyContent: "center", alignItems: "center", marginTop: -6 },
  title: {
    fontFamily: "Cinzel",
    fontWeight: 700,
    fontSize: 25,
    letterSpacing: 3,
    color: INK,
    textAlign: "center",
  },
  titleRule: { marginTop: 8, marginBottom: 14 },
  intro: { fontSize: 10.5, color: MUTED, fontStyle: "italic" },
  name: {
    fontFamily: "GreatVibes",
    fontSize: 40,
    color: NAVY,
    marginTop: 4,
    paddingHorizontal: 20,
  },
  nameRule: { marginTop: 2, marginBottom: 10 },
  intro2: { fontSize: 10.5, color: MUTED, fontStyle: "italic" },
  testName: {
    fontFamily: "Cinzel",
    fontWeight: 700,
    fontSize: 12,
    color: NAVY,
    letterSpacing: 0.8,
    marginTop: 5,
    marginBottom: 14,
  },

  scores: { width: 340 },
  row: { flexDirection: "row", alignItems: "flex-end", paddingVertical: 2.5 },
  label: { fontSize: 10.5 },
  dots: { flex: 1, borderBottomWidth: 0.6, borderBottomColor: "#cfcfcf", marginBottom: 2.5, marginHorizontal: 5 },
  raw: { fontSize: 7.5, color: "#9a9a9a", marginRight: 7 },
  value: { fontSize: 11, fontWeight: 700, minWidth: 54, textAlign: "right" },
  totalRow: { marginTop: 5, paddingTop: 6, borderTopWidth: 0.8, borderTopColor: GOLD },
  totalLabel: { fontFamily: "Cinzel", fontWeight: 700, fontSize: 10, letterSpacing: 0.5 },
  totalValue: { fontSize: 14, fontWeight: 700, minWidth: 54, textAlign: "right", color: NAVY },

  foot: { flexDirection: "row", alignItems: "flex-end", justifyContent: "space-between" },
  footL: { fontSize: 8, color: "#4a4a4a", lineHeight: 1.55 },
  strong: { fontWeight: 700 },
  signBlock: { alignItems: "center" },
  signScript: { fontFamily: "GreatVibes", fontSize: 22, color: NAVY, marginBottom: -2 },
  signLine: { width: 158, borderBottomWidth: 1, borderBottomColor: INK, marginBottom: 4 },
  program: {
    fontFamily: "Cinzel",
    fontWeight: 700,
    fontSize: 9,
    letterSpacing: 0.6,
    color: INK,
  },
  signRole: { fontSize: 7, color: MUTED, fontStyle: "italic", marginTop: 1 },
  note: {
    marginTop: 8,
    fontSize: 5.8,
    lineHeight: 1.45,
    color: "#8a8a8a",
    textAlign: "center",
    fontStyle: "italic",
  },
});

/** Bingkai berukir: pita emas, garis ganda, dan ornamen sudut. */
function Frame() {
  // Ukuran A4 landscape dalam pt — viewBox dibuat pas dengan halaman.
  const W = 842;
  const H = 595;
  const sudut = (x: number, y: number, sx: number, sy: number) => (
    <Path
      key={`${x}-${y}`}
      d="M0,26 C0,10 10,0 26,0 M6,26 C6,14 14,6 26,6"
      stroke={GOLD_DEEP}
      strokeWidth={1.1}
      fill="none"
      transform={`translate(${x} ${y}) scale(${sx} ${sy})`}
    />
  );
  return (
    <Svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>
      {/* pita emas */}
      <Rect x={18} y={18} width={W - 36} height={H - 36} fill={GOLD} />
      {/* garis-garis halus pada pita, meniru ukiran guilloche */}
      {Array.from({ length: 60 }).map((_, i) => (
        <Line
          key={`g${i}`}
          x1={i * 15 - 40}
          y1={18}
          x2={i * 15 + 20}
          y2={H - 18}
          stroke={GOLD_LIGHT}
          strokeWidth={0.7}
        />
      ))}
      {Array.from({ length: 60 }).map((_, i) => (
        <Line
          key={`h${i}`}
          x1={i * 15 + 20}
          y1={18}
          x2={i * 15 - 40}
          y2={H - 18}
          stroke={GOLD_DEEP}
          strokeWidth={0.5}
        />
      ))}
      {/* tutup luapan garis guilloche di luar pita */}
      <Rect x={0} y={0} width={W} height={18} fill="#fff" />
      <Rect x={0} y={H - 18} width={W} height={18} fill="#fff" />
      <Rect x={0} y={0} width={18} height={H} fill="#fff" />
      <Rect x={W - 18} y={0} width={18} height={H} fill="#fff" />
      {/* bidang kertas */}
      <Rect x={40} y={40} width={W - 80} height={H - 80} fill="#fff" />
      {/* watermark: roset emas samar di tengah, memberi kedalaman */}
      <Circle cx={W / 2} cy={H / 2} r={150} fill="none" stroke={GOLD} strokeWidth={0.6} opacity={0.05} />
      <Circle cx={W / 2} cy={H / 2} r={118} fill="none" stroke={GOLD} strokeWidth={0.6} opacity={0.05} />
      {Array.from({ length: 60 }).map((_, i) => {
        const a = (i / 60) * Math.PI * 2;
        return (
          <Line
            key={`w${i}`}
            x1={W / 2 + Math.cos(a) * 118}
            y1={H / 2 + Math.sin(a) * 118}
            x2={W / 2 + Math.cos(a) * 150}
            y2={H / 2 + Math.sin(a) * 150}
            stroke={GOLD}
            strokeWidth={0.5}
            opacity={0.05}
          />
        );
      })}
      <Path
        d="M32,20 L34.4,28.2 L42.6,28.2 L36.1,33.4 L38.5,41.6 L32,36.4 L25.5,41.6 L27.9,33.4 L21.4,28.2 L29.6,28.2 Z"
        fill={GOLD}
        opacity={0.04}
        transform={`translate(${W / 2 - 32 * 5.5} ${H / 2 - 31 * 5.5}) scale(5.5)`}
      />
      {/* garis ganda */}
      <Rect x={40} y={40} width={W - 80} height={H - 80} fill="none" stroke={GOLD_DEEP} strokeWidth={1.6} />
      <Rect x={46} y={46} width={W - 92} height={H - 92} fill="none" stroke={GOLD} strokeWidth={0.6} />
      {/* ornamen sudut */}
      {sudut(46, 46, 1, 1)}
      {sudut(W - 46, 46, -1, 1)}
      {sudut(46, H - 46, 1, -1)}
      {sudut(W - 46, H - 46, -1, -1)}
    </Svg>
  );
}

/** Garis pemisah tipis dengan belah ketupat di tengah. */
function Rule({ width = 250 }: { width?: number }) {
  return (
    <Svg width={width} height={9} viewBox={`0 0 ${width} 9`}>
      <Line x1={0} y1={4.5} x2={width / 2 - 9} y2={4.5} stroke={GOLD} strokeWidth={0.8} />
      <Line x1={width / 2 + 9} y1={4.5} x2={width} y2={4.5} stroke={GOLD} strokeWidth={0.8} />
      <Path
        d={`M${width / 2},0 L${width / 2 + 5},4.5 L${width / 2},9 L${width / 2 - 5},4.5 Z`}
        fill={GOLD}
      />
    </Svg>
  );
}

/** Medali emas berpita di tengah footer. */
function Seal() {
  return (
    <Svg width={56} height={82} viewBox="0 0 64 92">
      {/* pita di belakang medali */}
      <Path d="M22,42 L16,88 L27,80 L27,42 Z" fill={GOLD_DEEP} />
      <Path d="M42,42 L48,88 L37,80 L37,42 Z" fill={GOLD} />
      {/* medali (isi putih agar pita tak menembus) */}
      <Circle cx={32} cy={30} r={26} fill="#fff" stroke={GOLD} strokeWidth={1} />
      <Circle cx={32} cy={30} r={22} fill="none" stroke={GOLD_DEEP} strokeWidth={1.6} />
      <Circle cx={32} cy={30} r={18} fill="none" stroke={GOLD} strokeWidth={0.6} />
      {Array.from({ length: 24 }).map((_, i) => {
        const a = (i / 24) * Math.PI * 2;
        return (
          <Line
            key={i}
            x1={32 + Math.cos(a) * 22}
            y1={30 + Math.sin(a) * 22}
            x2={32 + Math.cos(a) * 26}
            y2={30 + Math.sin(a) * 26}
            stroke={GOLD}
            strokeWidth={0.9}
          />
        );
      })}
      <Path
        d="M32,18 L34.4,26.2 L42.6,26.2 L36.1,31.4 L38.5,39.6 L32,34.4 L25.5,39.6 L27.9,31.4 L21.4,26.2 L29.6,26.2 Z"
        fill={GOLD}
      />
    </Svg>
  );
}

export type CertificateInput = {
  name: string;
  serial: string;
  issuedAt: string;
  score: ConvertedScoreResult;
  testLabel?: string;
  issuer?: string;
  place?: string;
};

function CertificateDoc({
  name,
  serial,
  issuedAt,
  score,
  testLabel = "TOEFL ITP® Practice Test 1",
  issuer = "Podcast Bahasa",
  place = "Online",
}: CertificateInput) {
  const tanggal = new Date(issuedAt).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  return (
    <Document
      title={`Certificate ${serial}`}
      author={issuer}
      subject="TOEFL ITP Practice Test — Simulation Result"
    >
      <Page size="A4" orientation="landscape" style={s.page}>
        <View style={s.frameLayer}>
          <Frame />
        </View>

        <View style={s.body}>
            <View style={s.head}>
              <View>
                <View style={s.brandRow}>
                  <View style={s.brandMark}>
                    <Svg width={13} height={13} viewBox="0 0 13 13">
                      <Path
                        d="M6.5,0 L7.9,5.1 L13,6.5 L7.9,7.9 L6.5,13 L5.1,7.9 L0,6.5 L5.1,5.1 Z"
                        fill={NAVY}
                      />
                    </Svg>
                  </View>
                  <Text style={s.brand}>{issuer}</Text>
                </View>
                <Text style={s.brandSub}>
                  TOEFL ITP® PRACTICE TEST — SIMULATION
                </Text>
              </View>
              <Text style={s.serialTop}>No. {serial}</Text>
            </View>

            <View style={s.center}>
              <Text style={s.title}>Certificate of Achievement</Text>
              <View style={s.titleRule}>
                <Rule width={260} />
              </View>

              <Text style={s.intro}>This is to certify that</Text>
              <Text style={s.name}>{name}</Text>
              <View style={s.nameRule}>
                <Rule width={330} />
              </View>

              <Text style={s.intro2}>
                achieved the following scores on the simulation of the
              </Text>
              <Text style={s.testName}>{testLabel}</Text>

              <View style={s.scores}>
                {score.sections.map((sec) => (
                  <View key={sec.id} style={s.row}>
                    <Text style={s.label}>{sec.title}</Text>
                    <View style={s.dots} />
                    <Text style={s.raw}>
                      ({sec.raw}/{sec.total})
                    </Text>
                    <Text style={s.value}>{sec.scaled}</Text>
                  </View>
                ))}
                <View style={[s.row, s.totalRow]}>
                  <Text style={s.totalLabel}>Level 1 Total Score</Text>
                  <View style={s.dots} />
                  <Text style={s.totalValue}>{score.totalLabel}</Text>
                </View>
              </View>
            </View>

            <View style={s.foot}>
              <View>
                <Text style={s.footL}>Under the auspices of:</Text>
                <Text style={[s.footL, s.strong]}>{issuer}</Text>
                <Text style={s.footL}>At: {place}</Text>
                <Text style={s.footL}>Date: {tanggal}</Text>
              </View>
              <Seal />
              <View style={s.signBlock}>
                <Text style={s.signScript}>{issuer}</Text>
                <View style={s.signLine} />
                <Text style={s.program}>The {issuer} Practice Program</Text>
                <Text style={s.signRole}>Authorized Signature</Text>
              </View>
            </View>

            <Text style={s.note}>
              Hasil simulasi latihan mandiri tanpa pengawas, diterbitkan oleh{" "}
              {issuer}. Ini BUKAN skor resmi TOEFL ITP® dan bukan laporan skor
              dari ETS. TOEFL dan TOEFL ITP adalah merek terdaftar milik
              Educational Testing Service (ETS), yang tidak berafiliasi dengan{" "}
              {issuer} dan tidak mengesahkan dokumen ini.
            </Text>
        </View>
      </Page>
    </Document>
  );
}

export async function renderCertificatePdf(
  data: CertificateInput
): Promise<Buffer> {
  return renderToBuffer(<CertificateDoc {...data} />);
}
