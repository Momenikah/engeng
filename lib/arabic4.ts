import type { Quiz } from "./catalog";
export const arabic4Practice: Quiz = {
  "id": "arabic-4-practice-a",
  "title": "Bahasa Arab Level 4 · Latihan Lengkap A",
  "description": "50 soal orisinal engeng. Menengah lanjut · Tafsirkan syarat, urutan peristiwa dan sebab akibat.",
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
      "audio": "/materials/arabic4/listening-a.mp3"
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
      "durationMinutes": 25,
      "questionCount": 10,
      "instructions": "Tulis jawaban dengan huruf Arab menggunakan keyboard Arab. Harakat dan tanda baca boleh dihilangkan. Huruf hamzah, ة/ه, ي/ى, dan spasi antarkata tetap dibedakan. Jawaban dibandingkan dengan varian kunci terdaftar, bukan dinilai sebagai esai bebas."
    }
  ],
  "questions": [
    {
      "id": "ar4-1",
      "sectionId": "ar-listening",
      "prompt": "Rekaman 1 · ما الذي أُلغي للطلبات المؤهلة؟",
      "options": [
        "ضريبة البيع",
        "ثمن السلعة",
        "أجرة الشحن"
      ],
      "correctIndex": 2,
      "explanation": "Naskah audio: ألغينا رسوم التوصيل للطلبات التي تبلغ مئة ريال على الأقل. أمّا الجزر فتظلّ خارج نطاق الخدمة، مهما بلغت قيمة الطلب.\nArti: Kami menghapus ongkos kirim untuk pesanan minimal 100 riyal. Wilayah kepulauan tetap di luar jangkauan berapa pun nilai pesanan.\n\nPembahasan: رسوم التوصيل adalah biaya antar, bukan harga barang."
    },
    {
      "id": "ar4-2",
      "sectionId": "ar-listening",
      "prompt": "Rekaman 1 · Apakah pesanan tepat 100 riyal di wilayah layanan bebas ongkir?",
      "options": [
        "Hanya untuk pelanggan lama",
        "Tidak, harus lebih dari 100",
        "Ya, memenuhi batas"
      ],
      "correctIndex": 2,
      "explanation": "Naskah audio: ألغينا رسوم التوصيل للطلبات التي تبلغ مئة ريال على الأقل. أمّا الجزر فتظلّ خارج نطاق الخدمة، مهما بلغت قيمة الطلب.\nArti: Kami menghapus ongkos kirim untuk pesanan minimal 100 riyal. Wilayah kepulauan tetap di luar jangkauan berapa pun nilai pesanan.\n\nPembahasan: على الأقل berarti sekurang-kurangnya sehingga batasnya termasuk."
    },
    {
      "id": "ar4-3",
      "sectionId": "ar-listening",
      "prompt": "Rekaman 1 · ماذا يحدث لطلب جزيرة بقيمة مئتي ريال؟",
      "options": [
        "يُوصَل بنصف الأجرة",
        "لا يُوصَل",
        "يُوصَل مجانًا"
      ],
      "correctIndex": 1,
      "explanation": "Naskah audio: ألغينا رسوم التوصيل للطلبات التي تبلغ مئة ريال على الأقل. أمّا الجزر فتظلّ خارج نطاق الخدمة، مهما بلغت قيمة الطلب.\nArti: Kami menghapus ongkos kirim untuk pesanan minimal 100 riyal. Wilayah kepulauan tetap di luar jangkauan berapa pun nilai pesanan.\n\nPembahasan: خارج نطاق الخدمة berarti di luar layanan, bahkan jika nilai pesanan tinggi."
    },
    {
      "id": "ar4-4",
      "sectionId": "ar-listening",
      "prompt": "Rekaman 1 · Apa fungsi مهما dalam pengumuman pengiriman?",
      "options": [
        "Menetapkan tenggat",
        "Memberi pilihan harga",
        "Menegaskan pengecualian tetap berlaku"
      ],
      "correctIndex": 2,
      "explanation": "Naskah audio: ألغينا رسوم التوصيل للطلبات التي تبلغ مئة ريال على الأقل. أمّا الجزر فتظلّ خارج نطاق الخدمة، مهما بلغت قيمة الطلب.\nArti: Kami menghapus ongkos kirim untuk pesanan minimal 100 riyal. Wilayah kepulauan tetap di luar jangkauan berapa pun nilai pesanan.\n\nPembahasan: مهما بلغت mencakup berapa pun nilai yang dicapai."
    },
    {
      "id": "ar4-5",
      "sectionId": "ar-listening",
      "prompt": "Rekaman 2 · لمن كان الصيادون يبيعون في السابق؟",
      "options": [
        "للمصانع",
        "للسياح",
        "للوسطاء"
      ],
      "correctIndex": 2,
      "explanation": "Naskah audio: اعتاد الصيادون بيع السمك للوسطاء. وبعد أن أنشأوا سوقًا مشتركة، ارتفع دخلهم رغم انخفاض السعر الذي يدفعه المستهلك.\nArti: Nelayan biasanya menjual ikan kepada perantara. Setelah mendirikan pasar bersama, pendapatan mereka naik meski harga bagi konsumen turun.\n\nPembahasan: اعتاد menandai kebiasaan lama dan الوسطاء berarti perantara."
    },
    {
      "id": "ar4-6",
      "sectionId": "ar-listening",
      "prompt": "Rekaman 2 · Perubahan apa yang diprakarsai para nelayan?",
      "options": [
        "Membuka pasar bersama",
        "Mengurangi hari melaut",
        "Menaikkan tarif angkut"
      ],
      "correctIndex": 0,
      "explanation": "Naskah audio: اعتاد الصيادون بيع السمك للوسطاء. وبعد أن أنشأوا سوقًا مشتركة، ارتفع دخلهم رغم انخفاض السعر الذي يدفعه المستهلك.\nArti: Nelayan biasanya menjual ikan kepada perantara. Setelah mendirikan pasar bersama, pendapatan mereka naik meski harga bagi konsumen turun.\n\nPembahasan: أنشأوا berarti mereka mendirikan. Objeknya سوقًا مشتركة."
    },
    {
      "id": "ar4-7",
      "sectionId": "ar-listening",
      "prompt": "Rekaman 2 · أيّ وصف يجمع النتيجتين؟",
      "options": [
        "ارتفع الدخل والسعر معًا",
        "انخفض الدخل وحده",
        "زاد الدخل وانخفض سعر الشراء للمستهلك"
      ],
      "correctIndex": 2,
      "explanation": "Naskah audio: اعتاد الصيادون بيع السمك للوسطاء. وبعد أن أنشأوا سوقًا مشتركة، ارتفع دخلهم رغم انخفاض السعر الذي يدفعه المستهلك.\nArti: Nelayan biasanya menjual ikan kepada perantara. Setelah mendirikan pasar bersama, pendapatan mereka naik meski harga bagi konsumen turun.\n\nPembahasan: ارتفاع dan انخفاض menunjukkan dua arah yang berlawanan."
    },
    {
      "id": "ar4-8",
      "sectionId": "ar-listening",
      "prompt": "Rekaman 2 · Informasi apa yang masih diperlukan untuk menghitung persentase kenaikan pendapatan?",
      "options": [
        "Pendapatan sebelum dan sesudah",
        "Nama pasar",
        "Jenis ikan saja"
      ],
      "correctIndex": 0,
      "explanation": "Naskah audio: اعتاد الصيادون بيع السمك للوسطاء. وبعد أن أنشأوا سوقًا مشتركة، ارتفع دخلهم رغم انخفاض السعر الذي يدفعه المستهلك.\nArti: Nelayan biasanya menjual ikan kepada perantara. Setelah mendirikan pasar bersama, pendapatan mereka naik meski harga bagi konsumen turun.\n\nPembahasan: ارتفع hanya menyatakan arah perubahan tanpa nilai awal dan akhir."
    },
    {
      "id": "ar4-9",
      "sectionId": "ar-listening",
      "prompt": "Rekaman 3 · ما سبب غياب الأصل عن المعرض؟",
      "options": [
        "نقله إلى مزاد",
        "أعمال الترميم",
        "بيعه لزائر"
      ],
      "correctIndex": 1,
      "explanation": "Naskah audio: لن تُعرض اللوحة الأصلية أثناء ترميمها. وسنعرض بدلًا منها نسخة رقمية تتيح للزائر تكبير التفاصيل التي يصعب رؤيتها بالعين المجرّدة.\nArti: Lukisan asli tidak dipajang selama restorasi. Sebagai gantinya kami tampilkan salinan digital yang memungkinkan pengunjung memperbesar detail yang sulit dilihat dengan mata telanjang.\n\nPembahasan: أثناء ترميمها berarti selama perbaikan lukisan."
    },
    {
      "id": "ar4-10",
      "sectionId": "ar-listening",
      "prompt": "Rekaman 3 · Apa yang menggantikan lukisan sementara waktu?",
      "options": [
        "Foto cetak lama",
        "Sketsa pengunjung",
        "Reproduksi digital"
      ],
      "correctIndex": 2,
      "explanation": "Naskah audio: لن تُعرض اللوحة الأصلية أثناء ترميمها. وسنعرض بدلًا منها نسخة رقمية تتيح للزائر تكبير التفاصيل التي يصعب رؤيتها بالعين المجرّدة.\nArti: Lukisan asli tidak dipajang selama restorasi. Sebagai gantinya kami tampilkan salinan digital yang memungkinkan pengunjung memperbesar detail yang sulit dilihat dengan mata telanjang.\n\nPembahasan: بدلًا منها menandai pengganti berupa نسخة رقمية."
    },
    {
      "id": "ar4-11",
      "sectionId": "ar-listening",
      "prompt": "Rekaman 3 · ماذا يستطيع الزائر أن يفعل بالنسخة؟",
      "options": [
        "تغيير ألوان الأصل",
        "لمس اللوحة الأصلية",
        "تكبير أجزاء دقيقة"
      ],
      "correctIndex": 2,
      "explanation": "Naskah audio: لن تُعرض اللوحة الأصلية أثناء ترميمها. وسنعرض بدلًا منها نسخة رقمية تتيح للزائر تكبير التفاصيل التي يصعب رؤيتها بالعين المجرّدة.\nArti: Lukisan asli tidak dipajang selama restorasi. Sebagai gantinya kami tampilkan salinan digital yang memungkinkan pengunjung memperbesar detail yang sulit dilihat dengan mata telanjang.\n\nPembahasan: تكبير التفاصيل berarti memperbesar bagian yang kecil."
    },
    {
      "id": "ar4-12",
      "sectionId": "ar-listening",
      "prompt": "Rekaman 3 · Bagaimana memahami بالعين المجرّدة dalam konteks pameran?",
      "options": [
        "Tanpa alat bantu penglihatan",
        "Dengan kamera khusus",
        "Dalam ruangan gelap"
      ],
      "correctIndex": 0,
      "explanation": "Naskah audio: لن تُعرض اللوحة الأصلية أثناء ترميمها. وسنعرض بدلًا منها نسخة رقمية تتيح للزائر تكبير التفاصيل التي يصعب رؤيتها بالعين المجرّدة.\nArti: Lukisan asli tidak dipajang selama restorasi. Sebagai gantinya kami tampilkan salinan digital yang memungkinkan pengunjung memperbesar detail yang sulit dilihat dengan mata telanjang.\n\nPembahasan: Ungkapan ini merujuk pengamatan langsung tanpa pembesaran."
    },
    {
      "id": "ar4-13",
      "sectionId": "ar-listening",
      "prompt": "Rekaman 4 · ما الفرضية الأولى بشأن النبتة؟",
      "options": [
        "أنها تتلقى ضوءًا زائدًا",
        "أنها تفتقر إلى الماء",
        "أنها تحتاج إلى وعاء أصغر"
      ],
      "correctIndex": 1,
      "explanation": "Naskah audio: في البداية ظننت أن النبات يحتاج إلى مزيد من الماء. وحين اصفرّت أوراقه رغم الريّ اليوميّ، نقلته إلى مكان مشمس فتحسّن تدريجيًّا.\nArti: Awalnya saya kira tanaman perlu lebih banyak air. Ketika daunnya menguning walau disiram setiap hari, saya memindahkannya ke tempat yang cerah dan kondisinya berangsur membaik.\n\nPembahasan: ظننت mengawali dugaan bahwa airnya kurang."
    },
    {
      "id": "ar4-14",
      "sectionId": "ar-listening",
      "prompt": "Rekaman 4 · Gejala mana yang bertahan meski tanaman disiram setiap hari?",
      "options": [
        "Bunga rontok",
        "Akar memanjang",
        "Daun menguning"
      ],
      "correctIndex": 2,
      "explanation": "Naskah audio: في البداية ظننت أن النبات يحتاج إلى مزيد من الماء. وحين اصفرّت أوراقه رغم الريّ اليوميّ، نقلته إلى مكان مشمس فتحسّن تدريجيًّا.\nArti: Awalnya saya kira tanaman perlu lebih banyak air. Ketika daunnya menguning walau disiram setiap hari, saya memindahkannya ke tempat yang cerah dan kondisinya berangsur membaik.\n\nPembahasan: اصفرّت berasal dari أصفر, kuning. رغم menandai hasil tak terduga."
    },
    {
      "id": "ar4-15",
      "sectionId": "ar-listening",
      "prompt": "Rekaman 4 · إلى أين نُقل النبات بعد ظهور المشكلة؟",
      "options": [
        "إلى موضع تصله الشمس",
        "إلى مكان أبرد بالضرورة",
        "إلى خزانة مغلقة"
      ],
      "correctIndex": 0,
      "explanation": "Naskah audio: في البداية ظننت أن النبات يحتاج إلى مزيد من الماء. وحين اصفرّت أوراقه رغم الريّ اليوميّ، نقلته إلى مكان مشمس فتحسّن تدريجيًّا.\nArti: Awalnya saya kira tanaman perlu lebih banyak air. Ketika daunnya menguning walau disiram setiap hari, saya memindahkannya ke tempat yang cerah dan kondisinya berangsur membaik.\n\nPembahasan: مشمس menggambarkan tempat yang terkena matahari."
    },
    {
      "id": "ar4-16",
      "sectionId": "ar-listening",
      "prompt": "Rekaman 4 · Apa yang dapat disimpulkan dari تدريجيًّا?",
      "options": [
        "Kondisi tidak berubah",
        "Tanaman langsung pulih total",
        "Perbaikan terjadi bertahap"
      ],
      "correctIndex": 2,
      "explanation": "Naskah audio: في البداية ظننت أن النبات يحتاج إلى مزيد من الماء. وحين اصفرّت أوراقه رغم الريّ اليوميّ، نقلته إلى مكان مشمس فتحسّن تدريجيًّا.\nArti: Awalnya saya kira tanaman perlu lebih banyak air. Ketika daunnya menguning walau disiram setiap hari, saya memindahkannya ke tempat yang cerah dan kondisinya berangsur membaik.\n\nPembahasan: Kata keterangan ini menerangkan laju تحسّن, bukan tingkat akhir pemulihan."
    },
    {
      "id": "ar4-17",
      "sectionId": "ar-listening",
      "prompt": "Rekaman 5 · ما النشاط الذي يسبق النقاش؟",
      "options": [
        "تجربة عملية",
        "امتحان شفهي",
        "محاضرة نظرية"
      ],
      "correctIndex": 0,
      "explanation": "Naskah audio: تبدأ الورشة بتجربة عملية تليها مناقشة. لا نطلب خبرة سابقة، لكننا نعطي الأولوية لمن لم يشارك في دوراتنا من قبل.\nArti: Lokakarya dimulai dengan percobaan praktik lalu diskusi. Pengalaman tidak disyaratkan, tetapi kami memprioritaskan yang belum pernah mengikuti kursus kami.\n\nPembahasan: تليها مناقشة berarti diskusi menyusul percobaan."
    },
    {
      "id": "ar4-18",
      "sectionId": "ar-listening",
      "prompt": "Rekaman 5 · Apakah orang tanpa pengalaman boleh mendaftar?",
      "options": [
        "Tidak, hanya ahli",
        "Ya, pengalaman tidak disyaratkan",
        "Hanya jika pernah ikut kursus itu"
      ],
      "correctIndex": 1,
      "explanation": "Naskah audio: تبدأ الورشة بتجربة عملية تليها مناقشة. لا نطلب خبرة سابقة، لكننا نعطي الأولوية لمن لم يشارك في دوراتنا من قبل.\nArti: Lokakarya dimulai dengan percobaan praktik lalu diskusi. Pengalaman tidak disyaratkan, tetapi kami memprioritaskan yang belum pernah mengikuti kursus kami.\n\nPembahasan: لا نطلب خبرة سابقة meniadakan syarat pengalaman."
    },
    {
      "id": "ar4-19",
      "sectionId": "ar-listening",
      "prompt": "Rekaman 5 · مَن له الأولوية عند تساوي الظروف؟",
      "options": [
        "مشارك في كل دورة سابقة",
        "صاحب أقدم شهادة حصرًا",
        "متقدّم جديد على دورات الجهة"
      ],
      "correctIndex": 2,
      "explanation": "Naskah audio: تبدأ الورشة بتجربة عملية تليها مناقشة. لا نطلب خبرة سابقة، لكننا نعطي الأولوية لمن لم يشارك في دوراتنا من قبل.\nArti: Lokakarya dimulai dengan percobaan praktik lalu diskusi. Pengalaman tidak disyaratkan, tetapi kami memprioritaskan yang belum pernah mengikuti kursus kami.\n\nPembahasan: لم يشارك في دوراتنا membatasi kriteria pada riwayat kursus penyelenggara."
    },
    {
      "id": "ar4-20",
      "sectionId": "ar-listening",
      "prompt": "Rekaman 5 · Apa beda prioritas dan larangan dalam pengumuman ini?",
      "options": [
        "Alumni tidak otomatis dilarang",
        "Semua pendaftar pasti diterima",
        "Semua alumni ditolak"
      ],
      "correctIndex": 0,
      "explanation": "Naskah audio: تبدأ الورشة بتجربة عملية تليها مناقشة. لا نطلب خبرة سابقة، لكننا نعطي الأولوية لمن لم يشارك في دوراتنا من قبل.\nArti: Lokakarya dimulai dengan percobaan praktik lalu diskusi. Pengalaman tidak disyaratkan, tetapi kami memprioritaskan yang belum pernah mengikuti kursus kami.\n\nPembahasan: الأولوية berarti didahulukan. Pengumuman tidak menjamin hasil seleksi."
    },
    {
      "id": "ar4-21",
      "sectionId": "ar-reading",
      "prompt": "كان المخبز يتخلّص مساءً من الخبز المتبقّي. ومنذ اتّفاقه مع جمعية محليّة صار يجمّده فور إغلاقه، لتوزّعه الجمعية في صباح اليوم التالي.\nما مصير الفائض قبل الاتفاق؟",
      "options": [
        "كان يُرسَل إلى المدارس",
        "كان يُباع مجمّدًا",
        "كان يُرمى"
      ],
      "correctIndex": 2,
      "explanation": "Arti: Toko roti dulu membuang roti tersisa setiap malam. Sejak bekerja sama dengan organisasi setempat, toko membekukannya segera setelah tutup agar organisasi itu membagikannya keesokan pagi.\n\nPembahasan: يتخلّص من dalam konteks ini berarti membuang sisa."
    },
    {
      "id": "ar4-22",
      "sectionId": "ar-reading",
      "prompt": "كان المخبز يتخلّص مساءً من الخبز المتبقّي. ومنذ اتّفاقه مع جمعية محليّة صار يجمّده فور إغلاقه، لتوزّعه الجمعية في صباح اليوم التالي.\nKapan roti mulai dibekukan dalam rutinitas baru?",
      "options": [
        "Sebelum dipanggang",
        "Saat dibagikan",
        "Segera setelah toko tutup"
      ],
      "correctIndex": 2,
      "explanation": "Arti: Toko roti dulu membuang roti tersisa setiap malam. Sejak bekerja sama dengan organisasi setempat, toko membekukannya segera setelah tutup agar organisasi itu membagikannya keesokan pagi.\n\nPembahasan: فور menunjukkan tindakan langsung setelah إغلاقه."
    },
    {
      "id": "ar4-23",
      "sectionId": "ar-reading",
      "prompt": "كان المخبز يتخلّص مساءً من الخبز المتبقّي. ومنذ اتّفاقه مع جمعية محليّة صار يجمّده فور إغلاقه، لتوزّعه الجمعية في صباح اليوم التالي.\nعلى ماذا تعود الهاء في لتوزّعه؟",
      "options": [
        "الخبز",
        "المخبز",
        "الاتفاق"
      ],
      "correctIndex": 0,
      "explanation": "Arti: Toko roti dulu membuang roti tersisa setiap malam. Sejak bekerja sama dengan organisasi setempat, toko membekukannya segera setelah tutup agar organisasi itu membagikannya keesokan pagi.\n\nPembahasan: Objek yang bisa dibagikan organisasi adalah roti, bukan kesepakatan."
    },
    {
      "id": "ar4-24",
      "sectionId": "ar-reading",
      "prompt": "كان المخبز يتخلّص مساءً من الخبز المتبقّي. ومنذ اتّفاقه مع جمعية محليّة صار يجمّده فور إغلاقه، لتوزّعه الجمعية في صباح اليوم التالي.\nApa fungsi لِـ pada لتوزّعه الجمعية؟",
      "options": [
        "Menandai kepemilikan",
        "Menyatakan tujuan pembekuan",
        "Menyatakan sumpah"
      ],
      "correctIndex": 1,
      "explanation": "Arti: Toko roti dulu membuang roti tersisa setiap malam. Sejak bekerja sama dengan organisasi setempat, toko membekukannya segera setelah tutup agar organisasi itu membagikannya keesokan pagi.\n\nPembahasan: Lam tujuan mendahului verba untuk menjelaskan maksud tindakan sebelumnya."
    },
    {
      "id": "ar4-25",
      "sectionId": "ar-reading",
      "prompt": "تأخّرت رحلة العودة، فخيّرت الشركة الركاب بين استرداد كامل المبلغ والانتظار مع وجبة مجانية. اختار نادر الانتظار لأن شراء تذكرة بديلة كان سيكلّفه ضعف ما دفعه.\nأيّ عرض يرتبط بالبقاء حتى الرحلة؟",
      "options": [
        "وجبة بلا مقابل",
        "تذكرتان مجانيتان",
        "استرداد نصف الثمن"
      ],
      "correctIndex": 0,
      "explanation": "Arti: Perjalanan pulang tertunda. Perusahaan menawarkan pengembalian penuh atau menunggu dengan makan gratis. Nadir memilih menunggu karena tiket pengganti akan berharga dua kali lipat.\n\nPembahasan: مع وجبة مجانية melekat pada pilihan menunggu."
    },
    {
      "id": "ar4-26",
      "sectionId": "ar-reading",
      "prompt": "تأخّرت رحلة العودة، فخيّرت الشركة الركاب بين استرداد كامل المبلغ والانتظار مع وجبة مجانية. اختار نادر الانتظار لأن شراء تذكرة بديلة كان سيكلّفه ضعف ما دفعه.\nBerapa pengembalian bagi yang membatalkan sesuai tawaran?",
      "options": [
        "Seluruh pembayaran",
        "Seperempat harga",
        "Hanya biaya makan"
      ],
      "correctIndex": 0,
      "explanation": "Arti: Perjalanan pulang tertunda. Perusahaan menawarkan pengembalian penuh atau menunggu dengan makan gratis. Nadir memilih menunggu karena tiket pengganti akan berharga dua kali lipat.\n\nPembahasan: كامل المبلغ berarti keseluruhan jumlah yang dibayar."
    },
    {
      "id": "ar4-27",
      "sectionId": "ar-reading",
      "prompt": "تأخّرت رحلة العودة، فخيّرت الشركة الركاب بين استرداد كامل المبلغ والانتظار مع وجبة مجانية. اختار نادر الانتظار لأن شراء تذكرة بديلة كان سيكلّفه ضعف ما دفعه.\nلو دفع نادر سبعين، فكم ثمن البديل؟",
      "options": [
        "مئة وأربعون",
        "مئة وخمسة",
        "خمسة وثلاثون"
      ],
      "correctIndex": 0,
      "explanation": "Arti: Perjalanan pulang tertunda. Perusahaan menawarkan pengembalian penuh atau menunggu dengan makan gratis. Nadir memilih menunggu karena tiket pengganti akan berharga dua kali lipat.\n\nPembahasan: ضعف menunjukkan dua kali nilai awal, yaitu 2 × 70."
    },
    {
      "id": "ar4-28",
      "sectionId": "ar-reading",
      "prompt": "تأخّرت رحلة العودة، فخيّرت الشركة الركاب بين استرداد كامل المبلغ والانتظار مع وجبة مجانية. اختار نادر الانتظار لأن شراء تذكرة بديلة كان سيكلّفه ضعف ما دفعه.\nApakah Nadir benar-benar membeli tiket pengganti?",
      "options": [
        "Ya, setelah makan",
        "Ya, sebelum ditawari pilihan",
        "Tidak, ia memilih menunggu"
      ],
      "correctIndex": 2,
      "explanation": "Arti: Perjalanan pulang tertunda. Perusahaan menawarkan pengembalian penuh atau menunggu dengan makan gratis. Nadir memilih menunggu karena tiket pengganti akan berharga dua kali lipat.\n\nPembahasan: كان سيكلّفه adalah biaya yang akan timbul jika ia mengambil pilihan lain."
    },
    {
      "id": "ar4-29",
      "sectionId": "ar-reading",
      "prompt": "في حينا بئران، إحداهما عميقة والأخرى ضحلة. جفّت الثانية في الصيف، فصار أهل الحيّ يعتمدون على الأولى إلى أن هطلت الأمطار.\nأيّ البئرين جفّت؟",
      "options": [
        "الضحلة",
        "كلتاهما",
        "العميقة"
      ],
      "correctIndex": 0,
      "explanation": "Arti: Di lingkungan kami ada dua sumur, satu dalam dan satu dangkal. Sumur kedua mengering pada musim panas sehingga warga bergantung pada sumur pertama hingga hujan turun.\n\nPembahasan: الثانية merujuk sumur yang disebut belakangan, yaitu الضحلة."
    },
    {
      "id": "ar4-30",
      "sectionId": "ar-reading",
      "prompt": "في حينا بئران، إحداهما عميقة والأخرى ضحلة. جفّت الثانية في الصيف، فصار أهل الحيّ يعتمدون على الأولى إلى أن هطلت الأمطار.\nBentuk apa yang menunjukkan jumlah sumur?",
      "options": [
        "حينا",
        "الأمطار",
        "بئران"
      ],
      "correctIndex": 2,
      "explanation": "Arti: Di lingkungan kami ada dua sumur, satu dalam dan satu dangkal. Sumur kedua mengering pada musim panas sehingga warga bergantung pada sumur pertama hingga hujan turun.\n\nPembahasan: Akhiran ان menandai nomina ganda nominatif dari بئر."
    },
    {
      "id": "ar4-31",
      "sectionId": "ar-reading",
      "prompt": "في حينا بئران، إحداهما عميقة والأخرى ضحلة. جفّت الثانية في الصيف، فصار أهل الحيّ يعتمدون على الأولى إلى أن هطلت الأمطار.\nما الحدّ الزمني للاعتماد المذكور؟",
      "options": [
        "حفر بئر ثالثة",
        "بداية الصيف",
        "هطول المطر"
      ],
      "correctIndex": 2,
      "explanation": "Arti: Di lingkungan kami ada dua sumur, satu dalam dan satu dangkal. Sumur kedua mengering pada musim panas sehingga warga bergantung pada sumur pertama hingga hujan turun.\n\nPembahasan: إلى أن menandai akhir periode yang diceritakan."
    },
    {
      "id": "ar4-32",
      "sectionId": "ar-reading",
      "prompt": "في حينا بئران، إحداهما عميقة والأخرى ضحلة. جفّت الثانية في الصيف، فصار أهل الحيّ يعتمدون على الأولى إلى أن هطلت الأمطار.\nMengapa teks memakai الأولى dalam bentuk feminin?",
      "options": [
        "بئر secara gramatikal feminin",
        "Semua bilangan selalu feminin",
        "Karena أهل feminin"
      ],
      "correctIndex": 0,
      "explanation": "Arti: Di lingkungan kami ada dua sumur, satu dalam dan satu dangkal. Sumur kedua mengering pada musim panas sehingga warga bergantung pada sumur pertama hingga hujan turun.\n\nPembahasan: Ordinal mengikuti jenis gramatikal nomina بئر yang dirujuk."
    },
    {
      "id": "ar4-33",
      "sectionId": "ar-reading",
      "prompt": "لم يكتفِ خالد بتسجيل نطق الكلمات، بل قارن تسجيله بنطق المذيع، ودوّن المواضع التي اختلفا فيها. وبعد أسبوع أعاد تسجيل الكلمات نفسها دون النظر إلى ملاحظاته.\nما المرجع الصوتي الذي استعان به خالد؟",
      "options": [
        "نطق المذيع",
        "تسجيل زميله",
        "صوت المدرّس"
      ],
      "correctIndex": 0,
      "explanation": "Arti: Khalid tidak sekadar merekam pelafalan kata. Ia membandingkannya dengan pelafalan penyiar dan mencatat perbedaan. Seminggu kemudian ia merekam ulang kata yang sama tanpa melihat catatan.\n\nPembahasan: قارن ... بـ memperkenalkan acuan pembanding setelah باء."
    },
    {
      "id": "ar4-34",
      "sectionId": "ar-reading",
      "prompt": "لم يكتفِ خالد بتسجيل نطق الكلمات، بل قارن تسجيله بنطق المذيع، ودوّن المواضع التي اختلفا فيها. وبعد أسبوع أعاد تسجيل الكلمات نفسها دون النظر إلى ملاحظاته.\nApa makna لم يكتفِ ... بل dalam strategi Khalid?",
      "options": [
        "Ia melakukan langkah tambahan",
        "Ia sama sekali tidak merekam",
        "Ia berhenti sebelum membandingkan"
      ],
      "correctIndex": 0,
      "explanation": "Arti: Khalid tidak sekadar merekam pelafalan kata. Ia membandingkannya dengan pelafalan penyiar dan mencatat perbedaan. Seminggu kemudian ia merekam ulang kata yang sama tanpa melihat catatan.\n\nPembahasan: Negasi mengenai kecukupan satu langkah, bukan terjadinya rekaman."
    },
    {
      "id": "ar4-35",
      "sectionId": "ar-reading",
      "prompt": "لم يكتفِ خالد بتسجيل نطق الكلمات، بل قارن تسجيله بنطق المذيع، ودوّن المواضع التي اختلفا فيها. وبعد أسبوع أعاد تسجيل الكلمات نفسها دون النظر إلى ملاحظاته.\nما الذي بقي ثابتًا في المحاولة الثانية؟",
      "options": [
        "النظر إلى الدفتر",
        "عدد الأخطاء",
        "الكلمات المختارة"
      ],
      "correctIndex": 2,
      "explanation": "Arti: Khalid tidak sekadar merekam pelafalan kata. Ia membandingkannya dengan pelafalan penyiar dan mencatat perbedaan. Seminggu kemudian ia merekam ulang kata yang sama tanpa melihat catatan.\n\nPembahasan: نفسها menegaskan kata yang identik. Jumlah kesalahan tidak dilaporkan."
    },
    {
      "id": "ar4-36",
      "sectionId": "ar-reading",
      "prompt": "لم يكتفِ خالد بتسجيل نطق الكلمات، بل قارن تسجيله بنطق المذيع، ودوّن المواضع التي اختلفا فيها. وبعد أسبوع أعاد تسجيل الكلمات نفسها دون النظر إلى ملاحظاته.\nKesimpulan mana yang belum didukung catatan Khalid?",
      "options": [
        "Ia mengulang setelah sepekan",
        "Ia mencatat perbedaan",
        "Semua kesalahan hilang"
      ],
      "correctIndex": 2,
      "explanation": "Arti: Khalid tidak sekadar merekam pelafalan kata. Ia membandingkannya dengan pelafalan penyiar dan mencatat perbedaan. Seminggu kemudian ia merekam ulang kata yang sama tanpa melihat catatan.\n\nPembahasan: Teks menjelaskan metode tanpa melaporkan hasil rekaman kedua."
    },
    {
      "id": "ar4-37",
      "sectionId": "ar-reading",
      "prompt": "تستقبل العيادة المراجعين بالحجز المسبق فقط، ويُستثنى من ذلك من تستدعي حالته تدخّلًا عاجلًا. ومن تعذّر عليه الحضور فعليه إلغاء حجزه قبل الموعد بساعتين على الأقل.\nمَن يُقبل من غير حجز؟",
      "options": [
        "من تأخّر عن موعده",
        "كل مراجع جديد",
        "صاحب الحالة العاجلة"
      ],
      "correctIndex": 2,
      "explanation": "Arti: Klinik hanya menerima pasien dengan reservasi kecuali yang membutuhkan penanganan segera. Pasien yang berhalangan wajib membatalkan sedikitnya dua jam sebelumnya.\n\nPembahasan: يُستثنى memperkenalkan pengecualian bagi kondisi mendesak."
    },
    {
      "id": "ar4-38",
      "sectionId": "ar-reading",
      "prompt": "تستقبل العيادة المراجعين بالحجز المسبق فقط، ويُستثنى من ذلك من تستدعي حالته تدخّلًا عاجلًا. ومن تعذّر عليه الحضور فعليه إلغاء حجزه قبل الموعد بساعتين على الأقل.\nUntuk janji pukul 16.30, kapan batas akhir pembatalan?",
      "options": [
        "16.00",
        "14.30",
        "15.30"
      ],
      "correctIndex": 1,
      "explanation": "Arti: Klinik hanya menerima pasien dengan reservasi kecuali yang membutuhkan penanganan segera. Pasien yang berhalangan wajib membatalkan sedikitnya dua jam sebelumnya.\n\nPembahasan: بساعتين على الأقل mensyaratkan jarak minimal dua jam."
    },
    {
      "id": "ar4-39",
      "sectionId": "ar-reading",
      "prompt": "تستقبل العيادة المراجعين بالحجز المسبق فقط، ويُستثنى من ذلك من تستدعي حالته تدخّلًا عاجلًا. ومن تعذّر عليه الحضور فعليه إلغاء حجزه قبل الموعد بساعتين على الأقل.\nأيّ عبارة تفيد الإلزام في تعليمات العيادة؟",
      "options": [
        "فعليه إلغاء حجزه",
        "من تعذّر عليه الحضور",
        "تستقبل العيادة"
      ],
      "correctIndex": 0,
      "explanation": "Arti: Klinik hanya menerima pasien dengan reservasi kecuali yang membutuhkan penanganan segera. Pasien yang berhalangan wajib membatalkan sedikitnya dua jam sebelumnya.\n\nPembahasan: على diikuti pronomina dan tindakan menyatakan kewajiban orang tersebut."
    },
    {
      "id": "ar4-40",
      "sectionId": "ar-reading",
      "prompt": "تستقبل العيادة المراجعين بالحجز المسبق فقط، ويُستثنى من ذلك من تستدعي حالته تدخّلًا عاجلًا. ومن تعذّر عليه الحضور فعليه إلغاء حجزه قبل الموعد بساعتين على الأقل.\nMakna kontekstual تعذّر عليه الحضور adalah apa?",
      "options": [
        "Ia berhalangan hadir",
        "Ia sudah mengonfirmasi",
        "Ia meminta datang lebih awal"
      ],
      "correctIndex": 0,
      "explanation": "Arti: Klinik hanya menerima pasien dengan reservasi kecuali yang membutuhkan penanganan segera. Pasien yang berhalangan wajib membatalkan sedikitnya dua jam sebelumnya.\n\nPembahasan: تعذّر menunjukkan sesuatu sulit atau tidak mungkin dilakukan, di sini menghadiri janji."
    },
    {
      "id": "ar4-w1",
      "sectionId": "ar-writing",
      "answerType": "text",
      "prompt": "Ubah hanya subjek dan verba ke bentuk ganda feminin. Biarkan objek tetap tunggal.\nالممرضة تفحص المريضة",
      "options": [],
      "correctIndex": -1,
      "acceptedAnswers": [
        "الممرضتان تفحصان المريضة"
      ],
      "explanation": "Dua perawat memeriksa pasien perempuan itu. Subjek ganda di awal memerlukan تفحصان. Objek tetap tunggal."
    },
    {
      "id": "ar4-w2",
      "sectionId": "ar-writing",
      "answerType": "text",
      "prompt": "Ubah pernyataan ini menjadi pertanyaan ya atau tidak memakai هل di awal dan pertahankan seluruh kata.\nوصل البريد في موعده",
      "options": [],
      "correctIndex": -1,
      "acceptedAnswers": [
        "هل وصل البريد في موعده"
      ],
      "explanation": "Apakah surat tiba tepat waktu? هل diletakkan sebelum verba untuk meminta konfirmasi."
    },
    {
      "id": "ar4-w3",
      "sectionId": "ar-writing",
      "answerType": "text",
      "prompt": "Ubah لا يزال menjadi ما زال dan pertahankan makna kalimat. Pertahankan subjek.\nالطريق لا يزال مفتوحًا",
      "options": [],
      "correctIndex": -1,
      "acceptedAnswers": [
        "ما زال الطريق مفتوحا",
        "الطريق ما زال مفتوحا"
      ],
      "explanation": "Jalan masih terbuka. ما زال menyatakan keberlanjutan dengan predikat mansub مفتوحًا."
    },
    {
      "id": "ar4-w4",
      "sectionId": "ar-writing",
      "answerType": "text",
      "prompt": "Gabungkan dengan الذي dan hilangkan objek yang berulang memakai pronomina terikat.\nهذا هو المفتاح / فقدت المفتاح أمس",
      "options": [],
      "correctIndex": -1,
      "acceptedAnswers": [
        "هذا هو المفتاح الذي فقدته أمس"
      ],
      "explanation": "Inilah kunci yang hilang dari saya kemarin. ـه pada فقدته merujuk kembali ke المفتاح."
    },
    {
      "id": "ar4-w5",
      "sectionId": "ar-writing",
      "answerType": "text",
      "prompt": "Jawab memakai hanya bentuk superlatif dari كبير untuk melengkapi kalimat.\nهذه ___ مدينة في المنطقة",
      "options": [],
      "correctIndex": -1,
      "acceptedAnswers": [
        "أكبر"
      ],
      "explanation": "Ini kota terbesar di kawasan tersebut. Pola أفعل menghasilkan أكبر sebelum nomina tak tentu."
    },
    {
      "id": "ar4-w6",
      "sectionId": "ar-writing",
      "answerType": "text",
      "prompt": "Tulis larangan kepada satu laki-laki memakai لا dan verba yang sama. Hilangkan أنت.\nأنت ترمي الورق هنا",
      "options": [],
      "correctIndex": -1,
      "acceptedAnswers": [
        "لا ترم الورق هنا"
      ],
      "explanation": "Jangan membuang kertas di sini. لا larangan menjazmkan ترمي sehingga ي akhir hilang."
    },
    {
      "id": "ar4-w7",
      "sectionId": "ar-writing",
      "answerType": "text",
      "prompt": "Susun mulai dengan بعد أن dan pertahankan masing-masing frasa.\nخرجنا / بعد أن / من القاعة / انتهى العرض",
      "options": [],
      "correctIndex": -1,
      "acceptedAnswers": [
        "بعد أن انتهى العرض خرجنا من القاعة"
      ],
      "explanation": "Setelah pertunjukan selesai kami keluar dari ruangan. Klausa waktu mendahului klausa utama."
    },
    {
      "id": "ar4-w8",
      "sectionId": "ar-writing",
      "answerType": "text",
      "prompt": "Ubah objek menjadi dua buku tertentu tanpa mengubah kata lain.\nقرأت الكتاب في القطار",
      "options": [],
      "correctIndex": -1,
      "acceptedAnswers": [
        "قرأت الكتابين في القطار"
      ],
      "explanation": "Saya membaca kedua buku di kereta. Objek ganda mansub berakhiran ين."
    },
    {
      "id": "ar4-w9",
      "sectionId": "ar-writing",
      "answerType": "text",
      "prompt": "Ganti frasa milik direktur dengan akhiran milik mereka laki-laki pada مكتب.\nهذا مكتب المدير",
      "options": [],
      "correctIndex": -1,
      "acceptedAnswers": [
        "هذا مكتبهم"
      ],
      "explanation": "Ini kantor mereka. Pronomina هم melekat langsung pada مكتب menggantikan pemilik."
    },
    {
      "id": "ar4-w10",
      "sectionId": "ar-writing",
      "answerType": "text",
      "prompt": "Hubungkan dengan لكي dan hilangkan أريد أن. Pertahankan subjek dan urutan.\nأستيقظ مبكرًا / أريد أن ألحق بالحافلة",
      "options": [],
      "correctIndex": -1,
      "acceptedAnswers": [
        "أستيقظ مبكرا لكي ألحق بالحافلة"
      ],
      "explanation": "Saya bangun pagi agar sempat naik bus. لكي langsung mendahului verba tujuan ألحق."
    }
  ]
};
