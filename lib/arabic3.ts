import type { Quiz } from "./catalog";
export const arabic3Practice: Quiz = {
  "id": "arabic-3-practice-a",
  "title": "Bahasa Arab Level 3 · Latihan Lengkap A",
  "description": "50 soal bahasa Arab baku tingkat menengah. Pahami pengumuman, simpulkan maksud penulis, dan susun kalimat kompleks. Level internal engeng.",
  "language": "ar",
  "level": "intermediate",
  "sections": [
    {
      "id": "ar-listening",
      "groupId": "listening",
      "groupTitle": "Listening · الاستماع",
      "title": "Listening · الاستماع",
      "shortTitle": "Listening",
      "durationMinutes": 20,
      "questionCount": 20,
      "instructions": "Baca empat pertanyaan sebelum setiap rekaman. Lima rekaman diputar dua kali masing-masing, dengan jeda 40 detik untuk menjawab tiap kelompok. Naskah dan arti tersedia setelah ujian.",
      "audio": "/materials/arabic3/listening-a.mp3"
    },
    {
      "id": "ar-reading",
      "groupId": "reading",
      "groupTitle": "Reading · القراءة",
      "title": "Reading · القراءة",
      "shortTitle": "Reading",
      "durationMinutes": 30,
      "questionCount": 20,
      "instructions": "Baca teks dan pilih jawaban terbaik berdasarkan konteks, hubungan antarkalimat, dan tata bahasa."
    },
    {
      "id": "ar-writing",
      "groupId": "writing",
      "groupTitle": "Writing · الكتابة",
      "title": "Writing · الكتابة",
      "shortTitle": "Writing",
      "durationMinutes": 20,
      "questionCount": 10,
      "instructions": "Tulis jawaban dengan huruf Arab menggunakan keyboard Arab. Harakat dan tanda baca boleh dihilangkan. Huruf hamzah, ة/ه, ي/ى, dan spasi antarkata tetap dibedakan. Jawaban dibandingkan dengan varian kunci terdaftar, bukan dinilai sebagai esai bebas."
    }
  ],
  "questions": [
    {
      "id": "ar3-1",
      "sectionId": "ar-listening",
      "prompt": "Rekaman 1 · Kapan kereta dijadwalkan berangkat setelah perubahan?",
      "options": [
        "07.30",
        "08.00",
        "08.30"
      ],
      "correctIndex": 2,
      "explanation": "Naskah audio: كان القطار سيغادر في الثامنة، لكن بسبب الضباب تأخّر نصف ساعة. يُرجى من المسافرين الانتظار في القاعة حتى يسمعوا النداء.\nArti: Kereta semula akan berangkat pukul delapan, tetapi tertunda setengah jam karena kabut. Penumpang diminta menunggu di ruang tunggu sampai mendengar panggilan.\n\nPembahasan: تأخّر berarti mundur. Tambahkan نصف ساعة (30 menit) ke pukul delapan."
    },
    {
      "id": "ar3-2",
      "sectionId": "ar-listening",
      "prompt": "Rekaman 1 · Apa penyebab perubahan?",
      "options": [
        "Kerusakan mesin",
        "Kabut",
        "Hujan"
      ],
      "correctIndex": 1,
      "explanation": "Naskah audio: كان القطار سيغادر في الثامنة، لكن بسبب الضباب تأخّر نصف ساعة. يُرجى من المسافرين الانتظار في القاعة حتى يسمعوا النداء.\nArti: Kereta semula akan berangkat pukul delapan, tetapi tertunda setengah jam karena kabut. Penumpang diminta menunggu di ruang tunggu sampai mendengar panggilan.\n\nPembahasan: بسبب memperkenalkan sebab, yaitu الضباب (kabut)."
    },
    {
      "id": "ar3-3",
      "sectionId": "ar-listening",
      "prompt": "Rekaman 1 · أين ينتظر المسافرون؟",
      "options": [
        "داخل القطار",
        "على الرصيف",
        "في القاعة"
      ],
      "correctIndex": 2,
      "explanation": "Naskah audio: كان القطار سيغادر في الثامنة، لكن بسبب الضباب تأخّر نصف ساعة. يُرجى من المسافرين الانتظار في القاعة حتى يسمعوا النداء.\nArti: Kereta semula akan berangkat pukul delapan, tetapi tertunda setengah jam karena kabut. Penumpang diminta menunggu di ruang tunggu sampai mendengar panggilan.\n\nPembahasan: في القاعة berarti di ruang tunggu. الرصيف berarti peron."
    },
    {
      "id": "ar3-4",
      "sectionId": "ar-listening",
      "prompt": "Rekaman 1 · Kapan penumpang boleh berhenti menunggu?",
      "options": [
        "Saat mendengar panggilan",
        "Setelah membeli tiket",
        "Begitu kabut hilang"
      ],
      "correctIndex": 0,
      "explanation": "Naskah audio: كان القطار سيغادر في الثامنة، لكن بسبب الضباب تأخّر نصف ساعة. يُرجى من المسافرين الانتظار في القاعة حتى يسمعوا النداء.\nArti: Kereta semula akan berangkat pukul delapan, tetapi tertunda setengah jam karena kabut. Penumpang diminta menunggu di ruang tunggu sampai mendengar panggilan.\n\nPembahasan: حتى menandai batas waktu, yaitu saat panggilan terdengar."
    },
    {
      "id": "ar3-5",
      "sectionId": "ar-listening",
      "prompt": "Rekaman 2 · كيف كان المتحدث يذهب إلى العمل؟",
      "options": [
        "بالحافلة",
        "بالدراجة",
        "بالسيارة"
      ],
      "correctIndex": 2,
      "explanation": "Naskah audio: كنتُ أذهب إلى عملي بالسيارة، ومنذ شهر أركب الدراجة إلا إذا أمطرت. الرحلة أطول بعشر دقائق، لكنني أوفّر المال وأشعر بنشاط.\nArti: Dulu saya naik mobil ke tempat kerja. Sejak sebulan lalu saya bersepeda kecuali jika hujan. Perjalanan bertambah sepuluh menit, tetapi saya menghemat uang dan merasa bugar.\n\nPembahasan: كنت أذهب menunjukkan kebiasaan dahulu, sebelum beralih ke sepeda."
    },
    {
      "id": "ar3-6",
      "sectionId": "ar-listening",
      "prompt": "Rekaman 2 · Kapan kebiasaan barunya tidak berlaku?",
      "options": [
        "Pada hari Jumat",
        "Ketika hujan",
        "Ketika terlambat"
      ],
      "correctIndex": 1,
      "explanation": "Naskah audio: كنتُ أذهب إلى عملي بالسيارة، ومنذ شهر أركب الدراجة إلا إذا أمطرت. الرحلة أطول بعشر دقائق، لكنني أوفّر المال وأشعر بنشاط.\nArti: Dulu saya naik mobil ke tempat kerja. Sejak sebulan lalu saya bersepeda kecuali jika hujan. Perjalanan bertambah sepuluh menit, tetapi saya menghemat uang dan merasa bugar.\n\nPembahasan: إلا إذا berarti kecuali jika, diikuti أمطرت (turun hujan)."
    },
    {
      "id": "ar3-7",
      "sectionId": "ar-listening",
      "prompt": "Rekaman 2 · Apa arti sepuluh menit di sini?",
      "options": [
        "Waktu yang dihemat",
        "Tambahan waktu tempuh",
        "Total perjalanan"
      ],
      "correctIndex": 1,
      "explanation": "Naskah audio: كنتُ أذهب إلى عملي بالسيارة، ومنذ شهر أركب الدراجة إلا إذا أمطرت. الرحلة أطول بعشر دقائق، لكنني أوفّر المال وأشعر بنشاط.\nArti: Dulu saya naik mobil ke tempat kerja. Sejak sebulan lalu saya bersepeda kecuali jika hujan. Perjalanan bertambah sepuluh menit, tetapi saya menghemat uang dan merasa bugar.\n\nPembahasan: أطول بعشر دقائق menyatakan selisih durasi, bukan waktu keseluruhan."
    },
    {
      "id": "ar3-8",
      "sectionId": "ar-listening",
      "prompt": "Rekaman 2 · ما فائدة التغيير؟",
      "options": [
        "الوصول أسرع",
        "توفير المال والشعور بالنشاط",
        "تجنّب المطر"
      ],
      "correctIndex": 1,
      "explanation": "Naskah audio: كنتُ أذهب إلى عملي بالسيارة، ومنذ شهر أركب الدراجة إلا إذا أمطرت. الرحلة أطول بعشر دقائق، لكنني أوفّر المال وأشعر بنشاط.\nArti: Dulu saya naik mobil ke tempat kerja. Sejak sebulan lalu saya bersepeda kecuali jika hujan. Perjalanan bertambah sepuluh menit, tetapi saya menghemat uang dan merasa bugar.\n\nPembahasan: Setelah لكنّ pembicara menyebut penghematan dan kebugaran sebagai dua manfaat."
    },
    {
      "id": "ar3-9",
      "sectionId": "ar-listening",
      "prompt": "Rekaman 3 · ماذا طلبت مريم؟",
      "options": [
        "تمديد الاستعارة",
        "شراء كتاب",
        "تغيير المكتبة"
      ],
      "correctIndex": 0,
      "explanation": "Naskah audio: أعادت مريم كتابين إلى المكتبة، وطلبت تمديد استعارة الكتاب الثالث أسبوعًا. رفض الموظف طلبها لأنّ طالبًا آخر حجزه، فاضطرّت إلى إعادته في اليوم نفسه.\nArti: Maryam mengembalikan dua buku dan meminta perpanjangan seminggu untuk buku ketiga. Petugas menolak karena siswa lain telah memesannya. Ia terpaksa mengembalikannya hari itu juga.\n\nPembahasan: تمديد memperpanjang masa peminjaman, berbeda dari membeli buku."
    },
    {
      "id": "ar3-10",
      "sectionId": "ar-listening",
      "prompt": "Rekaman 3 · Berapa lama perpanjangan yang diminta?",
      "options": [
        "Dua minggu",
        "Tiga hari",
        "Satu minggu"
      ],
      "correctIndex": 2,
      "explanation": "Naskah audio: أعادت مريم كتابين إلى المكتبة، وطلبت تمديد استعارة الكتاب الثالث أسبوعًا. رفض الموظف طلبها لأنّ طالبًا آخر حجزه، فاضطرّت إلى إعادته في اليوم نفسه.\nArti: Maryam mengembalikan dua buku dan meminta perpanjangan seminggu untuk buku ketiga. Petugas menolak karena siswa lain telah memesannya. Ia terpaksa mengembalikannya hari itu juga.\n\nPembahasan: أسبوعًا menyatakan durasi yang diminta, bukan yang disetujui."
    },
    {
      "id": "ar3-11",
      "sectionId": "ar-listening",
      "prompt": "Rekaman 3 · Mengapa petugas menolak?",
      "options": [
        "Maryam belum membayar",
        "Buku sudah dipesan",
        "Perpustakaan tutup"
      ],
      "correctIndex": 1,
      "explanation": "Naskah audio: أعادت مريم كتابين إلى المكتبة، وطلبت تمديد استعارة الكتاب الثالث أسبوعًا. رفض الموظف طلبها لأنّ طالبًا آخر حجزه، فاضطرّت إلى إعادته في اليوم نفسه.\nArti: Maryam mengembalikan dua buku dan meminta perpanjangan seminggu untuk buku ketiga. Petugas menolak karena siswa lain telah memesannya. Ia terpaksa mengembalikannya hari itu juga.\n\nPembahasan: حجزه berarti ia memesannya. Akhiran ـه merujuk pada buku ketiga."
    },
    {
      "id": "ar3-12",
      "sectionId": "ar-listening",
      "prompt": "Rekaman 3 · كم كتابًا أعادت في ذلك اليوم؟",
      "options": [
        "ثلاثة كتب",
        "كتابين فقط",
        "كتابًا واحدًا"
      ],
      "correctIndex": 0,
      "explanation": "Naskah audio: أعادت مريم كتابين إلى المكتبة، وطلبت تمديد استعارة الكتاب الثالث أسبوعًا. رفض الموظف طلبها لأنّ طالبًا آخر حجزه، فاضطرّت إلى إعادته في اليوم نفسه.\nArti: Maryam mengembalikan dua buku dan meminta perpanjangan seminggu untuk buku ketiga. Petugas menolak karena siswa lain telah memesannya. Ia terpaksa mengembalikannya hari itu juga.\n\nPembahasan: Dua buku dikembalikan lebih dulu dan buku ketiga menyusul pada hari yang sama."
    },
    {
      "id": "ar3-13",
      "sectionId": "ar-listening",
      "prompt": "Rekaman 4 · متى سيُعقد الاجتماع؟",
      "options": [
        "صباح الخميس",
        "صباح الأحد",
        "مساء السبت"
      ],
      "correctIndex": 1,
      "explanation": "Naskah audio: نُقِلَ اجتماع الخميس إلى صباح الأحد، وسيُعقد عبر الإنترنت بدلًا من مقرّ الشركة. على كلّ موظف إرسال تقريره قبل مساء السبت ليتمكّن المدير من مراجعته.\nArti: Rapat Kamis dipindah ke Minggu pagi dan diadakan secara daring sebagai pengganti rapat di kantor. Setiap pegawai harus mengirim laporan sebelum Sabtu malam agar direktur dapat meninjaunya.\n\nPembahasan: إلى menunjukkan jadwal baru. Kamis adalah jadwal semula."
    },
    {
      "id": "ar3-14",
      "sectionId": "ar-listening",
      "prompt": "Rekaman 4 · Bagaimana peserta mengikuti rapat?",
      "options": [
        "Di kantor pusat",
        "Di rumah direktur",
        "Secara daring"
      ],
      "correctIndex": 2,
      "explanation": "Naskah audio: نُقِلَ اجتماع الخميس إلى صباح الأحد، وسيُعقد عبر الإنترنت بدلًا من مقرّ الشركة. على كلّ موظف إرسال تقريره قبل مساء السبت ليتمكّن المدير من مراجعته.\nArti: Rapat Kamis dipindah ke Minggu pagi dan diadakan secara daring sebagai pengganti rapat di kantor. Setiap pegawai harus mengirim laporan sebelum Sabtu malam agar direktur dapat meninjaunya.\n\nPembahasan: عبر الإنترنت berarti melalui internet. بدلًا من memperkenalkan tempat yang digantikan."
    },
    {
      "id": "ar3-15",
      "sectionId": "ar-listening",
      "prompt": "Rekaman 4 · Kapan laporan harus dikirim?",
      "options": [
        "Sesudah Minggu pagi",
        "Sebelum Sabtu malam",
        "Saat rapat"
      ],
      "correctIndex": 1,
      "explanation": "Naskah audio: نُقِلَ اجتماع الخميس إلى صباح الأحد، وسيُعقد عبر الإنترنت بدلًا من مقرّ الشركة. على كلّ موظف إرسال تقريره قبل مساء السبت ليتمكّن المدير من مراجعته.\nArti: Rapat Kamis dipindah ke Minggu pagi dan diadakan secara daring sebagai pengganti rapat di kantor. Setiap pegawai harus mengirim laporan sebelum Sabtu malam agar direktur dapat meninjaunya.\n\nPembahasan: قبل berarti sebelum. Tenggat laporan mendahului rapat."
    },
    {
      "id": "ar3-16",
      "sectionId": "ar-listening",
      "prompt": "Rekaman 4 · لماذا تُرسَل التقارير مبكرًا؟",
      "options": [
        "لتأجيل الاجتماع",
        "لتحديد المكان",
        "ليراجعها المدير"
      ],
      "correctIndex": 2,
      "explanation": "Naskah audio: نُقِلَ اجتماع الخميس إلى صباح الأحد، وسيُعقد عبر الإنترنت بدلًا من مقرّ الشركة. على كلّ موظف إرسال تقريره قبل مساء السبت ليتمكّن المدير من مراجعته.\nArti: Rapat Kamis dipindah ke Minggu pagi dan diadakan secara daring sebagai pengganti rapat di kantor. Setiap pegawai harus mengirim laporan sebelum Sabtu malam agar direktur dapat meninjaunya.\n\nPembahasan: Huruf لِ pada ليتمكّن menyatakan tujuan agar direktur sempat meninjau laporan."
    },
    {
      "id": "ar3-17",
      "sectionId": "ar-listening",
      "prompt": "Rekaman 5 · Apa masalah awal warga?",
      "options": [
        "Tidak ada tempat bermain yang aman",
        "Pohon terlalu banyak",
        "Jalan ditutup"
      ],
      "correctIndex": 0,
      "explanation": "Naskah audio: لم يكن في الحيّ مكان آمن للعب، فحوّل السكان أرضًا مهجورة إلى حديقة. تبرّعت البلدية بالأشجار، وتولّى الشباب زراعتها. ومنذ افتتاح الحديقة قلّ لعب الأطفال في الشارع.\nArti: Di lingkungan itu tidak ada tempat bermain yang aman. Warga mengubah lahan telantar menjadi taman. Pemerintah kota menyumbang pohon dan para pemuda menanamnya. Sejak taman dibuka, anak-anak lebih jarang bermain di jalan.\n\nPembahasan: لم يكن meniadakan keberadaan tempat aman pada masa lalu."
    },
    {
      "id": "ar3-18",
      "sectionId": "ar-listening",
      "prompt": "Rekaman 5 · ماذا قدّمت البلدية؟",
      "options": [
        "المال",
        "الأرض",
        "الأشجار"
      ],
      "correctIndex": 2,
      "explanation": "Naskah audio: لم يكن في الحيّ مكان آمن للعب، فحوّل السكان أرضًا مهجورة إلى حديقة. تبرّعت البلدية بالأشجار، وتولّى الشباب زراعتها. ومنذ افتتاح الحديقة قلّ لعب الأطفال في الشارع.\nArti: Di lingkungan itu tidak ada tempat bermain yang aman. Warga mengubah lahan telantar menjadi taman. Pemerintah kota menyumbang pohon dan para pemuda menanamnya. Sejak taman dibuka, anak-anak lebih jarang bermain di jalan.\n\nPembahasan: تبرّعت بـ berarti menyumbangkan. Objeknya adalah pepohonan."
    },
    {
      "id": "ar3-19",
      "sectionId": "ar-listening",
      "prompt": "Rekaman 5 · Siapa yang menanam pohon?",
      "options": [
        "Para pemuda",
        "Anak-anak",
        "Petugas kota"
      ],
      "correctIndex": 0,
      "explanation": "Naskah audio: لم يكن في الحيّ مكان آمن للعب، فحوّل السكان أرضًا مهجورة إلى حديقة. تبرّعت البلدية بالأشجار، وتولّى الشباب زراعتها. ومنذ افتتاح الحديقة قلّ لعب الأطفال في الشارع.\nArti: Di lingkungan itu tidak ada tempat bermain yang aman. Warga mengubah lahan telantar menjadi taman. Pemerintah kota menyumbang pohon dan para pemuda menanamnya. Sejak taman dibuka, anak-anak lebih jarang bermain di jalan.\n\nPembahasan: تولّى الشباب berarti para pemuda mengambil tanggung jawab. ـها pada زراعتها menunjuk pepohonan."
    },
    {
      "id": "ar3-20",
      "sectionId": "ar-listening",
      "prompt": "Rekaman 5 · ما نتيجة المشروع؟",
      "options": [
        "توقّف اللعب تمامًا",
        "قلّ اللعب في الشارع",
        "زاد اللعب في الشارع"
      ],
      "correctIndex": 1,
      "explanation": "Naskah audio: لم يكن في الحيّ مكان آمن للعب، فحوّل السكان أرضًا مهجورة إلى حديقة. تبرّعت البلدية بالأشجار، وتولّى الشباب زراعتها. ومنذ افتتاح الحديقة قلّ لعب الأطفال في الشارع.\nArti: Di lingkungan itu tidak ada tempat bermain yang aman. Warga mengubah lahan telantar menjadi taman. Pemerintah kota menyumbang pohon dan para pemuda menanamnya. Sejak taman dibuka, anak-anak lebih jarang bermain di jalan.\n\nPembahasan: قلّ berarti berkurang. Kata itu tidak berarti kegiatan berhenti sepenuhnya."
    },
    {
      "id": "ar3-21",
      "sectionId": "ar-reading",
      "prompt": "رغم أن المتجر الجديد أقرب إلى بيتي، ما زلت أشتري الخضار من السوق القديم، فأسعاره أقلّ وبضاعته طازجة. ولا أزور المتجر الجديد إلا عند إغلاق السوق.\nما ميزة المتجر الجديد؟",
      "options": [
        "رخص الخضار",
        "قربه من البيت",
        "تنوع البضاعة"
      ],
      "correctIndex": 1,
      "explanation": "Arti: Walau toko baru lebih dekat ke rumah, saya masih membeli sayuran di pasar lama karena lebih murah dan segar. Saya hanya ke toko baru jika pasar tutup.\n\nPembahasan: أقرب adalah bentuk perbandingan dari قريب, dekat."
    },
    {
      "id": "ar3-22",
      "sectionId": "ar-reading",
      "prompt": "رغم أن المتجر الجديد أقرب إلى بيتي، ما زلت أشتري الخضار من السوق القديم، فأسعاره أقلّ وبضاعته طازجة. ولا أزور المتجر الجديد إلا عند إغلاق السوق.\nMengapa penulis tetap ke pasar lama?",
      "options": [
        "Harga dan kesegaran",
        "Jam buka lebih panjang",
        "Tempat parkir"
      ],
      "correctIndex": 0,
      "explanation": "Arti: Walau toko baru lebih dekat ke rumah, saya masih membeli sayuran di pasar lama karena lebih murah dan segar. Saya hanya ke toko baru jika pasar tutup.\n\nPembahasan: أسعاره أقلّ dan بضاعته طازجة memberi dua alasan yang berbeda."
    },
    {
      "id": "ar3-23",
      "sectionId": "ar-reading",
      "prompt": "رغم أن المتجر الجديد أقرب إلى بيتي، ما زلت أشتري الخضار من السوق القديم، فأسعاره أقلّ وبضاعته طازجة. ولا أزور المتجر الجديد إلا عند إغلاق السوق.\nApa fungsi رغم أن؟",
      "options": [
        "Menjelaskan tujuan",
        "Menyatakan konsesi",
        "Mengurutkan waktu"
      ],
      "correctIndex": 1,
      "explanation": "Arti: Walau toko baru lebih dekat ke rumah, saya masih membeli sayuran di pasar lama karena lebih murah dan segar. Saya hanya ke toko baru jika pasar tutup.\n\nPembahasan: Meski toko lebih dekat, pilihan penulis justru pasar lama. رغم أن berarti walaupun."
    },
    {
      "id": "ar3-24",
      "sectionId": "ar-reading",
      "prompt": "رغم أن المتجر الجديد أقرب إلى بيتي، ما زلت أشتري الخضار من السوق القديم، فأسعاره أقلّ وبضاعته طازجة. ولا أزور المتجر الجديد إلا عند إغلاق السوق.\nمتى يذهب الكاتب إلى المتجر الجديد؟",
      "options": [
        "عندما يكون السوق مغلقًا",
        "كل صباح",
        "عندما ترتفع الأسعار"
      ],
      "correctIndex": 0,
      "explanation": "Arti: Walau toko baru lebih dekat ke rumah, saya masih membeli sayuran di pasar lama karena lebih murah dan segar. Saya hanya ke toko baru jika pasar tutup.\n\nPembahasan: Pola لا ... إلا membatasi kunjungan hanya ketika pasar tutup."
    },
    {
      "id": "ar3-25",
      "sectionId": "ar-reading",
      "prompt": "أعلنت الجامعة أن المنحة تشمل رسوم الدراسة دون السكن. ويُشترط أن يقدّم الطالب طلبه إلكترونيًا في موعد أقصاه الخامس عشر من مايو. ولن تُقبل الطلبات الناقصة.\nأيّ نفقة يدفعها الطالب بنفسه؟",
      "options": [
        "رسوم الدراسة والسكن معًا",
        "رسوم الدراسة",
        "تكاليف السكن"
      ],
      "correctIndex": 2,
      "explanation": "Arti: Universitas mengumumkan beasiswa mencakup biaya kuliah tanpa tempat tinggal. Mahasiswa wajib mendaftar secara daring paling lambat 15 Mei. Berkas tidak lengkap akan ditolak.\n\nPembahasan: دون السكن mengecualikan tempat tinggal dari biaya yang ditanggung."
    },
    {
      "id": "ar3-26",
      "sectionId": "ar-reading",
      "prompt": "أعلنت الجامعة أن المنحة تشمل رسوم الدراسة دون السكن. ويُشترط أن يقدّم الطالب طلبه إلكترونيًا في موعد أقصاه الخامس عشر من مايو. ولن تُقبل الطلبات الناقصة.\nBerkas lengkap dikirim daring tanggal 15 Mei. Apakah tepat waktu?",
      "options": [
        "Tidak, harus lewat pos",
        "Tidak, batasnya tanggal 14",
        "Ya, tepat pada batas akhir"
      ],
      "correctIndex": 2,
      "explanation": "Arti: Universitas mengumumkan beasiswa mencakup biaya kuliah tanpa tempat tinggal. Mahasiswa wajib mendaftar secara daring paling lambat 15 Mei. Berkas tidak lengkap akan ditolak.\n\nPembahasan: أقصاه berarti paling lambat sehingga tanggal 15 masih termasuk."
    },
    {
      "id": "ar3-27",
      "sectionId": "ar-reading",
      "prompt": "أعلنت الجامعة أن المنحة تشمل رسوم الدراسة دون السكن. ويُشترط أن يقدّم الطالب طلبه إلكترونيًا في موعد أقصاه الخامس عشر من مايو. ولن تُقبل الطلبات الناقصة.\nما مصير الطلب الناقص ولو وصل مبكرًا؟",
      "options": [
        "سيُقبل فورًا",
        "لن يُقبل",
        "سيُقبل بعد مايو"
      ],
      "correctIndex": 1,
      "explanation": "Arti: Universitas mengumumkan beasiswa mencakup biaya kuliah tanpa tempat tinggal. Mahasiswa wajib mendaftar secara daring paling lambat 15 Mei. Berkas tidak lengkap akan ditolak.\n\nPembahasan: لن meniadakan penerimaan di masa depan. Pengiriman awal tidak menggantikan kelengkapan."
    },
    {
      "id": "ar3-28",
      "sectionId": "ar-reading",
      "prompt": "أعلنت الجامعة أن المنحة تشمل رسوم الدراسة دون السكن. ويُشترط أن يقدّم الطالب طلبه إلكترونيًا في موعد أقصاه الخامس عشر من مايو. ولن تُقبل الطلبات الناقصة.\nManakah bentuk aktif dari لن تُقبل الطلبات الناقصة؟",
      "options": [
        "لم تقبل الجامعة الطلبات الناقصة",
        "ستقبل الجامعة الطلبات الناقصة",
        "لن تقبل الجامعة الطلبات الناقصة"
      ],
      "correctIndex": 2,
      "explanation": "Arti: Universitas mengumumkan beasiswa mencakup biaya kuliah tanpa tempat tinggal. Mahasiswa wajib mendaftar secara daring paling lambat 15 Mei. Berkas tidak lengkap akan ditolak.\n\nPembahasan: Bentuk aktif menyebut الجامعة sebagai pelaku serta mempertahankan negasi masa depan لن."
    },
    {
      "id": "ar3-29",
      "sectionId": "ar-reading",
      "prompt": "لو علمتُ أن الطريق مغلق لسلكتُ طريقًا آخر. وصلتُ بعد بدء العرض بربع ساعة، ومع ذلك سمح لي الحارس بالدخول بشرط أن أجلس في الخلف.\nApa yang tersirat dari kalimat pertama?",
      "options": [
        "Penulis mengetahui penutupan sejak pagi",
        "Penulis sebelumnya tidak tahu jalan ditutup",
        "Penulis sengaja mengambil jalan lain"
      ],
      "correctIndex": 1,
      "explanation": "Arti: Seandainya tahu jalannya ditutup, saya akan mengambil jalan lain. Saya tiba seperempat jam setelah pertunjukan dimulai. Meski begitu, penjaga mengizinkan saya masuk asalkan duduk di belakang.\n\nPembahasan: لو diikuti jawaban bersisipan لَـ menggambarkan keadaan lampau yang tidak terjadi."
    },
    {
      "id": "ar3-30",
      "sectionId": "ar-reading",
      "prompt": "لو علمتُ أن الطريق مغلق لسلكتُ طريقًا آخر. وصلتُ بعد بدء العرض بربع ساعة، ومع ذلك سمح لي الحارس بالدخول بشرط أن أجلس في الخلف.\nبدأ العرض في السابعة. متى وصل الكاتب؟",
      "options": [
        "السابعة والنصف",
        "السابعة إلا ربعًا",
        "السابعة والربع"
      ],
      "correctIndex": 2,
      "explanation": "Arti: Seandainya tahu jalannya ditutup, saya akan mengambil jalan lain. Saya tiba seperempat jam setelah pertunjukan dimulai. Meski begitu, penjaga mengizinkan saya masuk asalkan duduk di belakang.\n\nPembahasan: بعد berarti sesudah dan ربع ساعة berarti 15 menit."
    },
    {
      "id": "ar3-31",
      "sectionId": "ar-reading",
      "prompt": "لو علمتُ أن الطريق مغلق لسلكتُ طريقًا آخر. وصلتُ بعد بدء العرض بربع ساعة، ومع ذلك سمح لي الحارس بالدخول بشرط أن أجلس في الخلف.\nApa hubungan yang ditandai مع ذلك؟",
      "options": [
        "Sebab penutupan",
        "Tujuan perjalanan",
        "Hasil yang bertentangan dengan dugaan"
      ],
      "correctIndex": 2,
      "explanation": "Arti: Seandainya tahu jalannya ditutup, saya akan mengambil jalan lain. Saya tiba seperempat jam setelah pertunjukan dimulai. Meski begitu, penjaga mengizinkan saya masuk asalkan duduk di belakang.\n\nPembahasan: Meskipun terlambat, penulis tetap diizinkan masuk. مع ذلك berarti meski demikian."
    },
    {
      "id": "ar3-32",
      "sectionId": "ar-reading",
      "prompt": "لو علمتُ أن الطريق مغلق لسلكتُ طريقًا آخر. وصلتُ بعد بدء العرض بربع ساعة، ومع ذلك سمح لي الحارس بالدخول بشرط أن أجلس في الخلف.\nما شرط الدخول؟",
      "options": [
        "الانتظار خارجًا",
        "الجلوس في الخلف",
        "شراء تذكرة أخرى"
      ],
      "correctIndex": 1,
      "explanation": "Arti: Seandainya tahu jalannya ditutup, saya akan mengambil jalan lain. Saya tiba seperempat jam setelah pertunjukan dimulai. Meski begitu, penjaga mengizinkan saya masuk asalkan duduk di belakang.\n\nPembahasan: بشرط أن memperkenalkan syarat, yaitu duduk di bagian belakang."
    },
    {
      "id": "ar3-33",
      "sectionId": "ar-reading",
      "prompt": "قرّرت المدرسة تقليل استعمال الورق، فأصبح المعلّمون يرسلون الواجبات عبر منصة رقمية. أمّا الطلاب الذين لا يتوفر لديهم الإنترنت فيمكنهم الحصول على نسخ مطبوعة من الإدارة.\nما الهدف الأساسي من القرار؟",
      "options": [
        "إلغاء الواجبات",
        "منع الطباعة تمامًا",
        "تقليل استخدام الورق"
      ],
      "correctIndex": 2,
      "explanation": "Arti: Sekolah memutuskan mengurangi penggunaan kertas. Guru mulai mengirim tugas melalui platform digital. Siswa tanpa internet dapat memperoleh salinan cetak dari bagian administrasi.\n\nPembahasan: تقليل berarti mengurangi. Opsi cetak masih tersedia sehingga tidak ada larangan total."
    },
    {
      "id": "ar3-34",
      "sectionId": "ar-reading",
      "prompt": "قرّرت المدرسة تقليل استعمال الورق، فأصبح المعلّمون يرسلون الواجبات عبر منصة رقمية. أمّا الطلاب الذين لا يتوفر لديهم الإنترنت فيمكنهم الحصول على نسخ مطبوعة من الإدارة.\nKepada siapa الذين merujuk?",
      "options": [
        "الطلاب",
        "المعلّمون",
        "الإدارة"
      ],
      "correctIndex": 0,
      "explanation": "Arti: Sekolah memutuskan mengurangi penggunaan kertas. Guru mulai mengirim tugas melalui platform digital. Siswa tanpa internet dapat memperoleh salinan cetak dari bagian administrasi.\n\nPembahasan: Kata sambung relatif الذين menerangkan nomina tepat sebelumnya, الطلاب."
    },
    {
      "id": "ar3-35",
      "sectionId": "ar-reading",
      "prompt": "قرّرت المدرسة تقليل استعمال الورق، فأصبح المعلّمون يرسلون الواجبات عبر منصة رقمية. أمّا الطلاب الذين لا يتوفر لديهم الإنترنت فيمكنهم الحصول على نسخ مطبوعة من الإدارة.\nمن أين يحصل الطالب غير المتصل بالإنترنت على الواجب؟",
      "options": [
        "من المكتبة",
        "من زميله",
        "من الإدارة"
      ],
      "correctIndex": 2,
      "explanation": "Arti: Sekolah memutuskan mengurangi penggunaan kertas. Guru mulai mengirim tugas melalui platform digital. Siswa tanpa internet dapat memperoleh salinan cetak dari bagian administrasi.\n\nPembahasan: من الإدارة menyebut sumber salinan cetak bagi siswa tanpa internet."
    },
    {
      "id": "ar3-36",
      "sectionId": "ar-reading",
      "prompt": "قرّرت المدرسة تقليل استعمال الورق، فأصبح المعلّمون يرسلون الواجبات عبر منصة رقمية. أمّا الطلاب الذين لا يتوفر لديهم الإنترنت فيمكنهم الحصول على نسخ مطبوعة من الإدارة.\nApa makna أصبح المعلّمون يرسلون dalam konteks ini?",
      "options": [
        "Guru berhenti mengirim",
        "Guru mulai menggunakan cara pengiriman baru",
        "Guru hanya mengirim saat pagi"
      ],
      "correctIndex": 1,
      "explanation": "Arti: Sekolah memutuskan mengurangi penggunaan kertas. Guru mulai mengirim tugas melalui platform digital. Siswa tanpa internet dapat memperoleh salinan cetak dari bagian administrasi.\n\nPembahasan: أصبح diikuti verba kini menyatakan perubahan kebiasaan setelah keputusan sekolah."
    },
    {
      "id": "ar3-37",
      "sectionId": "ar-reading",
      "prompt": "قرأ سامر عشرين صفحة كلّ يوم لمدة خمسة أيام، ثم خفّض العدد إلى النصف استعدادًا للامتحان. وبعد يومين من ذلك أنهى الكتاب الذي بدأ قراءته في أول هذه المدة.\nكم صفحة قرأ سامر في الأيام الخمسة الأولى؟",
      "options": [
        "خمسين صفحة",
        "عشرين صفحة",
        "مئة صفحة"
      ],
      "correctIndex": 2,
      "explanation": "Arti: Samir membaca dua puluh halaman per hari selama lima hari, lalu menguranginya menjadi setengah untuk persiapan ujian. Dua hari kemudian ia menamatkan buku yang dimulai pada awal periode itu.\n\nPembahasan: كل يوم berarti setiap hari. Dua puluh halaman dikali lima menghasilkan seratus."
    },
    {
      "id": "ar3-38",
      "sectionId": "ar-reading",
      "prompt": "قرأ سامر عشرين صفحة كلّ يوم لمدة خمسة أيام، ثم خفّض العدد إلى النصف استعدادًا للامتحان. وبعد يومين من ذلك أنهى الكتاب الذي بدأ قراءته في أول هذه المدة.\nMengapa jumlah halaman dikurangi?",
      "options": [
        "Karena buku hilang",
        "Karena ujian dibatalkan",
        "Untuk mempersiapkan ujian"
      ],
      "correctIndex": 2,
      "explanation": "Arti: Samir membaca dua puluh halaman per hari selama lima hari, lalu menguranginya menjadi setengah untuk persiapan ujian. Dua hari kemudian ia menamatkan buku yang dimulai pada awal periode itu.\n\nPembahasan: استعدادًا للامتحان menjelaskan tujuan pengurangan."
    },
    {
      "id": "ar3-39",
      "sectionId": "ar-reading",
      "prompt": "قرأ سامر عشرين صفحة كلّ يوم لمدة خمسة أيام، ثم خفّض العدد إلى النصف استعدادًا للامتحان. وبعد يومين من ذلك أنهى الكتاب الذي بدأ قراءته في أول هذه المدة.\nكم صفحة قرأ في اليوم السادس؟",
      "options": [
        "خمس صفحات",
        "عشر صفحات",
        "عشرين صفحة"
      ],
      "correctIndex": 1,
      "explanation": "Arti: Samir membaca dua puluh halaman per hari selama lima hari, lalu menguranginya menjadi setengah untuk persiapan ujian. Dua hari kemudian ia menamatkan buku yang dimulai pada awal periode itu.\n\nPembahasan: النصف adalah separuh dari target harian sebelumnya, yaitu 10 halaman."
    },
    {
      "id": "ar3-40",
      "sectionId": "ar-reading",
      "prompt": "قرأ سامر عشرين صفحة كلّ يوم لمدة خمسة أيام، ثم خفّض العدد إلى النصف استعدادًا للامتحان. وبعد يومين من ذلك أنهى الكتاب الذي بدأ قراءته في أول هذه المدة.\nBerapa halaman buku yang ia tamatkan?",
      "options": [
        "140",
        "120",
        "110"
      ],
      "correctIndex": 1,
      "explanation": "Arti: Samir membaca dua puluh halaman per hari selama lima hari, lalu menguranginya menjadi setengah untuk persiapan ujian. Dua hari kemudian ia menamatkan buku yang dimulai pada awal periode itu.\n\nPembahasan: Lima hari pertama menghasilkan 100 halaman, lalu dua hari masing-masing 10 halaman menambah 20."
    },
    {
      "id": "ar3-w1",
      "sectionId": "ar-writing",
      "answerType": "text",
      "prompt": "Ubah ke bentuk negatif dengan لم tanpa mengubah subjek.\nوصل المسافرون",
      "acceptedAnswers": [
        "لم يصل المسافرون"
      ],
      "options": [],
      "correctIndex": -1,
      "explanation": "Setelah لم gunakan bentuk kini majzum. Karena verba mendahului subjek jamak, bentuknya tunggal يصل."
    },
    {
      "id": "ar3-w2",
      "sectionId": "ar-writing",
      "answerType": "text",
      "prompt": "Nyatakan dengan لن bahwa kedua pelajar itu tidak akan bepergian. Awali dengan subjek.\nالطالبان يسافران غدًا",
      "acceptedAnswers": [
        "الطالبان لن يسافرا غدا"
      ],
      "options": [],
      "correctIndex": -1,
      "explanation": "لن menashabkan verba ganda sehingga ن terakhir pada يسافران hilang."
    },
    {
      "id": "ar3-w3",
      "sectionId": "ar-writing",
      "answerType": "text",
      "prompt": "Ganti الطالب dengan bentuk jamak maskulin dan sesuaikan predikat.\nكان الطالب مستعدًا",
      "acceptedAnswers": [
        "كان الطلاب مستعدين"
      ],
      "options": [],
      "correctIndex": -1,
      "explanation": "Subjek كان berbentuk nominatif dan predikat jamak maskulin memakai akhiran ـين."
    },
    {
      "id": "ar3-w4",
      "sectionId": "ar-writing",
      "answerType": "text",
      "prompt": "Masukkan إنّ di awal kalimat dan sesuaikan bentuk ganda.\nالمهندسان حاضران",
      "acceptedAnswers": [
        "إن المهندسين حاضران"
      ],
      "options": [],
      "correctIndex": -1,
      "explanation": "Isim إنّ menjadi mansub dengan ـين, sedangkan predikat tetap marfu dengan ـان."
    },
    {
      "id": "ar3-w5",
      "sectionId": "ar-writing",
      "answerType": "text",
      "prompt": "Gabungkan dengan التي tanpa mengulang kata المدرسة. Awali dengan زرت.\nزرت المدرسة / بُنيت المدرسة العام الماضي",
      "acceptedAnswers": [
        "زرت المدرسة التي بنيت العام الماضي"
      ],
      "options": [],
      "correctIndex": -1,
      "explanation": "التي menghubungkan المدرسة yang feminin tunggal dengan klausa pasif بُنيت."
    },
    {
      "id": "ar3-w6",
      "sectionId": "ar-writing",
      "answerType": "text",
      "prompt": "Ubah kalimat menjadi pasif tanpa menyebut pelaku. Gunakan verba di awal.\nكتب المدير التقرير",
      "acceptedAnswers": [
        "كُتِبَ التقرير"
      ],
      "options": [],
      "correctIndex": -1,
      "explanation": "Pola pasif lampau كُتِبَ diikuti التقرير sebagai pengganti pelaku. Sistem hanya memeriksa huruf dasar."
    },
    {
      "id": "ar3-w7",
      "sectionId": "ar-writing",
      "answerType": "text",
      "prompt": "Susun semua unsur. Awali dengan إذا.\nفسنؤجل الرحلة / غدًا / إذا / أمطرت السماء",
      "acceptedAnswers": [
        "إذا أمطرت السماء غدا فسنؤجل الرحلة",
        "إذا أمطرت السماء فسنؤجل الرحلة غدا"
      ],
      "options": [],
      "correctIndex": -1,
      "explanation": "إذا memperkenalkan syarat. Jawaban yang diawali سـ dihubungkan dengan فـ."
    },
    {
      "id": "ar3-w8",
      "sectionId": "ar-writing",
      "answerType": "text",
      "prompt": "Susun semua unsur. Awali dengan رغم dan pertahankan urutan kedua klausa.\nوصلنا / رغم / في الموعد / ازدحام الطريق",
      "acceptedAnswers": [
        "رغم ازدحام الطريق وصلنا في الموعد"
      ],
      "options": [],
      "correctIndex": -1,
      "explanation": "رغم diikuti frasa nomina ازدحام الطريق. Klausa utama menyatakan kami tiba tepat waktu."
    },
    {
      "id": "ar3-w9",
      "sectionId": "ar-writing",
      "answerType": "text",
      "prompt": "Ganti المعلّم dengan kata ganti objek ـه yang melekat pada verba.\nشكر الطلاب المعلّم",
      "acceptedAnswers": [
        "شكره الطلاب"
      ],
      "options": [],
      "correctIndex": -1,
      "explanation": "Objek tunggal maskulin ـه melekat pada شكر. الطلاب tetap menjadi pelaku."
    },
    {
      "id": "ar3-w10",
      "sectionId": "ar-writing",
      "answerType": "text",
      "prompt": "Susun semua unsur menjadi perbandingan. Mulai dengan هذه المدينة.\nمن / أكثر / هذه المدينة / تلك المدينة / ازدحامًا",
      "acceptedAnswers": [
        "هذه المدينة أكثر ازدحاما من تلك المدينة"
      ],
      "options": [],
      "correctIndex": -1,
      "explanation": "Pola أكثر diikuti penjelas ازدحامًا dan من untuk memperkenalkan pembanding."
    }
  ]
};
