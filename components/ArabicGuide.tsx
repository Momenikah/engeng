const letters = "ا ب ت ث ج ح خ د ذ ر ز س ش ص ض ط ظ ع غ ف ق ك ل م ن ه و ي".split(
  " ",
);
const names =
  "alif bā tā ṡā jīm ḥā khā dāl żāl rā zai sīn syīn ṣād ḍād ṭā ẓā ‘ain gain fā qāf kāf lām mīm nūn hā wāw yā".split(
    " ",
  );

export default function ArabicGuide() {
  return (
    <details className="rounded-2xl bg-[var(--brand-soft)] p-4">
      <summary className="cursor-pointer font-semibold">
        Panduan 28 huruf, harakat, dan cara baca
      </summary>
      <div className="mt-4 space-y-4 text-sm leading-relaxed">
        <p>
          Mulai dari kanan atas. Cocokkan titik pada ب، ت، ث untuk membedakan
          bā, tā, dan ṡā. Bentuk huruf berubah saat disambung. Contohnya{" "}
          <bdi lang="ar">بـ ـبـ ـب</bdi> tetap huruf bā.
        </p>
        <div dir="rtl" className="grid grid-cols-4 gap-2 sm:grid-cols-7">
          {letters.map((l, i) => (
            <div
              key={l}
              className="rounded-xl bg-[var(--surface)] p-2 text-center"
            >
              <strong lang="ar" className="block text-2xl">
                {l}
              </strong>
              <span dir="ltr">{names[i]}</span>
            </div>
          ))}
        </div>
        <p>
          Fathah بَ (ba), kasrah بِ (bi), dan dammah بُ (bu) memberi vokal
          pendek. Sukun بْ mematikan vokal. Tasydid بّ menggandakan konsonan.
          Tanwin بٌ، بٍ، بً memberi bunyi un, in, an. Vokal panjang ditulis ā,
          ī, ū.
        </p>
        <p>
          Huruf ا د ذ ر ز و tidak menyambung ke huruf setelahnya di sebelah
          kiri. Baca بَابٌ sebagai bābun saat menyambung dan bāb saat berhenti.
          Kartu menampilkan bentuk lengkap. Panduan dialog memakai bentuk jeda
          di akhir kalimat.
        </p>
        <p>
          Dalam panduan Latin, ṡ dan ż diucapkan dengan ujung lidah di antara
          gigi, ‘ untuk ع dan ’ untuk hamzah. Huruf g mewakili غ, bunyi gesek
          dari belakang tenggorokan.
        </p>
      </div>
    </details>
  );
}
