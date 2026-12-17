import type { Quiz } from "./catalog";
export const arabic2Practice: Quiz = {
  "id": "arabic-2-practice-a",
  "title": "Bahasa Arab Level 2 · Latihan Lengkap A",
  "description": "50 soal bahasa Arab baku tingkat dasar lanjutan. Pahami cerita pendek, waktu, arah, dan perubahan bentuk kata. Level internal engeng.",
  "language": "ar",
  "level": "beginner",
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
      "audio": "/materials/arabic2/listening-a.mp3"
    },
    {
      "id": "ar-reading",
      "groupId": "reading",
      "groupTitle": "Reading · القراءة",
      "title": "Reading · القراءة",
      "shortTitle": "Reading",
      "durationMinutes": 25,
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
      "id": "ar2-1",
      "sectionId": "ar-listening",
      "prompt": "Rekaman 1 · Kapan pembicara keluar rumah?",
      "options": [
        "Pukul tujuh pagi",
        "Pukul delapan pagi",
        "Pukul tujuh malam"
      ],
      "correctIndex": 0,
      "explanation": "Naskah audio: أَخْرُجُ مِنَ الْبَيْتِ فِي السَّابِعَةِ صَبَاحًا. أَمْشِي إِلَى الْمَدْرَسَةِ مَعَ أَخِي، وَنَصِلُ بَعْدَ رُبْعِ سَاعَةٍ.\nArti: Saya keluar rumah pukul tujuh pagi. Saya berjalan ke sekolah bersama saudara laki-laki saya dan kami tiba seperempat jam kemudian.\n\nPembahasan: السابعة berarti pukul tujuh dan صباحًا menandai pagi."
    },
    {
      "id": "ar2-2",
      "sectionId": "ar-listening",
      "prompt": "Rekaman 1 · Bagaimana ia ke sekolah?",
      "options": [
        "Bersepeda",
        "Berjalan kaki",
        "Naik bus"
      ],
      "correctIndex": 1,
      "explanation": "Naskah audio: أَخْرُجُ مِنَ الْبَيْتِ فِي السَّابِعَةِ صَبَاحًا. أَمْشِي إِلَى الْمَدْرَسَةِ مَعَ أَخِي، وَنَصِلُ بَعْدَ رُبْعِ سَاعَةٍ.\nArti: Saya keluar rumah pukul tujuh pagi. Saya berjalan ke sekolah bersama saudara laki-laki saya dan kami tiba seperempat jam kemudian.\n\nPembahasan: أمشي berarti saya berjalan, sedangkan أركب berarti saya menaiki kendaraan."
    },
    {
      "id": "ar2-3",
      "sectionId": "ar-listening",
      "prompt": "Rekaman 1 · مَعَ مَنْ يَذْهَبُ؟",
      "options": [
        "مَعَ صَدِيقِهِ",
        "مَعَ أَبِيهِ",
        "مَعَ أَخِيهِ"
      ],
      "correctIndex": 2,
      "explanation": "Naskah audio: أَخْرُجُ مِنَ الْبَيْتِ فِي السَّابِعَةِ صَبَاحًا. أَمْشِي إِلَى الْمَدْرَسَةِ مَعَ أَخِي، وَنَصِلُ بَعْدَ رُبْعِ سَاعَةٍ.\nArti: Saya keluar rumah pukul tujuh pagi. Saya berjalan ke sekolah bersama saudara laki-laki saya dan kami tiba seperempat jam kemudian.\n\nPembahasan: أخي berarti saudara laki-laki saya. Dalam jawaban tentang orang ketiga, bentuknya menjadi أخيه setelah مع."
    },
    {
      "id": "ar2-4",
      "sectionId": "ar-listening",
      "prompt": "Rekaman 1 · Pukul berapa mereka tiba?",
      "options": [
        "07.30",
        "07.45",
        "07.15"
      ],
      "correctIndex": 2,
      "explanation": "Naskah audio: أَخْرُجُ مِنَ الْبَيْتِ فِي السَّابِعَةِ صَبَاحًا. أَمْشِي إِلَى الْمَدْرَسَةِ مَعَ أَخِي، وَنَصِلُ بَعْدَ رُبْعِ سَاعَةٍ.\nArti: Saya keluar rumah pukul tujuh pagi. Saya berjalan ke sekolah bersama saudara laki-laki saya dan kami tiba seperempat jam kemudian.\n\nPembahasan: ربع ساعة adalah 15 menit. Tambahkan ke waktu berangkat pukul tujuh."
    },
    {
      "id": "ar2-5",
      "sectionId": "ar-listening",
      "prompt": "Rekaman 2 · Kapan Salma pergi berbelanja?",
      "options": [
        "Kemarin",
        "Besok",
        "Hari ini"
      ],
      "correctIndex": 0,
      "explanation": "Naskah audio: ذَهَبَتْ سَلْمَى إِلَى السُّوقِ أَمْسِ. اشْتَرَتْ كِيلُوَيْنِ مِنَ التُّفَّاحِ، وَلَمْ تَشْتَرِ الْعِنَبَ لِأَنَّهُ غَالٍ.\nArti: Salma pergi ke pasar kemarin. Ia membeli dua kilogram apel dan tidak membeli anggur karena mahal.\n\nPembahasan: أمس berarti kemarin. ذهبت juga menunjukkan peristiwa lampau."
    },
    {
      "id": "ar2-6",
      "sectionId": "ar-listening",
      "prompt": "Rekaman 2 · أَيْنَ ذَهَبَتْ سَلْمَى؟",
      "options": [
        "إِلَى الْمَدْرَسَةِ",
        "إِلَى الْمَطْعَمِ",
        "إِلَى السُّوقِ"
      ],
      "correctIndex": 2,
      "explanation": "Naskah audio: ذَهَبَتْ سَلْمَى إِلَى السُّوقِ أَمْسِ. اشْتَرَتْ كِيلُوَيْنِ مِنَ التُّفَّاحِ، وَلَمْ تَشْتَرِ الْعِنَبَ لِأَنَّهُ غَالٍ.\nArti: Salma pergi ke pasar kemarin. Ia membeli dua kilogram apel dan tidak membeli anggur karena mahal.\n\nPembahasan: إلى menandai tujuan dan السوق berarti pasar."
    },
    {
      "id": "ar2-7",
      "sectionId": "ar-listening",
      "prompt": "Rekaman 2 · Apa yang ia beli?",
      "options": [
        "Satu kilogram apel",
        "Dua kilogram anggur",
        "Dua kilogram apel"
      ],
      "correctIndex": 2,
      "explanation": "Naskah audio: ذَهَبَتْ سَلْمَى إِلَى السُّوقِ أَمْسِ. اشْتَرَتْ كِيلُوَيْنِ مِنَ التُّفَّاحِ، وَلَمْ تَشْتَرِ الْعِنَبَ لِأَنَّهُ غَالٍ.\nArti: Salma pergi ke pasar kemarin. Ia membeli dua kilogram apel dan tidak membeli anggur karena mahal.\n\nPembahasan: كيلوين adalah bentuk ganda. التفاح adalah apel, sedangkan العنب adalah anggur."
    },
    {
      "id": "ar2-8",
      "sectionId": "ar-listening",
      "prompt": "Rekaman 2 · Mengapa ia tidak membeli anggur?",
      "options": [
        "Ia tidak suka anggur",
        "Harganya mahal",
        "Sudah habis"
      ],
      "correctIndex": 1,
      "explanation": "Naskah audio: ذَهَبَتْ سَلْمَى إِلَى السُّوقِ أَمْسِ. اشْتَرَتْ كِيلُوَيْنِ مِنَ التُّفَّاحِ، وَلَمْ تَشْتَرِ الْعِنَبَ لِأَنَّهُ غَالٍ.\nArti: Salma pergi ke pasar kemarin. Ia membeli dua kilogram apel dan tidak membeli anggur karena mahal.\n\nPembahasan: لأنه memperkenalkan alasan. غالٍ berarti mahal."
    },
    {
      "id": "ar2-9",
      "sectionId": "ar-listening",
      "prompt": "Rekaman 3 · Dengan siapa Ali akan bertemu?",
      "options": [
        "Dokter",
        "Teman",
        "Guru"
      ],
      "correctIndex": 0,
      "explanation": "Naskah audio: يَا عَلِيّ، مَوْعِدُكَ مَعَ الطَّبِيبِ يَوْمَ الثُّلَاثَاءِ فِي السَّاعَةِ الْعَاشِرَةِ. تَعَالَ قَبْلَ الْمَوْعِدِ بِعَشْرِ دَقَائِقَ، وَأَحْضِرْ بَطَاقَتَكَ.\nArti: Ali, jadwalmu dengan dokter hari Selasa pukul sepuluh. Datanglah sepuluh menit lebih awal dan bawalah kartumu.\n\nPembahasan: مع الطبيب berarti dengan dokter. Ali adalah penerima pesan."
    },
    {
      "id": "ar2-10",
      "sectionId": "ar-listening",
      "prompt": "Rekaman 3 · فِي أَيِّ يَوْمٍ الْمَوْعِدُ؟",
      "options": [
        "الْخَمِيسِ",
        "الثُّلَاثَاءِ",
        "الْإِثْنَيْنِ"
      ],
      "correctIndex": 1,
      "explanation": "Naskah audio: يَا عَلِيّ، مَوْعِدُكَ مَعَ الطَّبِيبِ يَوْمَ الثُّلَاثَاءِ فِي السَّاعَةِ الْعَاشِرَةِ. تَعَالَ قَبْلَ الْمَوْعِدِ بِعَشْرِ دَقَائِقَ، وَأَحْضِرْ بَطَاقَتَكَ.\nArti: Ali, jadwalmu dengan dokter hari Selasa pukul sepuluh. Datanglah sepuluh menit lebih awal dan bawalah kartumu.\n\nPembahasan: الثلاثاء adalah Selasa. الاثنين berarti Senin dan الخميس berarti Kamis."
    },
    {
      "id": "ar2-11",
      "sectionId": "ar-listening",
      "prompt": "Rekaman 3 · Pukul berapa Ali diminta tiba?",
      "options": [
        "09.50",
        "10.10",
        "10.00"
      ],
      "correctIndex": 0,
      "explanation": "Naskah audio: يَا عَلِيّ، مَوْعِدُكَ مَعَ الطَّبِيبِ يَوْمَ الثُّلَاثَاءِ فِي السَّاعَةِ الْعَاشِرَةِ. تَعَالَ قَبْلَ الْمَوْعِدِ بِعَشْرِ دَقَائِقَ، وَأَحْضِرْ بَطَاقَتَكَ.\nArti: Ali, jadwalmu dengan dokter hari Selasa pukul sepuluh. Datanglah sepuluh menit lebih awal dan bawalah kartumu.\n\nPembahasan: قبل berarti sebelum, sehingga sepuluh menit dikurangi dari pukul sepuluh."
    },
    {
      "id": "ar2-12",
      "sectionId": "ar-listening",
      "prompt": "Rekaman 3 · Apa yang harus dibawa?",
      "options": [
        "Buku",
        "Kartu",
        "Obat"
      ],
      "correctIndex": 1,
      "explanation": "Naskah audio: يَا عَلِيّ، مَوْعِدُكَ مَعَ الطَّبِيبِ يَوْمَ الثُّلَاثَاءِ فِي السَّاعَةِ الْعَاشِرَةِ. تَعَالَ قَبْلَ الْمَوْعِدِ بِعَشْرِ دَقَائِقَ، وَأَحْضِرْ بَطَاقَتَكَ.\nArti: Ali, jadwalmu dengan dokter hari Selasa pukul sepuluh. Datanglah sepuluh menit lebih awal dan bawalah kartumu.\n\nPembahasan: أحضر adalah perintah untuk membawa. Akhiran ك pada بطاقتك berarti milikmu."
    },
    {
      "id": "ar2-13",
      "sectionId": "ar-listening",
      "prompt": "Rekaman 4 · Apa instruksi pertama?",
      "options": [
        "Belok kiri",
        "Berjalan lurus",
        "Belok kanan"
      ],
      "correctIndex": 1,
      "explanation": "Naskah audio: اِمْشِ مُسْتَقِيمًا حَتَّى تَصِلَ إِلَى الْمَسْجِدِ، ثُمَّ انْعَطِفْ يَسَارًا. سَتَجِدُ الصَّيْدَلِيَّةَ بَيْنَ الْمَخْبَزِ وَالْمَصْرِفِ.\nArti: Berjalanlah lurus sampai masjid, lalu belok kiri. Kamu akan menemukan apotek di antara toko roti dan bank.\n\nPembahasan: امش مستقيمًا berarti berjalan lurus. Perintah belok baru disebut setelah ثم."
    },
    {
      "id": "ar2-14",
      "sectionId": "ar-listening",
      "prompt": "Rekaman 4 · Di mana pendengar harus berbelok?",
      "options": [
        "Di masjid",
        "Di toko roti",
        "Di bank"
      ],
      "correctIndex": 0,
      "explanation": "Naskah audio: اِمْشِ مُسْتَقِيمًا حَتَّى تَصِلَ إِلَى الْمَسْجِدِ، ثُمَّ انْعَطِفْ يَسَارًا. سَتَجِدُ الصَّيْدَلِيَّةَ بَيْنَ الْمَخْبَزِ وَالْمَصْرِفِ.\nArti: Berjalanlah lurus sampai masjid, lalu belok kiri. Kamu akan menemukan apotek di antara toko roti dan bank.\n\nPembahasan: حتى تصل إلى المسجد menetapkan masjid sebagai batas perjalanan lurus."
    },
    {
      "id": "ar2-15",
      "sectionId": "ar-listening",
      "prompt": "Rekaman 4 · إِلَى أَيِّ جِهَةٍ يَنْعَطِفُ؟",
      "options": [
        "إِلَى الْيَسَارِ",
        "إِلَى الْخَلْفِ",
        "إِلَى الْيَمِينِ"
      ],
      "correctIndex": 0,
      "explanation": "Naskah audio: اِمْشِ مُسْتَقِيمًا حَتَّى تَصِلَ إِلَى الْمَسْجِدِ، ثُمَّ انْعَطِفْ يَسَارًا. سَتَجِدُ الصَّيْدَلِيَّةَ بَيْنَ الْمَخْبَزِ وَالْمَصْرِفِ.\nArti: Berjalanlah lurus sampai masjid, lalu belok kiri. Kamu akan menemukan apotek di antara toko roti dan bank.\n\nPembahasan: يسارًا berarti ke kiri. Lawannya adalah يمينًا, ke kanan."
    },
    {
      "id": "ar2-16",
      "sectionId": "ar-listening",
      "prompt": "Rekaman 4 · Apa yang terletak di antara toko roti dan bank?",
      "options": [
        "Pasar",
        "Apotek",
        "Masjid"
      ],
      "correctIndex": 1,
      "explanation": "Naskah audio: اِمْشِ مُسْتَقِيمًا حَتَّى تَصِلَ إِلَى الْمَسْجِدِ، ثُمَّ انْعَطِفْ يَسَارًا. سَتَجِدُ الصَّيْدَلِيَّةَ بَيْنَ الْمَخْبَزِ وَالْمَصْرِفِ.\nArti: Berjalanlah lurus sampai masjid, lalu belok kiri. Kamu akan menemukan apotek di antara toko roti dan bank.\n\nPembahasan: الصيدلية adalah apotek. بين menghubungkan dua bangunan yang mengapitnya."
    },
    {
      "id": "ar2-17",
      "sectionId": "ar-listening",
      "prompt": "Rekaman 5 · Apa rencana semula?",
      "options": [
        "Menonton film",
        "Bermain basket",
        "Bermain sepak bola"
      ],
      "correctIndex": 2,
      "explanation": "Naskah audio: كُنَّا نُرِيدُ أَنْ نَلْعَبَ كُرَةَ الْقَدَمِ فِي الْحَدِيقَةِ، لَكِنَّ الْمَطَرَ كَانَ شَدِيدًا. فَبَقِينَا فِي الْبَيْتِ وَشَاهَدْنَا مُبَارَاةً.\nArti: Kami ingin bermain sepak bola di taman, tetapi hujan deras. Jadi kami tinggal di rumah dan menonton pertandingan.\n\nPembahasan: كنا نريد berarti kami tadinya ingin. كرة القدم adalah sepak bola."
    },
    {
      "id": "ar2-18",
      "sectionId": "ar-listening",
      "prompt": "Rekaman 5 · Di mana mereka berencana bermain?",
      "options": [
        "Sekolah",
        "Rumah",
        "Taman"
      ],
      "correctIndex": 2,
      "explanation": "Naskah audio: كُنَّا نُرِيدُ أَنْ نَلْعَبَ كُرَةَ الْقَدَمِ فِي الْحَدِيقَةِ، لَكِنَّ الْمَطَرَ كَانَ شَدِيدًا. فَبَقِينَا فِي الْبَيْتِ وَشَاهَدْنَا مُبَارَاةً.\nArti: Kami ingin bermain sepak bola di taman, tetapi hujan deras. Jadi kami tinggal di rumah dan menonton pertandingan.\n\nPembahasan: في الحديقة menyebut lokasi rencana awal, sebelum kata لكنّ."
    },
    {
      "id": "ar2-19",
      "sectionId": "ar-listening",
      "prompt": "Rekaman 5 · Mengapa rencana berubah?",
      "options": [
        "Taman ditutup",
        "Hujan deras",
        "Cuaca panas"
      ],
      "correctIndex": 1,
      "explanation": "Naskah audio: كُنَّا نُرِيدُ أَنْ نَلْعَبَ كُرَةَ الْقَدَمِ فِي الْحَدِيقَةِ، لَكِنَّ الْمَطَرَ كَانَ شَدِيدًا. فَبَقِينَا فِي الْبَيْتِ وَشَاهَدْنَا مُبَارَاةً.\nArti: Kami ingin bermain sepak bola di taman, tetapi hujan deras. Jadi kami tinggal di rumah dan menonton pertandingan.\n\nPembahasan: المطر berarti hujan dan شديدًا menerangkan intensitasnya."
    },
    {
      "id": "ar2-20",
      "sectionId": "ar-listening",
      "prompt": "Rekaman 5 · مَاذَا فَعَلُوا فِي الْبَيْتِ؟",
      "options": [
        "لَعِبُوا كُرَةَ الْقَدَمِ",
        "قَرَؤُوا كِتَابًا",
        "شَاهَدُوا مُبَارَاةً"
      ],
      "correctIndex": 2,
      "explanation": "Naskah audio: كُنَّا نُرِيدُ أَنْ نَلْعَبَ كُرَةَ الْقَدَمِ فِي الْحَدِيقَةِ، لَكِنَّ الْمَطَرَ كَانَ شَدِيدًا. فَبَقِينَا فِي الْبَيْتِ وَشَاهَدْنَا مُبَارَاةً.\nArti: Kami ingin bermain sepak bola di taman, tetapi hujan deras. Jadi kami tinggal di rumah dan menonton pertandingan.\n\nPembahasan: شاهدنا berarti kami menonton. Saat diceritakan sebagai mereka, bentuknya شاهدوا."
    },
    {
      "id": "ar2-21",
      "sectionId": "ar-reading",
      "prompt": "تَسْكُنُ لَيْلَى فِي شَقَّةٍ صَغِيرَةٍ فِي الطَّابِقِ الثَّانِي. فِيهَا غُرْفَتَانِ وَمَطْبَخٌ. تُحِبُّهَا لِأَنَّهَا قَرِيبَةٌ مِنَ الْجَامِعَةِ.\nDi lantai berapa Laila tinggal?",
      "options": [
        "Pertama",
        "Ketiga",
        "Kedua"
      ],
      "correctIndex": 2,
      "explanation": "Arti: Laila tinggal di apartemen kecil di lantai dua. Di dalamnya ada dua kamar dan dapur. Ia menyukainya karena dekat dengan universitas.\n\nPembahasan: الثاني menunjukkan urutan kedua, sedangkan الثالث berarti ketiga."
    },
    {
      "id": "ar2-22",
      "sectionId": "ar-reading",
      "prompt": "تَسْكُنُ لَيْلَى فِي شَقَّةٍ صَغِيرَةٍ فِي الطَّابِقِ الثَّانِي. فِيهَا غُرْفَتَانِ وَمَطْبَخٌ. تُحِبُّهَا لِأَنَّهَا قَرِيبَةٌ مِنَ الْجَامِعَةِ.\nكَمْ غُرْفَةً فِي الشَّقَّةِ؟",
      "options": [
        "ثَلَاثُ غُرَفٍ",
        "غُرْفَتَانِ",
        "غُرْفَةٌ وَاحِدَةٌ"
      ],
      "correctIndex": 1,
      "explanation": "Arti: Laila tinggal di apartemen kecil di lantai dua. Di dalamnya ada dua kamar dan dapur. Ia menyukainya karena dekat dengan universitas.\n\nPembahasan: Akhiran ان pada غرفتان menunjukkan dua kamar. Dapur disebut terpisah."
    },
    {
      "id": "ar2-23",
      "sectionId": "ar-reading",
      "prompt": "تَسْكُنُ لَيْلَى فِي شَقَّةٍ صَغِيرَةٍ فِي الطَّابِقِ الثَّانِي. فِيهَا غُرْفَتَانِ وَمَطْبَخٌ. تُحِبُّهَا لِأَنَّهَا قَرِيبَةٌ مِنَ الْجَامِعَةِ.\nApa rujukan ها dalam فِيهَا؟",
      "options": [
        "Universitas",
        "Dapur",
        "Apartemen"
      ],
      "correctIndex": 2,
      "explanation": "Arti: Laila tinggal di apartemen kecil di lantai dua. Di dalamnya ada dua kamar dan dapur. Ia menyukainya karena dekat dengan universitas.\n\nPembahasan: Kamar dan dapur berada di dalam الشقة. Kata ini feminin tunggal sehingga dirujuk dengan ها."
    },
    {
      "id": "ar2-24",
      "sectionId": "ar-reading",
      "prompt": "تَسْكُنُ لَيْلَى فِي شَقَّةٍ صَغِيرَةٍ فِي الطَّابِقِ الثَّانِي. فِيهَا غُرْفَتَانِ وَمَطْبَخٌ. تُحِبُّهَا لِأَنَّهَا قَرِيبَةٌ مِنَ الْجَامِعَةِ.\nMengapa Laila menyukai tempat tinggalnya?",
      "options": [
        "Kamarnya luas",
        "Dekat kampus",
        "Sewanya murah"
      ],
      "correctIndex": 1,
      "explanation": "Arti: Laila tinggal di apartemen kecil di lantai dua. Di dalamnya ada dua kamar dan dapur. Ia menyukainya karena dekat dengan universitas.\n\nPembahasan: قريبة من berarti dekat dengan. Teks tidak menyebut biaya sewa."
    },
    {
      "id": "ar2-25",
      "sectionId": "ar-reading",
      "prompt": "يَفْتَحُ الْمَتْحَفُ أَبْوَابَهُ مِنَ التَّاسِعَةِ صَبَاحًا إِلَى الْخَامِسَةِ مَسَاءً كُلَّ يَوْمٍ إِلَّا الْجُمُعَةَ. ثَمَنُ التَّذْكِرَةِ عَشَرَةُ رِيَالَاتٍ، وَالدُّخُولُ مَجَّانِيٌّ لِلْأَطْفَالِ دُونَ السَّادِسَةِ.\nمَتَى يُغْلَقُ الْمَتْحَفُ طَوَالَ الْيَوْمِ؟",
      "options": [
        "يَوْمَ الْجُمُعَةِ",
        "يَوْمَ الْأَحَدِ",
        "يَوْمَ السَّبْتِ"
      ],
      "correctIndex": 0,
      "explanation": "Arti: Museum buka pukul sembilan pagi hingga lima sore setiap hari kecuali Jumat. Tiket sepuluh riyal dan anak di bawah enam tahun masuk gratis.\n\nPembahasan: إلا berarti kecuali. Jumat dikecualikan dari jadwal buka."
    },
    {
      "id": "ar2-26",
      "sectionId": "ar-reading",
      "prompt": "يَفْتَحُ الْمَتْحَفُ أَبْوَابَهُ مِنَ التَّاسِعَةِ صَبَاحًا إِلَى الْخَامِسَةِ مَسَاءً كُلَّ يَوْمٍ إِلَّا الْجُمُعَةَ. ثَمَنُ التَّذْكِرَةِ عَشَرَةُ رِيَالَاتٍ، وَالدُّخُولُ مَجَّانِيٌّ لِلْأَطْفَالِ دُونَ السَّادِسَةِ.\nKapan pengunjung dapat masuk?",
      "options": [
        "Senin pukul 08.00",
        "Jumat pukul 10.00",
        "Sabtu pukul 16.00"
      ],
      "correctIndex": 2,
      "explanation": "Arti: Museum buka pukul sembilan pagi hingga lima sore setiap hari kecuali Jumat. Tiket sepuluh riyal dan anak di bawah enam tahun masuk gratis.\n\nPembahasan: Sabtu termasuk hari buka dan pukul empat sore masih sebelum الخامسة مساءً."
    },
    {
      "id": "ar2-27",
      "sectionId": "ar-reading",
      "prompt": "يَفْتَحُ الْمَتْحَفُ أَبْوَابَهُ مِنَ التَّاسِعَةِ صَبَاحًا إِلَى الْخَامِسَةِ مَسَاءً كُلَّ يَوْمٍ إِلَّا الْجُمُعَةَ. ثَمَنُ التَّذْكِرَةِ عَشَرَةُ رِيَالَاتٍ، وَالدُّخُولُ مَجَّانِيٌّ لِلْأَطْفَالِ دُونَ السَّادِسَةِ.\nAnak mana yang masuk gratis?",
      "options": [
        "Usia lima tahun",
        "Usia tujuh tahun",
        "Usia enam tahun"
      ],
      "correctIndex": 0,
      "explanation": "Arti: Museum buka pukul sembilan pagi hingga lima sore setiap hari kecuali Jumat. Tiket sepuluh riyal dan anak di bawah enam tahun masuk gratis.\n\nPembahasan: دون السادسة berarti belum berusia enam tahun. Usia tepat enam tidak termasuk."
    },
    {
      "id": "ar2-28",
      "sectionId": "ar-reading",
      "prompt": "يَفْتَحُ الْمَتْحَفُ أَبْوَابَهُ مِنَ التَّاسِعَةِ صَبَاحًا إِلَى الْخَامِسَةِ مَسَاءً كُلَّ يَوْمٍ إِلَّا الْجُمُعَةَ. ثَمَنُ التَّذْكِرَةِ عَشَرَةُ رِيَالَاتٍ، وَالدُّخُولُ مَجَّانِيٌّ لِلْأَطْفَالِ دُونَ السَّادِسَةِ.\nBerapa biaya untuk dua orang dewasa dan seorang anak berusia empat tahun?",
      "options": [
        "10 riyal",
        "20 riyal",
        "30 riyal"
      ],
      "correctIndex": 1,
      "explanation": "Arti: Museum buka pukul sembilan pagi hingga lima sore setiap hari kecuali Jumat. Tiket sepuluh riyal dan anak di bawah enam tahun masuk gratis.\n\nPembahasan: Dua tiket dewasa masing-masing sepuluh riyal. Anak empat tahun masuk gratis."
    },
    {
      "id": "ar2-29",
      "sectionId": "ar-reading",
      "prompt": "يَا نُورُ، سَأَزُورُ جَدَّتِي بَعْدَ الدَّرْسِ، فَلَنْ أَتَنَاوَلَ الْغَدَاءَ فِي الْبَيْتِ. ضَعِي حِصَّتِي فِي الثَّلَّاجَةِ مِنْ فَضْلِكِ. سَأَعُودُ قَبْلَ الْمَغْرِبِ. أُخْتُكِ سَارَةُ.\nSiapa yang menulis pesan?",
      "options": [
        "Nenek",
        "Sarah",
        "Nur"
      ],
      "correctIndex": 1,
      "explanation": "Arti: Nur, aku akan mengunjungi nenek setelah pelajaran, jadi aku tidak akan makan siang di rumah. Tolong simpan bagianku di kulkas. Aku akan pulang sebelum magrib. Saudara perempuanmu, Sarah.\n\nPembahasan: يا نور adalah sapaan kepada penerima. أختك سارة di akhir menunjukkan pengirim."
    },
    {
      "id": "ar2-30",
      "sectionId": "ar-reading",
      "prompt": "يَا نُورُ، سَأَزُورُ جَدَّتِي بَعْدَ الدَّرْسِ، فَلَنْ أَتَنَاوَلَ الْغَدَاءَ فِي الْبَيْتِ. ضَعِي حِصَّتِي فِي الثَّلَّاجَةِ مِنْ فَضْلِكِ. سَأَعُودُ قَبْلَ الْمَغْرِبِ. أُخْتُكِ سَارَةُ.\nمَنْ سَتَزُورُ سَارَةُ؟",
      "options": [
        "أُخْتَهَا",
        "جَدَّتَهَا",
        "مُعَلِّمَتَهَا"
      ],
      "correctIndex": 1,
      "explanation": "Arti: Nur, aku akan mengunjungi nenek setelah pelajaran, jadi aku tidak akan makan siang di rumah. Tolong simpan bagianku di kulkas. Aku akan pulang sebelum magrib. Saudara perempuanmu, Sarah.\n\nPembahasan: جدتي berarti nenekku. Dalam sudut pandang orang ketiga menjadi جدتها, neneknya."
    },
    {
      "id": "ar2-31",
      "sectionId": "ar-reading",
      "prompt": "يَا نُورُ، سَأَزُورُ جَدَّتِي بَعْدَ الدَّرْسِ، فَلَنْ أَتَنَاوَلَ الْغَدَاءَ فِي الْبَيْتِ. ضَعِي حِصَّتِي فِي الثَّلَّاجَةِ مِنْ فَضْلِكِ. سَأَعُودُ قَبْلَ الْمَغْرِبِ. أُخْتُكِ سَارَةُ.\nApa tugas Nur?",
      "options": [
        "Menyimpan bagian makanan Sarah",
        "Membeli makan siang",
        "Menjemput nenek"
      ],
      "correctIndex": 0,
      "explanation": "Arti: Nur, aku akan mengunjungi nenek setelah pelajaran, jadi aku tidak akan makan siang di rumah. Tolong simpan bagianku di kulkas. Aku akan pulang sebelum magrib. Saudara perempuanmu, Sarah.\n\nPembahasan: ضعي adalah perintah kepada perempuan untuk meletakkan sesuatu. في الثلاجة berarti di dalam kulkas."
    },
    {
      "id": "ar2-32",
      "sectionId": "ar-reading",
      "prompt": "يَا نُورُ، سَأَزُورُ جَدَّتِي بَعْدَ الدَّرْسِ، فَلَنْ أَتَنَاوَلَ الْغَدَاءَ فِي الْبَيْتِ. ضَعِي حِصَّتِي فِي الثَّلَّاجَةِ مِنْ فَضْلِكِ. سَأَعُودُ قَبْلَ الْمَغْرِبِ. أُخْتُكِ سَارَةُ.\nApa fungsi لَنْ dalam pesan ini?",
      "options": [
        "Menyangkal tindakan mendatang",
        "Menyatakan larangan",
        "Menandai tindakan lampau"
      ],
      "correctIndex": 0,
      "explanation": "Arti: Nur, aku akan mengunjungi nenek setelah pelajaran, jadi aku tidak akan makan siang di rumah. Tolong simpan bagianku di kulkas. Aku akan pulang sebelum magrib. Saudara perempuanmu, Sarah.\n\nPembahasan: لن أتناول berarti saya tidak akan makan. Larangan kepada lawan bicara biasanya memakai لا الناهية."
    },
    {
      "id": "ar2-33",
      "sectionId": "ar-reading",
      "prompt": "فِي الْعَامِ الْمَاضِي كَانَ حَسَنٌ يَدْرُسُ وَحْدَهُ. الْآنَ يَجْتَمِعُ مَعَ زَمِيلَيْنِ مَرَّتَيْنِ فِي الْأُسْبُوعِ. يَقْرَأُ كُلُّ وَاحِدٍ مِنْهُمْ نَصًّا، ثُمَّ يَطْرَحُ سُؤَالًا عَلَى الْآخَرَيْنِ.\nBagaimana Hasan belajar tahun lalu?",
      "options": [
        "Sendirian",
        "Dengan dua teman",
        "Bersama guru"
      ],
      "correctIndex": 0,
      "explanation": "Arti: Tahun lalu Hasan belajar sendiri. Kini ia bertemu dua teman dua kali seminggu. Setiap orang membaca teks lalu mengajukan pertanyaan kepada dua orang lainnya.\n\nPembahasan: كان يدرس menunjukkan kebiasaan lampau. وحده berarti sendirian."
    },
    {
      "id": "ar2-34",
      "sectionId": "ar-reading",
      "prompt": "فِي الْعَامِ الْمَاضِي كَانَ حَسَنٌ يَدْرُسُ وَحْدَهُ. الْآنَ يَجْتَمِعُ مَعَ زَمِيلَيْنِ مَرَّتَيْنِ فِي الْأُسْبُوعِ. يَقْرَأُ كُلُّ وَاحِدٍ مِنْهُمْ نَصًّا، ثُمَّ يَطْرَحُ سُؤَالًا عَلَى الْآخَرَيْنِ.\nBerapa orang dalam kelompok termasuk Hasan?",
      "options": [
        "Dua",
        "Empat",
        "Tiga"
      ],
      "correctIndex": 2,
      "explanation": "Arti: Tahun lalu Hasan belajar sendiri. Kini ia bertemu dua teman dua kali seminggu. Setiap orang membaca teks lalu mengajukan pertanyaan kepada dua orang lainnya.\n\nPembahasan: زميلين adalah dua teman. Tambahkan Hasan untuk memperoleh jumlah anggota."
    },
    {
      "id": "ar2-35",
      "sectionId": "ar-reading",
      "prompt": "فِي الْعَامِ الْمَاضِي كَانَ حَسَنٌ يَدْرُسُ وَحْدَهُ. الْآنَ يَجْتَمِعُ مَعَ زَمِيلَيْنِ مَرَّتَيْنِ فِي الْأُسْبُوعِ. يَقْرَأُ كُلُّ وَاحِدٍ مِنْهُمْ نَصًّا، ثُمَّ يَطْرَحُ سُؤَالًا عَلَى الْآخَرَيْنِ.\nكَمْ مَرَّةً يَجْتَمِعُونَ فِي الْأُسْبُوعِ؟",
      "options": [
        "مَرَّتَيْنِ",
        "مَرَّةً وَاحِدَةً",
        "ثَلَاثَ مَرَّاتٍ"
      ],
      "correctIndex": 0,
      "explanation": "Arti: Tahun lalu Hasan belajar sendiri. Kini ia bertemu dua teman dua kali seminggu. Setiap orang membaca teks lalu mengajukan pertanyaan kepada dua orang lainnya.\n\nPembahasan: مرتين menyatakan dua kali. زميلين menerangkan jumlah teman, bukan frekuensi."
    },
    {
      "id": "ar2-36",
      "sectionId": "ar-reading",
      "prompt": "فِي الْعَامِ الْمَاضِي كَانَ حَسَنٌ يَدْرُسُ وَحْدَهُ. الْآنَ يَجْتَمِعُ مَعَ زَمِيلَيْنِ مَرَّتَيْنِ فِي الْأُسْبُوعِ. يَقْرَأُ كُلُّ وَاحِدٍ مِنْهُمْ نَصًّا، ثُمَّ يَطْرَحُ سُؤَالًا عَلَى الْآخَرَيْنِ.\nApa yang dilakukan setiap anggota setelah membaca?",
      "options": [
        "Menerjemahkan teks",
        "Mengajukan pertanyaan",
        "Menulis ringkasan"
      ],
      "correctIndex": 1,
      "explanation": "Arti: Tahun lalu Hasan belajar sendiri. Kini ia bertemu dua teman dua kali seminggu. Setiap orang membaca teks lalu mengajukan pertanyaan kepada dua orang lainnya.\n\nPembahasan: ثم menandai langkah berikutnya. يطرح سؤالًا berarti mengajukan pertanyaan."
    },
    {
      "id": "ar2-37",
      "sectionId": "ar-reading",
      "prompt": "أَرَادَتْ هِنْدٌ شِرَاءَ فُسْتَانٍ أَزْرَقَ، لَكِنَّهُ كَانَ أَغْلَى مِنَ الْفُسْتَانِ الْأَخْضَرِ بِعِشْرِينَ رِيَالًا. كَانَ مَعَهَا خَمْسُونَ رِيَالًا فَقَطْ، فَاشْتَرَتِ الْأَخْضَرَ بِأَرْبَعِينَ رِيَالًا.\nGaun mana yang mula-mula diinginkan Hind?",
      "options": [
        "Merah",
        "Hijau",
        "Biru"
      ],
      "correctIndex": 2,
      "explanation": "Arti: Hind ingin membeli gaun biru, tetapi harganya dua puluh riyal lebih mahal daripada gaun hijau. Ia hanya membawa lima puluh riyal, jadi ia membeli gaun hijau seharga empat puluh riyal.\n\nPembahasan: أرادت menyatakan keinginan awal. أزرق berarti biru."
    },
    {
      "id": "ar2-38",
      "sectionId": "ar-reading",
      "prompt": "أَرَادَتْ هِنْدٌ شِرَاءَ فُسْتَانٍ أَزْرَقَ، لَكِنَّهُ كَانَ أَغْلَى مِنَ الْفُسْتَانِ الْأَخْضَرِ بِعِشْرِينَ رِيَالًا. كَانَ مَعَهَا خَمْسُونَ رِيَالًا فَقَطْ، فَاشْتَرَتِ الْأَخْضَرَ بِأَرْبَعِينَ رِيَالًا.\nApa arti أَغْلَى مِنْ؟",
      "options": [
        "Lebih murah daripada",
        "Sama mahalnya dengan",
        "Lebih mahal daripada"
      ],
      "correctIndex": 2,
      "explanation": "Arti: Hind ingin membeli gaun biru, tetapi harganya dua puluh riyal lebih mahal daripada gaun hijau. Ia hanya membawa lima puluh riyal, jadi ia membeli gaun hijau seharga empat puluh riyal.\n\nPembahasan: أغلى adalah bentuk perbandingan dari غالٍ. من memperkenalkan pembanding."
    },
    {
      "id": "ar2-39",
      "sectionId": "ar-reading",
      "prompt": "أَرَادَتْ هِنْدٌ شِرَاءَ فُسْتَانٍ أَزْرَقَ، لَكِنَّهُ كَانَ أَغْلَى مِنَ الْفُسْتَانِ الْأَخْضَرِ بِعِشْرِينَ رِيَالًا. كَانَ مَعَهَا خَمْسُونَ رِيَالًا فَقَطْ، فَاشْتَرَتِ الْأَخْضَرَ بِأَرْبَعِينَ رِيَالًا.\nBerapa harga gaun biru?",
      "options": [
        "60 riyal",
        "20 riyal",
        "40 riyal"
      ],
      "correctIndex": 0,
      "explanation": "Arti: Hind ingin membeli gaun biru, tetapi harganya dua puluh riyal lebih mahal daripada gaun hijau. Ia hanya membawa lima puluh riyal, jadi ia membeli gaun hijau seharga empat puluh riyal.\n\nPembahasan: Harga gaun hijau 40 riyal. Gaun biru lebih mahal 20 riyal sehingga harganya 60."
    },
    {
      "id": "ar2-40",
      "sectionId": "ar-reading",
      "prompt": "أَرَادَتْ هِنْدٌ شِرَاءَ فُسْتَانٍ أَزْرَقَ، لَكِنَّهُ كَانَ أَغْلَى مِنَ الْفُسْتَانِ الْأَخْضَرِ بِعِشْرِينَ رِيَالًا. كَانَ مَعَهَا خَمْسُونَ رِيَالًا فَقَطْ، فَاشْتَرَتِ الْأَخْضَرَ بِأَرْبَعِينَ رِيَالًا.\nكَمْ بَقِيَ مَعَ هِنْدٍ بَعْدَ الشِّرَاءِ؟",
      "options": [
        "عَشَرَةُ رِيَالَاتٍ",
        "عِشْرُونَ رِيَالًا",
        "خَمْسُونَ رِيَالًا"
      ],
      "correctIndex": 0,
      "explanation": "Arti: Hind ingin membeli gaun biru, tetapi harganya dua puluh riyal lebih mahal daripada gaun hijau. Ia hanya membawa lima puluh riyal, jadi ia membeli gaun hijau seharga empat puluh riyal.\n\nPembahasan: بقي berarti tersisa. Dari 50 riyal, Hind memakai 40 untuk membeli gaun hijau."
    },
    {
      "id": "ar2-w1",
      "sectionId": "ar-writing",
      "answerType": "text",
      "prompt": "Ubah kata kerja lampau berikut untuk subjek هِيَ. Ketik kata kerjanya saja.\nذَهَبَ",
      "acceptedAnswers": [
        "ذهبت"
      ],
      "options": [],
      "correctIndex": -1,
      "explanation": "Ia perempuan telah pergi. Tambahkan تْ pada ذَهَبَ sehingga menjadi ذَهَبَتْ."
    },
    {
      "id": "ar2-w2",
      "sectionId": "ar-writing",
      "answerType": "text",
      "prompt": "Isi dengan bentuk kini dari كَتَبَ untuk subjek kami. Ketik satu kata.\nنَحْنُ ___ رِسَالَةً.",
      "acceptedAnswers": [
        "نكتب"
      ],
      "options": [],
      "correctIndex": -1,
      "explanation": "Kami menulis surat. Awalan نـ pada نَكْتُبُ menunjukkan kami."
    },
    {
      "id": "ar2-w3",
      "sectionId": "ar-writing",
      "answerType": "text",
      "prompt": "Buat bentuk jamak tak beraturan dari kata berikut tanpa ال.\nكِتَابٌ",
      "acceptedAnswers": [
        "كتب"
      ],
      "options": [],
      "correctIndex": -1,
      "explanation": "Buku-buku adalah كُتُبٌ. Pola vokalnya berubah dan alif pada bentuk tunggal hilang."
    },
    {
      "id": "ar2-w4",
      "sectionId": "ar-writing",
      "answerType": "text",
      "prompt": "Tulis bentuk ganda dari قَلَمٌ untuk mengisi bagian kosong. Ketik satu kata.\nعِنْدِي ___ جَدِيدَانِ.",
      "acceptedAnswers": [
        "قلمان"
      ],
      "options": [],
      "correctIndex": -1,
      "explanation": "Saya punya dua pena baru. قَلَمَانِ memakai akhiran ان seperti sifat جَدِيدَانِ."
    },
    {
      "id": "ar2-w5",
      "sectionId": "ar-writing",
      "answerType": "text",
      "prompt": "Sesuaikan sifat كَبِيرٌ dengan kata benda berikut. Ketik hanya sifatnya.\nهَذِهِ حَدِيقَةٌ ___.",
      "acceptedAnswers": [
        "كبيرة"
      ],
      "options": [],
      "correctIndex": -1,
      "explanation": "Ini taman yang luas. حديقة feminin sehingga sifatnya كَبِيرَةٌ."
    },
    {
      "id": "ar2-w6",
      "sectionId": "ar-writing",
      "answerType": "text",
      "prompt": "Gabungkan بَيْت dengan akhiran yang berarti milik kami. Ketik satu kata.\nبَيْت + نَا",
      "acceptedAnswers": [
        "بيتنا"
      ],
      "options": [],
      "correctIndex": -1,
      "explanation": "Rumah kami adalah بَيْتُنَا. Akhiran kepemilikan نا ditulis menyatu."
    },
    {
      "id": "ar2-w7",
      "sectionId": "ar-writing",
      "answerType": "text",
      "prompt": "Susun semua unsur mulai dengan أَذْهَبُ agar berarti saya pergi ke sekolah dengan bus.\nبِالْحَافِلَةِ / أَذْهَبُ / إِلَى الْمَدْرَسَةِ",
      "acceptedAnswers": [
        "أذهب إلى المدرسة بالحافلة",
        "أذهب بالحافلة إلى المدرسة"
      ],
      "options": [],
      "correctIndex": -1,
      "explanation": "إلى المدرسة menunjukkan tujuan dan بالحافلة menunjukkan alat transportasi. Kedua keterangan dapat bertukar tempat."
    },
    {
      "id": "ar2-w8",
      "sectionId": "ar-writing",
      "answerType": "text",
      "prompt": "Susun semua unsur menjadi pertanyaan kapan kamu pulang dari perjalanan. Awali dengan kata tanya.\nمِنَ السَّفَرِ / تَعُودُ / مَتَى",
      "acceptedAnswers": [
        "متى تعود من السفر"
      ],
      "options": [],
      "correctIndex": -1,
      "explanation": "مَتَى تَعُودُ مِنَ السَّفَرِ؟ Kata tanya waktu mendahului verba, lalu keterangan asal."
    },
    {
      "id": "ar2-w9",
      "sectionId": "ar-writing",
      "answerType": "text",
      "prompt": "Ganti subjek dengan هِيَ dan sesuaikan kata kerja. Ketik kalimat lengkap dengan subjek di awal.\nهُوَ يَقْرَأُ الْجَرِيدَةَ.",
      "acceptedAnswers": [
        "هي تقرأ الجريدة"
      ],
      "options": [],
      "correctIndex": -1,
      "explanation": "Dia perempuan membaca koran. يَقْرَأُ berubah menjadi تَقْرَأُ untuk subjek هِيَ."
    },
    {
      "id": "ar2-w10",
      "sectionId": "ar-writing",
      "answerType": "text",
      "prompt": "Gabungkan kedua kalimat memakai لِأَنَّنِي sebagai penghubung. Pertahankan urutannya dan hilangkan أَنَا.\nأَبْقَى فِي الْبَيْتِ / أَنَا مَرِيضٌ",
      "acceptedAnswers": [
        "أبقى في البيت لأنني مريض"
      ],
      "options": [],
      "correctIndex": -1,
      "explanation": "Saya tinggal di rumah karena saya sakit. لِأَنَّنِي sudah memuat kata ganti saya sehingga أنا tidak perlu diulang."
    }
  ]
};
