import type { Quiz } from "./catalog";
export const arabic5Practice: Quiz = {
  "id": "arabic-5-practice-a",
  "title": "Bahasa Arab Level 5 · Latihan Lengkap A",
  "description": "50 soal orisinal engeng. Mahir · Telaah argumen, bias, dan nuansa retorika bahasa Arab baku.",
  "language": "ar",
  "level": "advanced",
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
      "audio": "/materials/arabic5/listening-a.mp3"
    },
    {
      "id": "ar-reading",
      "groupId": "reading",
      "groupTitle": "Reading · القراءة",
      "title": "Reading · القراءة",
      "shortTitle": "Reading",
      "durationMinutes": 35,
      "questionCount": 20,
      "instructions": "Baca teks dan pilih jawaban terbaik berdasarkan konteks, hubungan antarkalimat, dan tata bahasa."
    },
    {
      "id": "ar-writing",
      "groupId": "writing",
      "groupTitle": "Writing · الكتابة",
      "title": "Writing · الكتابة",
      "shortTitle": "Writing",
      "durationMinutes": 30,
      "questionCount": 10,
      "instructions": "Tulis jawaban dengan huruf Arab menggunakan keyboard Arab. Harakat dan tanda baca boleh dihilangkan. Huruf hamzah, ة/ه, ي/ى, dan spasi antarkata tetap dibedakan. Jawaban dibandingkan dengan varian kunci terdaftar, bukan dinilai sebagai esai bebas."
    }
  ],
  "questions": [
    {
      "id": "ar5-1",
      "sectionId": "ar-listening",
      "prompt": "Rekaman 1 · ما الظاهرة التي تحتاج إلى تفسير بعد إطلاق التطبيق؟",
      "options": [
        "تضاعف الشكاوى المسجّلة",
        "انخفاض عدد المستخدمين",
        "تضاعف زمن الانتظار"
      ],
      "correctIndex": 0,
      "explanation": "Naskah audio: تضاعف عدد الشكاوى منذ إطلاق التطبيق. وقد يبدو ذلك دليلًا على تراجع الخدمة، غير أنّ تقديم الشكوى كان يتطلّب سابقًا حضورًا شخصيًّا.\nArti: Jumlah keluhan menjadi dua kali lipat sejak aplikasi diluncurkan. Ini mungkin tampak sebagai bukti penurunan layanan, tetapi dahulu pelapor harus datang langsung.\n\nPembahasan: تضاعف menyatakan jumlah laporan menjadi dua kali, bukan lamanya antrean."
    },
    {
      "id": "ar5-2",
      "sectionId": "ar-listening",
      "prompt": "Rekaman 1 · Mengapa kenaikan laporan belum membuktikan mutu turun?",
      "options": [
        "Hambatan pelaporan berubah",
        "Semua laporan palsu",
        "Pengguna aplikasi lebih sedikit"
      ],
      "correctIndex": 0,
      "explanation": "Naskah audio: تضاعف عدد الشكاوى منذ إطلاق التطبيق. وقد يبدو ذلك دليلًا على تراجع الخدمة، غير أنّ تقديم الشكوى كان يتطلّب سابقًا حضورًا شخصيًّا.\nArti: Jumlah keluhan menjadi dua kali lipat sejak aplikasi diluncurkan. Ini mungkin tampak sebagai bukti penurunan layanan, tetapi dahulu pelapor harus datang langsung.\n\nPembahasan: Keharusan hadir dahulu dapat menekan jumlah kasus yang dilaporkan."
    },
    {
      "id": "ar5-3",
      "sectionId": "ar-listening",
      "prompt": "Rekaman 1 · ما دلالة قد مع يبدو في هذا السياق؟",
      "options": [
        "الجزم بحصول التدهور",
        "التحفّظ على الاستنتاج",
        "تحديد زمن الإطلاق"
      ],
      "correctIndex": 1,
      "explanation": "Naskah audio: تضاعف عدد الشكاوى منذ إطلاق التطبيق. وقد يبدو ذلك دليلًا على تراجع الخدمة، غير أنّ تقديم الشكوى كان يتطلّب سابقًا حضورًا شخصيًّا.\nArti: Jumlah keluhan menjadi dua kali lipat sejak aplikasi diluncurkan. Ini mungkin tampak sebagai bukti penurunan layanan, tetapi dahulu pelapor harus datang langsung.\n\nPembahasan: قد يبدو memperkenalkan kesan sementara yang kemudian dibatasi oleh غير أنّ."
    },
    {
      "id": "ar5-4",
      "sectionId": "ar-listening",
      "prompt": "Rekaman 1 · Data tambahan mana yang paling membantu memisahkan perubahan mutu dari kemudahan pelaporan?",
      "options": [
        "Jumlah huruf dalam formulir baru",
        "Survei pengalaman dengan metode sama sebelum dan sesudah",
        "Warna ikon aplikasi"
      ],
      "correctIndex": 1,
      "explanation": "Naskah audio: تضاعف عدد الشكاوى منذ إطلاق التطبيق. وقد يبدو ذلك دليلًا على تراجع الخدمة، غير أنّ تقديم الشكوى كان يتطلّب سابقًا حضورًا شخصيًّا.\nArti: Jumlah keluhan menjadi dua kali lipat sejak aplikasi diluncurkan. Ini mungkin tampak sebagai bukti penurunan layanan, tetapi dahulu pelapor harus datang langsung.\n\nPembahasan: Pengukuran independen dengan metode tetap mengurangi pengaruh pergantian saluran keluhan."
    },
    {
      "id": "ar5-5",
      "sectionId": "ar-listening",
      "prompt": "Rekaman 2 · ما الافتراض الذي يجعل الصفقة تبدو رابحة؟",
      "options": [
        "مضاعفة ميزانية التدريب",
        "تجاهل ما عدا ثمن الأجهزة",
        "بيع الأجهزة المستعملة"
      ],
      "correctIndex": 1,
      "explanation": "Naskah audio: لو اقتصرنا على حساب ثمن الأجهزة لبدت الصفقة رابحة. وما إن أضفنا تكاليف الصيانة والتدريب حتى تجاوزت النفقات ما خُصّص للمشروع.\nArti: Jika hanya menghitung harga perangkat, transaksi akan tampak menguntungkan. Begitu biaya perawatan dan pelatihan ditambahkan, pengeluaran melampaui anggaran proyek.\n\nPembahasan: لو اقتصرنا membatasi hitungan hipotetis pada harga perangkat."
    },
    {
      "id": "ar5-6",
      "sectionId": "ar-listening",
      "prompt": "Rekaman 2 · Apa hubungan waktu dalam ما إن ... حتى pada laporan biaya?",
      "options": [
        "Proses berlangsung tanpa akhir",
        "Kedua biaya tak pernah dihitung",
        "Dampak langsung tampak saat biaya dimasukkan"
      ],
      "correctIndex": 2,
      "explanation": "Naskah audio: لو اقتصرنا على حساب ثمن الأجهزة لبدت الصفقة رابحة. وما إن أضفنا تكاليف الصيانة والتدريب حتى تجاوزت النفقات ما خُصّص للمشروع.\nArti: Jika hanya menghitung harga perangkat, transaksi akan tampak menguntungkan. Begitu biaya perawatan dan pelatihan ditambahkan, pengeluaran melampaui anggaran proyek.\n\nPembahasan: Konstruksi ini berarti begitu satu hal terjadi, akibatnya langsung terlihat."
    },
    {
      "id": "ar5-7",
      "sectionId": "ar-listening",
      "prompt": "Rekaman 2 · أيّ بندين غيّرا التقدير المالي؟",
      "options": [
        "الصيانة والتدريب",
        "الإيجار والضرائب",
        "الشحن والتأمين"
      ],
      "correctIndex": 0,
      "explanation": "Naskah audio: لو اقتصرنا على حساب ثمن الأجهزة لبدت الصفقة رابحة. وما إن أضفنا تكاليف الصيانة والتدريب حتى تجاوزت النفقات ما خُصّص للمشروع.\nArti: Jika hanya menghitung harga perangkat, transaksi akan tampak menguntungkan. Begitu biaya perawatan dan pelatihan ditambahkan, pengeluaran melampaui anggaran proyek.\n\nPembahasan: تكاليف menaungi dua unsur yang dihubungkan oleh و, perawatan dan pelatihan."
    },
    {
      "id": "ar5-8",
      "sectionId": "ar-listening",
      "prompt": "Rekaman 2 · Kesimpulan mana melampaui bukti tentang anggaran?",
      "options": [
        "Harga alat saja tidak memadai",
        "Estimasi lengkap melampaui alokasi",
        "Proyek pasti merugi sepanjang masa pakai"
      ],
      "correctIndex": 2,
      "explanation": "Naskah audio: لو اقتصرنا على حساب ثمن الأجهزة لبدت الصفقة رابحة. وما إن أضفنا تكاليف الصيانة والتدريب حتى تجاوزت النفقات ما خُصّص للمشروع.\nArti: Jika hanya menghitung harga perangkat, transaksi akan tampak menguntungkan. Begitu biaya perawatan dan pelatihan ditambahkan, pengeluaran melampaui anggaran proyek.\n\nPembahasan: Melampaui anggaran tidak otomatis membuktikan kerugian jangka panjang tanpa data manfaat."
    },
    {
      "id": "ar5-9",
      "sectionId": "ar-listening",
      "prompt": "Rekaman 3 · أيّ مسلكين يرفضهما المتحدّث في نقل الأمثال؟",
      "options": [
        "الشرح والمقارنة",
        "النقل الحرفي والحذف",
        "المحاكاة والإبداع"
      ],
      "correctIndex": 1,
      "explanation": "Naskah audio: لا أدعو إلى ترجمة الأمثال حرفيًّا، ولا إلى حذفها بحجّة صعوبتها. إنّما أبحث عن تعبير يترك في نفس القارئ أثرًا مماثلًا.\nArti: Saya tidak menganjurkan penerjemahan peribahasa secara harfiah ataupun penghapusannya dengan alasan sulit. Saya mencari ungkapan yang memberi pembaca kesan serupa.\n\nPembahasan: لا ... ولا menolak dua strategi secara sejajar."
    },
    {
      "id": "ar5-10",
      "sectionId": "ar-listening",
      "prompt": "Rekaman 3 · Apa sasaran penerjemah ketika memilih padanan peribahasa?",
      "options": [
        "Jumlah kata yang identik",
        "Dampak yang sebanding bagi pembaca",
        "Urutan huruf yang sama"
      ],
      "correctIndex": 1,
      "explanation": "Naskah audio: لا أدعو إلى ترجمة الأمثال حرفيًّا، ولا إلى حذفها بحجّة صعوبتها. إنّما أبحث عن تعبير يترك في نفس القارئ أثرًا مماثلًا.\nArti: Saya tidak menganjurkan penerjemahan peribahasa secara harfiah ataupun penghapusannya dengan alasan sulit. Saya mencari ungkapan yang memberi pembaca kesan serupa.\n\nPembahasan: أثرًا مماثلًا menekankan kesepadanan efek, bukan struktur."
    },
    {
      "id": "ar5-11",
      "sectionId": "ar-listening",
      "prompt": "Rekaman 3 · ما وظيفة إنّما بعد النفيين؟",
      "options": [
        "إضافة اعتراض ثالث",
        "نفي وجود أيّ بديل",
        "حصر المقصود في بديل محدّد"
      ],
      "correctIndex": 2,
      "explanation": "Naskah audio: لا أدعو إلى ترجمة الأمثال حرفيًّا، ولا إلى حذفها بحجّة صعوبتها. إنّما أبحث عن تعبير يترك في نفس القارئ أثرًا مماثلًا.\nArti: Saya tidak menganjurkan penerjemahan peribahasa secara harfiah ataupun penghapusannya dengan alasan sulit. Saya mencari ungkapan yang memberi pembaca kesan serupa.\n\nPembahasan: إنما memusatkan tujuan pada strategi yang dipilih setelah dua penolakan."
    },
    {
      "id": "ar5-12",
      "sectionId": "ar-listening",
      "prompt": "Rekaman 3 · Pilihan mana paling sesuai jika metafora asal tidak dikenal pembaca?",
      "options": [
        "Ungkapan lokal dengan maksud dan efek serupa",
        "Menyalin metafora tanpa mempertimbangkan makna",
        "Melewati seluruh kalimat"
      ],
      "correctIndex": 0,
      "explanation": "Naskah audio: لا أدعو إلى ترجمة الأمثال حرفيًّا، ولا إلى حذفها بحجّة صعوبتها. إنّما أبحث عن تعبير يترك في نفس القارئ أثرًا مماثلًا.\nArti: Saya tidak menganjurkan penerjemahan peribahasa secara harfiah ataupun penghapusannya dengan alasan sulit. Saya mencari ungkapan yang memberi pembaca kesan serupa.\n\nPembahasan: Ukuran yang disampaikan adalah kesan pembaca sehingga padanan budaya dapat dipilih."
    },
    {
      "id": "ar5-13",
      "sectionId": "ar-listening",
      "prompt": "Rekaman 4 · أيّ عامل في توقيت الاستطلاع قد يضخّم حضور الازدحام؟",
      "options": [
        "تكراره في فصول مختلفة",
        "اقتصاره على العطل الليلية",
        "إجراؤه في ساعات الذروة"
      ],
      "correctIndex": 2,
      "explanation": "Naskah audio: أُجري الاستطلاع بين ركّاب الحافلات وقت الذروة، فلا عجب أن يتصدّر الازدحام قائمة المخاوف. أمّا من تركوا الحافلات فلم تُسمع أصواتهم.\nArti: Survei dilakukan pada penumpang bus saat jam sibuk. Wajar bila kepadatan menjadi kekhawatiran utama. Suara mereka yang berhenti naik bus tidak terwakili.\n\nPembahasan: وقت الذروة berarti periode puncak ketika kepadatan paling terasa."
    },
    {
      "id": "ar5-14",
      "sectionId": "ar-listening",
      "prompt": "Rekaman 4 · Kelompok mana yang hilang dari sampel bus?",
      "options": [
        "Penumpang saat sibuk",
        "Orang yang masih menggunakan bus",
        "Mantan pengguna bus"
      ],
      "correctIndex": 2,
      "explanation": "Naskah audio: أُجري الاستطلاع بين ركّاب الحافلات وقت الذروة، فلا عجب أن يتصدّر الازدحام قائمة المخاوف. أمّا من تركوا الحافلات فلم تُسمع أصواتهم.\nArti: Survei dilakukan pada penumpang bus saat jam sibuk. Wajar bila kepadatan menjadi kekhawatiran utama. Suara mereka yang berhenti naik bus tidak terwakili.\n\nPembahasan: من تركوا الحافلات adalah mereka yang sudah meninggalkan layanan itu."
    },
    {
      "id": "ar5-15",
      "sectionId": "ar-listening",
      "prompt": "Rekaman 4 · ما موقف المتحدّث من تصدّر الازدحام؟",
      "options": [
        "يعدّه حكمًا على جميع السكان",
        "يستبعد حدوثه أصلًا",
        "يراه متوقّعًا بالنظر إلى العيّنة"
      ],
      "correctIndex": 2,
      "explanation": "Naskah audio: أُجري الاستطلاع بين ركّاب الحافلات وقت الذروة، فلا عجب أن يتصدّر الازدحام قائمة المخاوف. أمّا من تركوا الحافلات فلم تُسمع أصواتهم.\nArti: Survei dilakukan pada penumpang bus saat jam sibuk. Wajar bila kepadatan menjadi kekhawatiran utama. Suara mereka yang berhenti naik bus tidak terwakili.\n\nPembahasan: فلا عجب menandai hasil yang dapat diperkirakan dari cara responden dipilih."
    },
    {
      "id": "ar5-16",
      "sectionId": "ar-listening",
      "prompt": "Rekaman 4 · Rancangan mana mengatasi kedua keterbatasan survei?",
      "options": [
        "Tambah peserta hanya pada jam puncak",
        "Tanyakan tarif saja pada kelompok sama",
        "Libatkan mantan penumpang dan variasikan jam survei"
      ],
      "correctIndex": 2,
      "explanation": "Naskah audio: أُجري الاستطلاع بين ركّاب الحافلات وقت الذروة، فلا عجب أن يتصدّر الازدحام قائمة المخاوف. أمّا من تركوا الحافلات فلم تُسمع أصواتهم.\nArti: Survei dilakukan pada penumpang bus saat jam sibuk. Wajar bila kepadatan menjadi kekhawatiran utama. Suara mereka yang berhenti naik bus tidak terwakili.\n\nPembahasan: Perlu memperluas siapa yang ditanya sekaligus kapan data diambil."
    },
    {
      "id": "ar5-17",
      "sectionId": "ar-listening",
      "prompt": "Rekaman 5 · على أيّ مبدأ يتفق طرفا نقاش المخطوطات؟",
      "options": [
        "منع كل أشكال الاطلاع",
        "إعارة الأصول بلا قيود",
        "وجوب صون المخطوطات"
      ],
      "correctIndex": 2,
      "explanation": "Naskah audio: ليس الخلاف حول ضرورة حفظ المخطوطات، بل حول إتاحتها. فبينما يخشى البعض أن يضرّ تداولها بأصولها، يرى آخرون في الرقمنة سبيلًا للجمع بين الغايتين.\nArti: Perdebatan menyangkut akses manuskrip, bukan perlunya pelestarian. Sebagian khawatir penggunaan merusak naskah asli, sementara yang lain melihat digitalisasi sebagai jalan mencapai kedua tujuan.\n\nPembahasan: ليس الخلاف حول ضرورة حفظها menempatkan pelestarian sebagai titik temu."
    },
    {
      "id": "ar5-18",
      "sectionId": "ar-listening",
      "prompt": "Rekaman 5 · Bagian mana yang dikoreksi oleh بل dalam pembukaan?",
      "options": [
        "Keaslian seluruh koleksi disangkal",
        "Pelestarian dianggap tidak perlu",
        "Pokok perselisihan beralih ke akses"
      ],
      "correctIndex": 2,
      "explanation": "Naskah audio: ليس الخلاف حول ضرورة حفظ المخطوطات، بل حول إتاحتها. فبينما يخشى البعض أن يضرّ تداولها بأصولها، يرى آخرون في الرقمنة سبيلًا للجمع بين الغايتين.\nArti: Perdebatan menyangkut akses manuskrip, bukan perlunya pelestarian. Sebagian khawatir penggunaan merusak naskah asli, sementara yang lain melihat digitalisasi sebagai jalan mencapai kedua tujuan.\n\nPembahasan: بل mengalihkan fokus dari kewajiban menjaga ke persoalan إتاحة, yakni membuka akses."
    },
    {
      "id": "ar5-19",
      "sectionId": "ar-listening",
      "prompt": "Rekaman 5 · ما مرجع الغايتين في نهاية الحديث؟",
      "options": [
        "الشراء والبيع",
        "الفهرسة والترجمة",
        "الحفظ والإتاحة"
      ],
      "correctIndex": 2,
      "explanation": "Naskah audio: ليس الخلاف حول ضرورة حفظ المخطوطات، بل حول إتاحتها. فبينما يخشى البعض أن يضرّ تداولها بأصولها، يرى آخرون في الرقمنة سبيلًا للجمع بين الغايتين.\nArti: Perdebatan menyangkut akses manuskrip, bukan perlunya pelestarian. Sebagian khawatir penggunaan merusak naskah asli, sementara yang lain melihat digitalisasi sebagai jalan mencapai kedua tujuan.\n\nPembahasan: Bentuk ganda merangkum dua tujuan yang diperkenalkan pada awal rekaman."
    },
    {
      "id": "ar5-20",
      "sectionId": "ar-listening",
      "prompt": "Rekaman 5 · Bagaimana digitalisasi menjawab keberatan pihak yang khawatir?",
      "options": [
        "Pembaca memakai salinan sehingga penanganan asli berkurang",
        "Pembaca diwajibkan membawa naskah pulang",
        "Semua dokumen asli dimusnahkan"
      ],
      "correctIndex": 0,
      "explanation": "Naskah audio: ليس الخلاف حول ضرورة حفظ المخطوطات، بل حول إتاحتها. فبينما يخشى البعض أن يضرّ تداولها بأصولها، يرى آخرون في الرقمنة سبيلًا للجمع بين الغايتين.\nArti: Perdebatan menyangkut akses manuskrip, bukan perlunya pelestarian. Sebagian khawatir penggunaan merusak naskah asli, sementara yang lain melihat digitalisasi sebagai jalan mencapai kedua tujuan.\n\nPembahasan: Salinan memberi akses sambil mengurangi تداول الأصول, perpindahan fisik naskah asli."
    },
    {
      "id": "ar5-21",
      "sectionId": "ar-reading",
      "prompt": "كلما اتّسعت قائمة المؤشرات ضاق الوقت المتاح لفهمها. وليس مرادي أن نكفّ عن القياس، وإنما أن نسأل قبل اعتماد كل مؤشر أيّ قرار سيتغيّر إذا تغيّرت قيمته.\nما العلاقة بين اتّسعت وضاق في المطلع؟",
      "options": [
        "ترادف يكرّر المعنى",
        "تتابع تاريخي محض",
        "تقابل يبرز مفارقة"
      ],
      "correctIndex": 2,
      "explanation": "Arti: Semakin panjang daftar indikator, semakin sempit waktu memahaminya. Maksud saya bukan berhenti mengukur, melainkan menanyakan keputusan mana yang akan berubah bila nilai indikator berubah.\n\nPembahasan: Pertentangan meluas dan menyempit menonjolkan biaya bertambahnya indikator."
    },
    {
      "id": "ar5-22",
      "sectionId": "ar-reading",
      "prompt": "كلما اتّسعت قائمة المؤشرات ضاق الوقت المتاح لفهمها. وليس مرادي أن نكفّ عن القياس، وإنما أن نسأل قبل اعتماد كل مؤشر أيّ قرار سيتغيّر إذا تغيّرت قيمته.\nIndikator mana paling layak menurut kriteria penulis?",
      "options": [
        "Yang paling mudah dicetak",
        "Yang selalu disukai pimpinan",
        "Yang mengubah keputusan saat nilainya bergeser"
      ],
      "correctIndex": 2,
      "explanation": "Arti: Semakin panjang daftar indikator, semakin sempit waktu memahaminya. Maksud saya bukan berhenti mengukur, melainkan menanyakan keputusan mana yang akan berubah bila nilai indikator berubah.\n\nPembahasan: Pertanyaan أيّ قرار mengaitkan nilai data dengan tindakan yang dapat berubah."
    },
    {
      "id": "ar5-23",
      "sectionId": "ar-reading",
      "prompt": "كلما اتّسعت قائمة المؤشرات ضاق الوقت المتاح لفهمها. وليس مرادي أن نكفّ عن القياس، وإنما أن نسأل قبل اعتماد كل مؤشر أيّ قرار سيتغيّر إذا تغيّرت قيمته.\nأيّ تأويل يستبعده الكاتب صراحة؟",
      "options": [
        "الدعوة إلى إيقاف القياس",
        "مراجعة جدوى البيانات",
        "انتقاء المؤشرات"
      ],
      "correctIndex": 0,
      "explanation": "Arti: Semakin panjang daftar indikator, semakin sempit waktu memahaminya. Maksud saya bukan berhenti mengukur, melainkan menanyakan keputusan mana yang akan berubah bila nilai indikator berubah.\n\nPembahasan: ليس مرادي menolak pembacaan ekstrem bahwa pengukuran harus dihentikan."
    },
    {
      "id": "ar5-24",
      "sectionId": "ar-reading",
      "prompt": "كلما اتّسعت قائمة المؤشرات ضاق الوقت المتاح لفهمها. وليس مرادي أن نكفّ عن القياس، وإنما أن نسأل قبل اعتماد كل مؤشر أيّ قرار سيتغيّر إذا تغيّرت قيمته.\nApa peran klausa إذا تغيّرت قيمته؟",
      "options": [
        "Menjelaskan penyebab hilangnya data",
        "Melaporkan hasil survei terdahulu",
        "Menetapkan kondisi untuk menguji kegunaan indikator"
      ],
      "correctIndex": 2,
      "explanation": "Arti: Semakin panjang daftar indikator, semakin sempit waktu memahaminya. Maksud saya bukan berhenti mengukur, melainkan menanyakan keputusan mana yang akan berubah bila nilai indikator berubah.\n\nPembahasan: إذا membangun skenario perubahan nilai agar pengaruhnya pada keputusan dapat dinilai."
    },
    {
      "id": "ar5-25",
      "sectionId": "ar-reading",
      "prompt": "كتبت في مذكّراتي يوم الرحيل أن المدينة صامتة. وحين عدت إلى التسجيل بعد أعوام سمعت الباعة والقطارات وضحك الأطفال. لعلّي كنت أصف ما في داخلي، لا ما في الشارع.\nما الذي زعزع ثقة الراوي بوصفه القديم؟",
      "options": [
        "اختفاء محطّة القطار",
        "سماع أصوات متعدّدة في التسجيل",
        "قراءة وصف سائح آخر"
      ],
      "correctIndex": 1,
      "explanation": "Arti: Dalam catatan hari keberangkatan saya menyebut kota sunyi. Bertahun kemudian rekaman memperdengarkan pedagang, kereta, dan tawa anak-anak. Mungkin saya menggambarkan batin saya, bukan jalanan.\n\nPembahasan: Bukti suara bertentangan dengan kata صامتة dalam catatan."
    },
    {
      "id": "ar5-26",
      "sectionId": "ar-reading",
      "prompt": "كتبت في مذكّراتي يوم الرحيل أن المدينة صامتة. وحين عدت إلى التسجيل بعد أعوام سمعت الباعة والقطارات وضحك الأطفال. لعلّي كنت أصف ما في داخلي، لا ما في الشارع.\nApa pergeseran makna sunyi pada akhir narasi?",
      "options": [
        "Dari masa depan ke ramalan",
        "Dari perasaan ke statistik",
        "Dari kondisi kota ke perasaan pribadi"
      ],
      "correctIndex": 2,
      "explanation": "Arti: Dalam catatan hari keberangkatan saya menyebut kota sunyi. Bertahun kemudian rekaman memperdengarkan pedagang, kereta, dan tawa anak-anak. Mungkin saya menggambarkan batin saya, bukan jalanan.\n\nPembahasan: Kontras داخلي dan الشارع memindahkan pusat deskripsi dari lingkungan ke batin."
    },
    {
      "id": "ar5-27",
      "sectionId": "ar-reading",
      "prompt": "كتبت في مذكّراتي يوم الرحيل أن المدينة صامتة. وحين عدت إلى التسجيل بعد أعوام سمعت الباعة والقطارات وضحك الأطفال. لعلّي كنت أصف ما في داخلي، لا ما في الشارع.\nلماذا اختيرت لعلّي بدلًا من إنّي؟",
      "options": [
        "لنفي وقوع الرحيل",
        "لتأكيد يقين الراوي",
        "لترك التفسير مفتوحًا"
      ],
      "correctIndex": 2,
      "explanation": "Arti: Dalam catatan hari keberangkatan saya menyebut kota sunyi. Bertahun kemudian rekaman memperdengarkan pedagang, kereta, dan tawa anak-anak. Mungkin saya menggambarkan batin saya, bukan jalanan.\n\nPembahasan: لعلّ menyiratkan kemungkinan. Narator tidak mengklaim tahu pasti keadaan batinnya dahulu."
    },
    {
      "id": "ar5-28",
      "sectionId": "ar-reading",
      "prompt": "كتبت في مذكّراتي يوم الرحيل أن المدينة صامتة. وحين عدت إلى التسجيل بعد أعوام سمعت الباعة والقطارات وضحك الأطفال. لعلّي كنت أصف ما في داخلي، لا ما في الشارع.\nJudul apa yang paling mewakili pertentangan narasi?",
      "options": [
        "دليل أسواق المدينة",
        "صمت الذاكرة وضجيج التسجيل",
        "مواعيد القطارات الجديدة"
      ],
      "correctIndex": 1,
      "explanation": "Arti: Dalam catatan hari keberangkatan saya menyebut kota sunyi. Bertahun kemudian rekaman memperdengarkan pedagang, kereta, dan tawa anak-anak. Mungkin saya menggambarkan batin saya, bukan jalanan.\n\nPembahasan: Judul pertama mempertemukan kesunyian ingatan dengan keramaian yang terekam."
    },
    {
      "id": "ar5-29",
      "sectionId": "ar-reading",
      "prompt": "أظهرت تجربة قصيرة أن المشاركين الذين اختاروا ساعات عملهم أنجزوا مهامّ أكثر. غير أن هؤلاء كانوا، قبل التجربة، أكثر خبرة من زملائهم. لذا أوصى الفريق بإعادة المقارنة بين مجموعتين متكافئتين في الخبرة.\nأيّ متغيّر يلتبس أثره بأثر مرونة الدوام؟",
      "options": [
        "الخبرة السابقة",
        "لون المكاتب",
        "وسيلة نقل الموظفين"
      ],
      "correctIndex": 0,
      "explanation": "Arti: Uji singkat menunjukkan peserta yang memilih jam kerja menyelesaikan lebih banyak tugas. Namun mereka sejak awal lebih berpengalaman. Tim menyarankan pembandingan ulang dua kelompok yang setara pengalamannya.\n\nPembahasan: Perbedaan pengalaman mendahului percobaan dan dapat memengaruhi hasil secara terpisah."
    },
    {
      "id": "ar5-30",
      "sectionId": "ar-reading",
      "prompt": "أظهرت تجربة قصيرة أن المشاركين الذين اختاروا ساعات عملهم أنجزوا مهامّ أكثر. غير أن هؤلاء كانوا، قبل التجربة، أكثر خبرة من زملائهم. لذا أوصى الفريق بإعادة المقارنة بين مجموعتين متكافئتين في الخبرة.\nApa yang benar-benar diukur sebagai hasil kerja?",
      "options": [
        "Ketepatan tiap jawaban",
        "Kepuasan pelanggan",
        "Jumlah tugas selesai"
      ],
      "correctIndex": 2,
      "explanation": "Arti: Uji singkat menunjukkan peserta yang memilih jam kerja menyelesaikan lebih banyak tugas. Namun mereka sejak awal lebih berpengalaman. Tim menyarankan pembandingan ulang dua kelompok yang setara pengalamannya.\n\nPembahasan: أنجزوا مهامّ أكثر menunjuk kuantitas, tanpa ukuran kualitas."
    },
    {
      "id": "ar5-31",
      "sectionId": "ar-reading",
      "prompt": "أظهرت تجربة قصيرة أن المشاركين الذين اختاروا ساعات عملهم أنجزوا مهامّ أكثر. غير أن هؤلاء كانوا، قبل التجربة، أكثر خبرة من زملائهم. لذا أوصى الفريق بإعادة المقارنة بين مجموعتين متكافئتين في الخبرة.\nإلى من يشير اسم الإشارة هؤلاء؟",
      "options": [
        "من اختاروا ساعاتهم",
        "كل الزملاء بلا تمييز",
        "أعضاء فريق البحث وحدهم"
      ],
      "correctIndex": 0,
      "explanation": "Arti: Uji singkat menunjukkan peserta yang memilih jam kerja menyelesaikan lebih banyak tugas. Namun mereka sejak awal lebih berpengalaman. Tim menyarankan pembandingan ulang dua kelompok yang setara pengalamannya.\n\nPembahasan: هؤلاء merujuk kelompok terdekat yang diperkenalkan oleh الذين اختاروا."
    },
    {
      "id": "ar5-32",
      "sectionId": "ar-reading",
      "prompt": "أظهرت تجربة قصيرة أن المشاركين الذين اختاروا ساعات عملهم أنجزوا مهامّ أكثر. غير أن هؤلاء كانوا، قبل التجربة، أكثر خبرة من زملائهم. لذا أوصى الفريق بإعادة المقارنة بين مجموعتين متكافئتين في الخبرة.\nApa tujuan menyetarakan pengalaman saat pengulangan?",
      "options": [
        "Mengurangi penjelasan alternatif atas selisih hasil",
        "Membuktikan fleksibilitas pasti gagal",
        "Menjamin semua peserta sama produktif"
      ],
      "correctIndex": 0,
      "explanation": "Arti: Uji singkat menunjukkan peserta yang memilih jam kerja menyelesaikan lebih banyak tugas. Namun mereka sejak awal lebih berpengalaman. Tim menyarankan pembandingan ulang dua kelompok yang setara pengalamannya.\n\nPembahasan: Kesetaraan pengalaman mengurangi satu faktor pengganggu tanpa menentukan hasil."
    },
    {
      "id": "ar5-33",
      "sectionId": "ar-reading",
      "prompt": "نصّ العقد على أن للمؤلف مراجعة النسخة النهائية خلال عشرة أيام من تسلّمها، وأن سكوته بعدها يُعدّ موافقة على الصياغة وحدها، دون أن يترتّب عليه نقل أيّ حقّ من حقوق النشر.\nما الحدث الذي يبدأ به احتساب المهلة وفق النص؟",
      "options": [
        "نشر الطبعة الأولى",
        "توقيع العقد",
        "تسلّم النسخة النهائية"
      ],
      "correctIndex": 2,
      "explanation": "Arti: Kontrak menyebut penulis boleh meninjau versi akhir selama sepuluh hari sejak menerimanya. Diam sesudahnya dianggap persetujuan atas redaksi saja tanpa perpindahan hak penerbitan apa pun.\n\nPembahasan: من تسلّمها menetapkan penerimaan naskah sebagai titik awal."
    },
    {
      "id": "ar5-34",
      "sectionId": "ar-reading",
      "prompt": "نصّ العقد على أن للمؤلف مراجعة النسخة النهائية خلال عشرة أيام من تسلّمها، وأن سكوته بعدها يُعدّ موافقة على الصياغة وحدها، دون أن يترتّب عليه نقل أيّ حقّ من حقوق النشر.\nDalam teks ini, apa akibat diam setelah tenggat?",
      "options": [
        "Pembatalan naskah",
        "Persetujuan terbatas pada redaksi",
        "Pengalihan semua hak"
      ],
      "correctIndex": 1,
      "explanation": "Arti: Kontrak menyebut penulis boleh meninjau versi akhir selama sepuluh hari sejak menerimanya. Diam sesudahnya dianggap persetujuan atas redaksi saja tanpa perpindahan hak penerbitan apa pun.\n\nPembahasan: وحدها membatasi persetujuan pada الصياغة."
    },
    {
      "id": "ar5-35",
      "sectionId": "ar-reading",
      "prompt": "نصّ العقد على أن للمؤلف مراجعة النسخة النهائية خلال عشرة أيام من تسلّمها، وأن سكوته بعدها يُعدّ موافقة على الصياغة وحدها، دون أن يترتّب عليه نقل أيّ حقّ من حقوق النشر.\nأيّ لفظ يعود عليه الضمير في بعدها؟",
      "options": [
        "حقوق النشر",
        "الموافقة اللاحقة",
        "مدة الأيام العشرة"
      ],
      "correctIndex": 2,
      "explanation": "Arti: Kontrak menyebut penulis boleh meninjau versi akhir selama sepuluh hari sejak menerimanya. Diam sesudahnya dianggap persetujuan atas redaksi saja tanpa perpindahan hak penerbitan apa pun.\n\nPembahasan: Maknanya sesudah periode sepuluh hari. Persetujuan justru timbul setelah periode itu."
    },
    {
      "id": "ar5-36",
      "sectionId": "ar-reading",
      "prompt": "نصّ العقد على أن للمؤلف مراجعة النسخة النهائية خلال عشرة أيام من تسلّمها، وأن سكوته بعدها يُعدّ موافقة على الصياغة وحدها، دون أن يترتّب عليه نقل أيّ حقّ من حقوق النشر.\nApa fungsi دون أن يترتّب عليه dalam kalimat kontrak?",
      "options": [
        "Mewajibkan penulis diam",
        "Menambah masa tinjauan",
        "Mengecualikan akibat yang bisa disalahpahami"
      ],
      "correctIndex": 2,
      "explanation": "Arti: Kontrak menyebut penulis boleh meninjau versi akhir selama sepuluh hari sejak menerimanya. Diam sesudahnya dianggap persetujuan atas redaksi saja tanpa perpindahan hak penerbitan apa pun.\n\nPembahasan: Frasa itu menutup kemungkinan penafsiran bahwa diam sekaligus mengalihkan hak."
    },
    {
      "id": "ar5-37",
      "sectionId": "ar-reading",
      "prompt": "حين زرعنا الأشجار على امتداد الرصيف حسبنا النجاح بعدد الشتلات. وبعد صيفين لم يبق منها إلا الثلث. منذ ذلك الحين صرنا نحصي، إلى جانب ما نزرع، ما يظلّل المارّة فعلًا.\nلو غُرست تسعون شتلة، فكم فُقد منها بعد صيفين؟",
      "options": [
        "خمسة وأربعون",
        "ستّون",
        "ثلاثون"
      ],
      "correctIndex": 1,
      "explanation": "Arti: Saat menanam pohon sepanjang trotoar kami mengukur keberhasilan dari jumlah bibit. Setelah dua musim panas hanya sepertiga yang tersisa. Sejak itu selain menghitung yang ditanam kami menghitung yang benar-benar menaungi pejalan kaki.\n\nPembahasan: Sepertiga dari 90 berarti 30 bertahan. Yang ditanyakan jumlah hilang, yaitu 60."
    },
    {
      "id": "ar5-38",
      "sectionId": "ar-reading",
      "prompt": "حين زرعنا الأشجار على امتداد الرصيف حسبنا النجاح بعدد الشتلات. وبعد صيفين لم يبق منها إلا الثلث. منذ ذلك الحين صرنا نحصي، إلى جانب ما نزرع، ما يظلّل المارّة فعلًا.\nApa perbedaan ukuran lama dan tambahan yang baru?",
      "options": [
        "Jumlah bibit dibanding manfaat nyata bagi pejalan kaki",
        "Biaya dibanding harga jual",
        "Panjang jalan dibanding lebar trotoar"
      ],
      "correctIndex": 0,
      "explanation": "Arti: Saat menanam pohon sepanjang trotoar kami mengukur keberhasilan dari jumlah bibit. Setelah dua musim panas hanya sepertiga yang tersisa. Sejak itu selain menghitung yang ditanam kami menghitung yang benar-benar menaungi pejalan kaki.\n\nPembahasan: يظلّل المارّة menunjukkan fungsi yang benar-benar dirasakan pengguna trotoar."
    },
    {
      "id": "ar5-39",
      "sectionId": "ar-reading",
      "prompt": "حين زرعنا الأشجار على امتداد الرصيف حسبنا النجاح بعدد الشتلات. وبعد صيفين لم يبق منها إلا الثلث. منذ ذلك الحين صرنا نحصي، إلى جانب ما نزرع، ما يظلّل المارّة فعلًا.\nأيّ تركيب يدل على أن المقياس الأول لم يُلغَ؟",
      "options": [
        "إلى جانب ما نزرع",
        "على امتداد الرصيف",
        "بعد صيفين"
      ],
      "correctIndex": 0,
      "explanation": "Arti: Saat menanam pohon sepanjang trotoar kami mengukur keberhasilan dari jumlah bibit. Setelah dua musim panas hanya sepertiga yang tersisa. Sejak itu selain menghitung yang ditanam kami menghitung yang benar-benar menaungi pejalan kaki.\n\nPembahasan: إلى جانب berarti di samping. Ukuran kedua melengkapi yang pertama."
    },
    {
      "id": "ar5-40",
      "sectionId": "ar-reading",
      "prompt": "حين زرعنا الأشجار على امتداد الرصيف حسبنا النجاح بعدد الشتلات. وبعد صيفين لم يبق منها إلا الثلث. منذ ذلك الحين صرنا نحصي، إلى جانب ما نزرع، ما يظلّل المارّة فعلًا.\nKlaim mana tidak dapat ditarik tentang bibit yang bertahan?",
      "options": [
        "Sebagian bibit bertahan",
        "Semuanya telah memberi naungan",
        "Jumlahnya kurang dari separuh semula"
      ],
      "correctIndex": 1,
      "explanation": "Arti: Saat menanam pohon sepanjang trotoar kami mengukur keberhasilan dari jumlah bibit. Setelah dua musim panas hanya sepertiga yang tersisa. Sejak itu selain menghitung yang ditanam kami menghitung yang benar-benar menaungi pejalan kaki.\n\nPembahasan: Bertahan hidup dan memberi naungan adalah dua ukuran berbeda. Jumlah pohon yang menaungi belum disebut."
    },
    {
      "id": "ar5-w1",
      "sectionId": "ar-writing",
      "answerType": "text",
      "prompt": "Ubah syarat menjadi pengandaian lampau dengan لو dan awali jawabannya dengan لَـ. Gunakan verba lampau yang sama.\nإذا حضر الشاهد اتضح الأمر",
      "options": [],
      "correctIndex": -1,
      "acceptedAnswers": [
        "لو حضر الشاهد لاتضح الأمر"
      ],
      "explanation": "Seandainya saksi hadir, perkara itu tentu jelas. Lam jawaban melekat pada اتضح."
    },
    {
      "id": "ar5-w2",
      "sectionId": "ar-writing",
      "answerType": "text",
      "prompt": "Gunakan konstruksi pembatasan ما ... إلا sebagai pengganti إنما. Pertahankan urutan kata lainnya.\nإنما يحترم الناس الصادقين",
      "options": [],
      "correctIndex": -1,
      "acceptedAnswers": [
        "ما يحترم الناس إلا الصادقين"
      ],
      "explanation": "Orang hanya menghormati mereka yang jujur. إلا mendahului objek yang dibatasi."
    },
    {
      "id": "ar5-w3",
      "sectionId": "ar-writing",
      "answerType": "text",
      "prompt": "Ubah menjadi masdar eksplisit dari استقرّ dengan mempertahankan verba utama dan hilangkan أن.\nيسرّني أن يستقرّ الوضع",
      "options": [],
      "correctIndex": -1,
      "acceptedAnswers": [
        "يسرني استقرار الوضع"
      ],
      "explanation": "Saya senang situasi menjadi stabil. استقرار menggantikan struktur أن dan verba, lalu الوضع menjadi mudaf ilaih."
    },
    {
      "id": "ar5-w4",
      "sectionId": "ar-writing",
      "answerType": "text",
      "prompt": "Ganti frasa relatif dengan isim fail dari أدار. Gunakan bentuk definit tunggal maskulin dan konstruksi idafah dengan المشروع.\nقابلت الشخص الذي يدير المشروع",
      "options": [],
      "correctIndex": -1,
      "acceptedAnswers": [
        "قابلت مدير المشروع"
      ],
      "explanation": "Saya menemui pengelola proyek. مدير menjadi definit melalui idafah dengan المشروع sehingga tidak mendapat ال sendiri."
    },
    {
      "id": "ar5-w5",
      "sectionId": "ar-writing",
      "answerType": "text",
      "prompt": "Dahulukan objek pronominal sebagai penegasan dengan إيّا dan pertahankan verba tanpa akhiran objek.\nنستشيرك",
      "options": [],
      "correctIndex": -1,
      "acceptedAnswers": [
        "إياك نستشير"
      ],
      "explanation": "Engkaulah yang kami mintai pendapat. Objek terikat ك menjadi pronomina terpisah إياك di depan."
    },
    {
      "id": "ar5-w6",
      "sectionId": "ar-writing",
      "answerType": "text",
      "prompt": "Ubah ke bentuk pasif dengan نائب الفاعل ganda di belakang verba. Hilangkan pelakunya.\nاستقبل الوفد الضيفين",
      "options": [],
      "correctIndex": -1,
      "acceptedAnswers": [
        "استُقبِل الضيفان"
      ],
      "explanation": "Dua tamu disambut. الضيفين berubah menjadi الضيفان karena kini nominatif. Harakat pasif ditampilkan pada kunci dan tidak dinilai."
    },
    {
      "id": "ar5-w7",
      "sectionId": "ar-writing",
      "answerType": "text",
      "prompt": "Gabungkan dengan لولا di awal diikuti nomina معرفة dari تعاون beserta pelakunya dalam idafah. Gunakan لَفَشِلَ sebagai awal akibat.\nتعاون الفريق / لم يفشل المشروع",
      "options": [],
      "correctIndex": -1,
      "acceptedAnswers": [
        "لولا تعاون الفريق لفشل المشروع"
      ],
      "explanation": "Tanpa kerja sama tim proyek itu pasti gagal. لولا diikuti frasa nominal dan lam mendahului akibat yang terhindarkan."
    },
    {
      "id": "ar5-w8",
      "sectionId": "ar-writing",
      "answerType": "text",
      "prompt": "Tulis angka 23 dengan huruf Arab menggantikan angka saja. Ketik seluruh kalimat.\nحضر ٢٣ باحثًا",
      "options": [],
      "correctIndex": -1,
      "acceptedAnswers": [
        "حضر ثلاثة وعشرون باحثا"
      ],
      "explanation": "Dua puluh tiga peneliti hadir. Satuan ثلاثة berlawanan gender dengan باحث dan puluhan nominatif berbentuk عشرون."
    },
    {
      "id": "ar5-w9",
      "sectionId": "ar-writing",
      "answerType": "text",
      "prompt": "Ubah kedua unsur sesudah كان menjadi jamak feminin beraturan. Gunakan bentuk feminin verba pembuka.\nكان الباحث مجتهدًا",
      "options": [],
      "correctIndex": -1,
      "acceptedAnswers": [
        "كانت الباحثات مجتهدات"
      ],
      "explanation": "Para peneliti perempuan itu tekun. Verba mendahului subjek sehingga tetap tunggal feminin, sedangkan predikat menjadi مجتهدات."
    },
    {
      "id": "ar5-w10",
      "sectionId": "ar-writing",
      "answerType": "text",
      "prompt": "Satukan dengan كلما di awal untuk menunjukkan korelasi berulang. Pertahankan kedua verba lampau dan urutannya.\nازدادت الأدلة / ضعفت الشكوك",
      "options": [],
      "correctIndex": -1,
      "acceptedAnswers": [
        "كلما ازدادت الأدلة ضعفت الشكوك"
      ],
      "explanation": "Semakin banyak bukti, semakin lemah keraguan. كلما memperkenalkan perubahan pertama yang diikuti perubahan kedua."
    }
  ]
};
