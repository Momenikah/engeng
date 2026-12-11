import type { Quiz } from "./catalog";
export const arabic1Practice: Quiz = {
  "id": "arabic-1-practice-a",
  "title": "Bahasa Arab Level 1 · Latihan Lengkap A",
  "description": "50 soal orisinal untuk pemula: 20 listening, 20 reading, 10 writing. Bahasa Arab baku dengan harakat. Jenjang internal engeng, bukan ujian sertifikasi resmi.",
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
      "instructions": "Dengarkan 20 nomor, masing-masing dibaca dua kali. Pilih satu jawaban. Audio berisi jeda menjawab; gunakan sisa waktu untuk memeriksa pilihan. Transliterasi dan terjemahan muncul setelah pengumpulan.",
      "audio": "/materials/arabic1/listening-a.mp3"
    },
    {
      "id": "ar-reading",
      "groupId": "reading",
      "groupTitle": "Reading · القراءة",
      "title": "Reading · القراءة",
      "shortTitle": "Reading",
      "durationMinutes": 25,
      "questionCount": 20,
      "instructions": "Baca huruf Arab dari kanan ke kiri. Pilih satu jawaban terbaik. Harakat tersedia sebagai bantuan; kosakata, kata ganti, kata tunjuk, dan bacaan pendek diuji."
    },
    {
      "id": "ar-writing",
      "groupId": "writing",
      "groupTitle": "Writing · الكتابة",
      "title": "Writing · الكتابة",
      "shortTitle": "Writing",
      "durationMinutes": 15,
      "questionCount": 10,
      "instructions": "Tulis jawaban dengan huruf Arab menggunakan keyboard Arab. Harakat dan tanda baca boleh dihilangkan. Huruf hamzah, ة/ه, ي/ى, dan spasi antarkata tetap dibedakan. Jawaban dibandingkan dengan varian kunci terdaftar, bukan dinilai sebagai esai bebas."
    }
  ],
  "questions": [
    {
      "id": "ar1-l1",
      "sectionId": "ar-listening",
      "prompt": "Siapakah pembicara?",
      "options": [
        "Guru",
        "Pelajar",
        "Dokter"
      ],
      "correctIndex": 1,
      "explanation": "Naskah audio: أَنَا طَالِبٌ.\nTransliterasi bantu: Anā ṭālib.\nArti: Saya seorang pelajar laki-laki.\n\nPembahasan: طَالِبٌ berarti pelajar laki-laki. أَنَا berarti saya. Kalimat nominal Arab tidak memerlukan kata “adalah”."
    },
    {
      "id": "ar1-l2",
      "sectionId": "ar-listening",
      "prompt": "Benda apa yang disebut?",
      "options": [
        "Pena",
        "Buku",
        "Pintu"
      ],
      "correctIndex": 1,
      "explanation": "Naskah audio: هَذَا كِتَابٌ.\nTransliterasi bantu: Hādhā kitāb.\nArti: Ini sebuah buku.\n\nPembahasan: كِتَابٌ berarti buku. هَذَا digunakan untuk menunjuk benda dekat berjenis gramatikal maskulin."
    },
    {
      "id": "ar1-l3",
      "sectionId": "ar-listening",
      "prompt": "Apa yang diminum?",
      "options": [
        "Air",
        "Teh",
        "Kopi"
      ],
      "correctIndex": 0,
      "explanation": "Naskah audio: أَشْرَبُ الْمَاءَ.\nTransliterasi bantu: Ashrabu al-mā’.\nArti: Saya minum air.\n\nPembahasan: الْمَاءَ berarti air. أَشْرَبُ adalah bentuk kata kerja “saya minum”."
    },
    {
      "id": "ar1-l4",
      "sectionId": "ar-listening",
      "prompt": "Di mana ibu?",
      "options": [
        "Di sekolah",
        "Di rumah",
        "Di pasar"
      ],
      "correctIndex": 1,
      "explanation": "Naskah audio: أُمِّي فِي الْبَيْتِ.\nTransliterasi bantu: Ummī fī al-bayt.\nArti: Ibu saya berada di rumah.\n\nPembahasan: فِي berarti di/dalam. الْبَيْتِ berarti rumah; akhiran ـِي pada أُمِّي menunjukkan milik saya."
    },
    {
      "id": "ar1-l5",
      "sectionId": "ar-listening",
      "prompt": "Apa warna mobil?",
      "options": [
        "Merah",
        "Putih",
        "Hitam"
      ],
      "correctIndex": 0,
      "explanation": "Naskah audio: السَّيَّارَةُ حَمْرَاءُ.\nTransliterasi bantu: As-sayyāratu ḥamrā’.\nArti: Mobil itu berwarna merah.\n\nPembahasan: حَمْرَاءُ adalah bentuk feminin “merah”, sesuai dengan السَّيَّارَةُ yang feminin."
    },
    {
      "id": "ar1-l6",
      "sectionId": "ar-listening",
      "prompt": "Berapa pena yang dimiliki?",
      "options": [
        "Satu",
        "Tiga",
        "Dua"
      ],
      "correctIndex": 1,
      "explanation": "Naskah audio: عِنْدِي ثَلَاثَةُ أَقْلَامٍ.\nTransliterasi bantu: ʿIndī thalāthatu aqlām.\nArti: Saya mempunyai tiga pena.\n\nPembahasan: ثَلَاثَةُ berarti tiga. أَقْلَامٍ adalah bentuk jamak dari قَلَمٌ, pena. عِنْدِي menyatakan kepemilikan."
    },
    {
      "id": "ar1-l7",
      "sectionId": "ar-listening",
      "prompt": "Hari apa yang disebut?",
      "options": [
        "Senin",
        "Jumat",
        "Sabtu"
      ],
      "correctIndex": 1,
      "explanation": "Naskah audio: الْيَوْمُ يَوْمُ الْجُمُعَةِ.\nTransliterasi bantu: Al-yawmu yawmu al-jumuʿah.\nArti: Hari ini hari Jumat.\n\nPembahasan: الْجُمُعَةِ adalah Jumat. الْيَوْمُ berarti hari ini."
    },
    {
      "id": "ar1-l8",
      "sectionId": "ar-listening",
      "prompt": "Di mana kucing?",
      "options": [
        "Di atas meja",
        "Di depan pintu",
        "Di bawah kursi"
      ],
      "correctIndex": 2,
      "explanation": "Naskah audio: الْقِطُّ تَحْتَ الْكُرْسِيِّ.\nTransliterasi bantu: Al-qiṭṭu taḥta al-kursī.\nArti: Kucing itu berada di bawah kursi.\n\nPembahasan: تَحْتَ berarti di bawah. الْكُرْسِيِّ adalah kursi, bukan meja."
    },
    {
      "id": "ar1-l9",
      "sectionId": "ar-listening",
      "prompt": "Dari mana asal pembicara?",
      "options": [
        "Indonesia",
        "Arab Saudi",
        "Mesir"
      ],
      "correctIndex": 0,
      "explanation": "Naskah audio: أَنَا مِنْ إِنْدُونِيسِيَا.\nTransliterasi bantu: Anā min Indūnīsiyā.\nArti: Saya berasal dari Indonesia.\n\nPembahasan: مِنْ berarti dari. إِنْدُونِيسِيَا menyebut Indonesia sebagai negara asal."
    },
    {
      "id": "ar1-l10",
      "sectionId": "ar-listening",
      "prompt": "Apa pekerjaan ayah?",
      "options": [
        "Dokter",
        "Pedagang",
        "Guru"
      ],
      "correctIndex": 2,
      "explanation": "Naskah audio: أَبِي مُعَلِّمٌ.\nTransliterasi bantu: Abī muʿallim.\nArti: Ayah saya seorang guru.\n\nPembahasan: أَبِي berarti ayah saya. مُعَلِّمٌ adalah guru laki-laki."
    },
    {
      "id": "ar1-l11",
      "sectionId": "ar-listening",
      "prompt": "Siapa nama penjawab?",
      "options": [
        "Hasan",
        "Ahmad",
        "Ali"
      ],
      "correctIndex": 1,
      "explanation": "Naskah audio: مَا اسْمُكَ؟ اسْمِي أَحْمَدُ.\nTransliterasi bantu: Mā ismuka? Ismī Aḥmad.\nArti: Siapa namamu? Nama saya Ahmad.\n\nPembahasan: اسْمِي berarti nama saya. أَحْمَدُ adalah nama yang disebut dalam jawaban."
    },
    {
      "id": "ar1-l12",
      "sectionId": "ar-listening",
      "prompt": "Ke mana penjawab pergi?",
      "options": [
        "Pasar",
        "Rumah",
        "Sekolah"
      ],
      "correctIndex": 2,
      "explanation": "Naskah audio: أَيْنَ تَذْهَبُ؟ أَذْهَبُ إِلَى الْمَدْرَسَةِ.\nTransliterasi bantu: Ayna tadhhabu? Adhhabu ilā al-madrasah.\nArti: Ke mana kamu pergi? Saya pergi ke sekolah.\n\nPembahasan: أَيْنَ menanyakan tempat. إِلَى الْمَدْرَسَةِ berarti ke sekolah."
    },
    {
      "id": "ar1-l13",
      "sectionId": "ar-listening",
      "prompt": "Apakah pena itu milik penjawab?",
      "options": [
        "Tidak dijelaskan",
        "Tidak",
        "Ya"
      ],
      "correctIndex": 2,
      "explanation": "Naskah audio: هَلْ هَذَا قَلَمُكَ؟ نَعَمْ، هَذَا قَلَمِي.\nTransliterasi bantu: Hal hādhā qalamuka? Naʿam, hādhā qalamī.\nArti: Apakah ini penamu? Ya, ini pena saya.\n\nPembahasan: نَعَمْ berarti ya. قَلَمِي menguatkan bahwa pena itu milik penjawab."
    },
    {
      "id": "ar1-l14",
      "sectionId": "ar-listening",
      "prompt": "Apa yang dimakan?",
      "options": [
        "Apel",
        "Nasi",
        "Roti"
      ],
      "correctIndex": 2,
      "explanation": "Naskah audio: مَاذَا تَأْكُلُ؟ آكُلُ الْخُبْزَ.\nTransliterasi bantu: Mādhā ta’kulu? Ākulu al-khubz.\nArti: Apa yang kamu makan? Saya makan roti.\n\nPembahasan: الْخُبْزَ berarti roti. مَاذَا menanyakan “apa”, dan آكُلُ berarti saya makan."
    },
    {
      "id": "ar1-l15",
      "sectionId": "ar-listening",
      "prompt": "Bagaimana kabar penjawab?",
      "options": [
        "Lelah",
        "Sakit",
        "Baik"
      ],
      "correctIndex": 2,
      "explanation": "Naskah audio: كَيْفَ حَالُكَ؟ أَنَا بِخَيْرٍ، شُكْرًا.\nTransliterasi bantu: Kayfa ḥāluka? Anā bikhayr, shukran.\nArti: Apa kabarmu? Saya baik, terima kasih.\n\nPembahasan: بِخَيْرٍ berarti dalam keadaan baik. شُكْرًا adalah ucapan terima kasih."
    },
    {
      "id": "ar1-l16",
      "sectionId": "ar-listening",
      "prompt": "Minuman apa yang disukai penjawab?",
      "options": [
        "Susu",
        "Teh",
        "Kopi"
      ],
      "correctIndex": 1,
      "explanation": "Naskah audio: هَلْ تُحِبُّ الْقَهْوَةَ؟ لَا، أُحِبُّ الشَّايَ.\nTransliterasi bantu: Hal tuḥibbu al-qahwah? Lā, uḥibbu ash-shāy.\nArti: Apakah kamu suka kopi? Tidak, saya suka teh.\n\nPembahasan: لَا menolak dugaan suka kopi. Jawaban أُحِبُّ الشَّايَ secara langsung menyatakan suka teh."
    },
    {
      "id": "ar1-l17",
      "sectionId": "ar-listening",
      "prompt": "Di mana buku?",
      "options": [
        "Di bawah kursi",
        "Di atas meja tulis",
        "Di dalam tas"
      ],
      "correctIndex": 1,
      "explanation": "Naskah audio: أَيْنَ الْكِتَابُ؟ الْكِتَابُ عَلَى الْمَكْتَبِ.\nTransliterasi bantu: Ayna al-kitāb? Al-kitābu ʿalā al-maktab.\nArti: Di mana buku itu? Buku itu di atas meja tulis.\n\nPembahasan: عَلَى berarti di atas. الْمَكْتَبِ dalam konteks ini berarti meja tulis."
    },
    {
      "id": "ar1-l18",
      "sectionId": "ar-listening",
      "prompt": "Siapa perempuan itu?",
      "options": [
        "Ibu",
        "Saudara perempuan",
        "Guru"
      ],
      "correctIndex": 1,
      "explanation": "Naskah audio: مَنْ هَذِهِ؟ هَذِهِ أُخْتِي.\nTransliterasi bantu: Man hādhihi? Hādhihi ukhtī.\nArti: Siapakah ini? Ini saudara perempuan saya.\n\nPembahasan: أُخْتِي berarti saudara perempuan saya. Kata ini tidak menentukan apakah kakak atau adik."
    },
    {
      "id": "ar1-l19",
      "sectionId": "ar-listening",
      "prompt": "Berapa harga buku?",
      "options": [
        "Lima riyal",
        "Tiga riyal",
        "Sepuluh riyal"
      ],
      "correctIndex": 2,
      "explanation": "Naskah audio: كَمْ ثَمَنُ هَذَا الْكِتَابِ؟ عَشَرَةُ رِيَالَاتٍ.\nTransliterasi bantu: Kam thamanu hādhā al-kitāb? ʿAsharatu riyālāt.\nArti: Berapa harga buku ini? Sepuluh riyal.\n\nPembahasan: عَشَرَةُ berarti sepuluh. كَمْ ثَمَنُ menanyakan harga."
    },
    {
      "id": "ar1-l20",
      "sectionId": "ar-listening",
      "prompt": "Kapan penjawab belajar?",
      "options": [
        "Malam",
        "Pagi",
        "Sore"
      ],
      "correctIndex": 1,
      "explanation": "Naskah audio: مَتَى تَدْرُسُ؟ أَدْرُسُ فِي الصَّبَاحِ.\nTransliterasi bantu: Matā tadrusu? Adrusu fī aṣ-ṣabāḥ.\nArti: Kapan kamu belajar? Saya belajar pada pagi hari.\n\nPembahasan: مَتَى menanyakan waktu. فِي الصَّبَاحِ berarti pada pagi hari."
    },
    {
      "id": "ar1-r1",
      "sectionId": "ar-reading",
      "prompt": "Apa arti kata berikut?\nبَيْتٌ",
      "options": [
        "Pasar",
        "Sekolah",
        "Rumah"
      ],
      "correctIndex": 2,
      "explanation": "بَيْتٌ (bayt) berarti rumah. مَدْرَسَةٌ berarti sekolah dan سُوقٌ berarti pasar."
    },
    {
      "id": "ar1-r2",
      "sectionId": "ar-reading",
      "prompt": "Pilih kata Arab yang berarti “pena”.",
      "options": [
        "قَلَمٌ",
        "بَابٌ",
        "كِتَابٌ"
      ],
      "correctIndex": 0,
      "explanation": "قَلَمٌ (qalam) berarti pena; كِتَابٌ adalah buku dan بَابٌ adalah pintu."
    },
    {
      "id": "ar1-r3",
      "sectionId": "ar-reading",
      "prompt": "Apa arti kalimat berikut?\nأَنَا طَبِيبٌ.",
      "options": [
        "Saya seorang guru",
        "Saya seorang dokter",
        "Dia seorang dokter"
      ],
      "correctIndex": 1,
      "explanation": "أَنَا berarti saya dan طَبِيبٌ berarti dokter laki-laki. Tidak ada kata “adalah” yang wajib ditambahkan dalam kalimat nominal ini."
    },
    {
      "id": "ar1-r4",
      "sectionId": "ar-reading",
      "prompt": "Pilih kata ganti yang berarti “dia perempuan”.",
      "options": [
        "هِيَ",
        "هُوَ",
        "أَنَا"
      ],
      "correctIndex": 0,
      "explanation": "هِيَ (hiya) untuk dia perempuan. هُوَ untuk dia laki-laki dan أَنَا untuk saya."
    },
    {
      "id": "ar1-r5",
      "sectionId": "ar-reading",
      "prompt": "Pilih angka “lima” dalam bahasa Arab.",
      "options": [
        "خَمْسَةٌ",
        "ثَلَاثَةٌ",
        "سَبْعَةٌ"
      ],
      "correctIndex": 0,
      "explanation": "خَمْسَةٌ (khamsah) adalah lima; ثَلَاثَةٌ tiga dan سَبْعَةٌ tujuh."
    },
    {
      "id": "ar1-r6",
      "sectionId": "ar-reading",
      "prompt": "Lengkapi: “Ini sebuah tas.”\n___ حَقِيبَةٌ.",
      "options": [
        "هَذَا",
        "هُوَ",
        "هَذِهِ"
      ],
      "correctIndex": 2,
      "explanation": "حَقِيبَةٌ berjenis gramatikal feminin, sehingga kata tunjuk dekat yang sesuai adalah هَذِهِ."
    },
    {
      "id": "ar1-r7",
      "sectionId": "ar-reading",
      "prompt": "Lengkapi: “Ini sebuah pintu.”\n___ بَابٌ.",
      "options": [
        "هَذَا",
        "هَذِهِ",
        "هِيَ"
      ],
      "correctIndex": 0,
      "explanation": "بَابٌ berjenis gramatikal maskulin. هَذَا adalah kata tunjuk dekat maskulin."
    },
    {
      "id": "ar1-r8",
      "sectionId": "ar-reading",
      "prompt": "Lengkapi: “Saya berada di sekolah.”\nأَنَا ___ الْمَدْرَسَةِ.",
      "options": [
        "إِلَى",
        "مِنْ",
        "فِي"
      ],
      "correctIndex": 2,
      "explanation": "فِي berarti di/dalam. مِنْ berarti dari, sedangkan إِلَى berarti menuju/ke."
    },
    {
      "id": "ar1-r9",
      "sectionId": "ar-reading",
      "prompt": "Lengkapi: “Dia laki-laki seorang guru.”\nهُوَ ___.",
      "options": [
        "طَالِبَةٌ",
        "مُعَلِّمَةٌ",
        "مُعَلِّمٌ"
      ],
      "correctIndex": 2,
      "explanation": "هُوَ menunjukkan laki-laki, sehingga مُعَلِّمٌ sesuai. مُعَلِّمَةٌ guru perempuan dan طَالِبَةٌ pelajar perempuan."
    },
    {
      "id": "ar1-r10",
      "sectionId": "ar-reading",
      "prompt": "Lengkapi: “Dia perempuan seorang pelajar.”\nهِيَ ___.",
      "options": [
        "طَالِبٌ",
        "مُعَلِّمٌ",
        "طَالِبَةٌ"
      ],
      "correctIndex": 2,
      "explanation": "طَالِبَةٌ adalah pelajar perempuan, sesuai هِيَ. Akhiran ة sering menandai bentuk feminin."
    },
    {
      "id": "ar1-r11",
      "sectionId": "ar-reading",
      "prompt": "Pilih kata tanya untuk “Di mana rumah itu?”\n___ الْبَيْتُ؟",
      "options": [
        "أَيْنَ",
        "مَنْ",
        "مَتَى"
      ],
      "correctIndex": 0,
      "explanation": "أَيْنَ menanyakan tempat. مَنْ menanyakan orang dan مَتَى menanyakan waktu."
    },
    {
      "id": "ar1-r12",
      "sectionId": "ar-reading",
      "prompt": "Pilih kata tanya untuk “Siapa ini?”\n___ هَذَا؟",
      "options": [
        "أَيْنَ",
        "كَيْفَ",
        "مَنْ"
      ],
      "correctIndex": 2,
      "explanation": "مَنْ berarti siapa. أَيْنَ berarti di mana, sedangkan كَيْفَ berarti bagaimana."
    },
    {
      "id": "ar1-r13",
      "sectionId": "ar-reading",
      "prompt": "Pilih jawaban yang sesuai.\nمَا اسْمُكَ؟",
      "options": [
        "أَنَا فِي الْبَيْتِ.",
        "اسْمِي عَلِيٌّ.",
        "هَذَا قَلَمٌ."
      ],
      "correctIndex": 1,
      "explanation": "مَا اسْمُكَ؟ menanyakan nama. اسْمِي عَلِيٌّ berarti nama saya Ali. Pilihan lain menyebut lokasi atau benda."
    },
    {
      "id": "ar1-r14",
      "sectionId": "ar-reading",
      "prompt": "Pilih tanggapan yang sesuai terhadap “Terima kasih”.\nشُكْرًا.",
      "options": [
        "عَفْوًا.",
        "صَبَاحُ الْخَيْرِ.",
        "إِلَى اللِّقَاءِ."
      ],
      "correctIndex": 0,
      "explanation": "عَفْوًا (ʿafwan) berarti sama-sama dalam konteks ini. صَبَاحُ الْخَيْرِ adalah selamat pagi, إِلَى اللِّقَاءِ sampai jumpa."
    },
    {
      "id": "ar1-r15",
      "sectionId": "ar-reading",
      "prompt": "Pilih jawaban yang sesuai.\nهَلْ أَنْتَ طَالِبٌ؟",
      "options": [
        "اسْمِي أَحْمَدُ.",
        "نَعَمْ، أَنَا طَالِبٌ.",
        "فِي الصَّبَاحِ."
      ],
      "correctIndex": 1,
      "explanation": "هَلْ memperkenalkan pertanyaan ya/tidak. نَعَمْ، أَنَا طَالِبٌ menjawab ya, saya seorang pelajar."
    },
    {
      "id": "ar1-r16",
      "sectionId": "ar-reading",
      "prompt": "Bacalah:\nاسْمِي عَلِيٌّ. أَنَا طَالِبٌ. أَسْكُنُ فِي جَاكَرْتَا.\nDi mana Ali tinggal?",
      "options": [
        "Jakarta",
        "Kairo",
        "Mekah"
      ],
      "correctIndex": 0,
      "explanation": "أَسْكُنُ berarti saya tinggal. فِي جَاكَرْتَا menyatakan tinggal di Jakarta; kalimat pertama memberi nama Ali."
    },
    {
      "id": "ar1-r17",
      "sectionId": "ar-reading",
      "prompt": "Bacalah:\nهَذِهِ فَاطِمَةُ. هِيَ مُعَلِّمَةٌ. أُخْتُهَا طَبِيبَةٌ.\nApa pekerjaan Fatimah?",
      "options": [
        "Guru",
        "Dokter",
        "Pelajar"
      ],
      "correctIndex": 0,
      "explanation": "هِيَ مُعَلِّمَةٌ merujuk Fatimah sebagai guru. Yang menjadi dokter adalah أُخْتُهَا, saudara perempuannya."
    },
    {
      "id": "ar1-r18",
      "sectionId": "ar-reading",
      "prompt": "Bacalah:\nالْكِتَابُ عَلَى الْمَكْتَبِ. الْقَلَمُ فِي الْحَقِيبَةِ.\nDi mana pena?",
      "options": [
        "Di bawah kursi",
        "Di dalam tas",
        "Di atas meja"
      ],
      "correctIndex": 1,
      "explanation": "الْقَلَمُ فِي الْحَقِيبَةِ berarti pena di dalam tas. Yang berada di atas meja adalah buku, bukan pena."
    },
    {
      "id": "ar1-r19",
      "sectionId": "ar-reading",
      "prompt": "Bacalah:\nعِنْدِي أَخٌ وَأُخْتٌ. أَخِي طَالِبٌ وَأُخْتِي مُعَلِّمَةٌ.\nSiapa yang menjadi pelajar?",
      "options": [
        "Saudara laki-laki",
        "Ibu",
        "Saudara perempuan"
      ],
      "correctIndex": 0,
      "explanation": "أَخِي طَالِبٌ berarti saudara laki-laki saya seorang pelajar. أُخْتِي مُعَلِّمَةٌ menyebut saudara perempuan sebagai guru."
    },
    {
      "id": "ar1-r20",
      "sectionId": "ar-reading",
      "prompt": "Bacalah:\nأَدْرُسُ فِي الصَّبَاحِ. أَقْرَأُ كِتَابًا فِي الْمَسَاءِ.\nApa yang dilakukan pada petang hari?",
      "options": [
        "Membaca buku",
        "Pergi ke pasar",
        "Minum teh"
      ],
      "correctIndex": 0,
      "explanation": "أَقْرَأُ كِتَابًا berarti saya membaca buku. فِي الْمَسَاءِ menunjukkan waktunya pada petang/malam hari, berbeda dengan belajar pada pagi hari."
    },
    {
      "id": "ar1-w1",
      "sectionId": "ar-writing",
      "answerType": "text",
      "acceptedAnswers": [
        "كتاب"
      ],
      "prompt": "Tulis kata Arab untuk “buku”. Ketik hanya kata tersebut, tanpa kata sandang ال.",
      "options": [],
      "correctIndex": -1,
      "explanation": "كِتَابٌ (kitāb) berarti buku. Jawaban كتاب tanpa harakat diterima; instruksi meminta bentuk tanpa kata sandang ال."
    },
    {
      "id": "ar1-w2",
      "sectionId": "ar-writing",
      "answerType": "text",
      "acceptedAnswers": [
        "قلم"
      ],
      "prompt": "Tulis kata Arab untuk “pena”. Ketik hanya kata tersebut, tanpa kata sandang ال.",
      "options": [],
      "correctIndex": -1,
      "explanation": "قَلَمٌ (qalam) berarti pena. Perhatikan urutan huruf ق، ل، م dari kanan ke kiri."
    },
    {
      "id": "ar1-w3",
      "sectionId": "ar-writing",
      "answerType": "text",
      "acceptedAnswers": [
        "بيت"
      ],
      "prompt": "Tulis kata Arab untuk “rumah”. Ketik hanya kata tersebut, tanpa kata sandang ال.",
      "options": [],
      "correctIndex": -1,
      "explanation": "بَيْتٌ (bayt) berarti rumah. Huruf ت di akhir berbeda dari ة; bentuk yang diminta adalah بيت."
    },
    {
      "id": "ar1-w4",
      "sectionId": "ar-writing",
      "answerType": "text",
      "acceptedAnswers": [
        "أنا"
      ],
      "prompt": "Lengkapi dengan kata Arab yang berarti “saya”. Ketik hanya kata yang hilang.\n___ طَالِبٌ.",
      "options": [],
      "correctIndex": -1,
      "explanation": "أَنَا (anā) berarti saya. Hamzah di atas alif harus ditulis: أنا, bukan انا. Harakat boleh dihilangkan."
    },
    {
      "id": "ar1-w5",
      "sectionId": "ar-writing",
      "answerType": "text",
      "acceptedAnswers": [
        "هي"
      ],
      "prompt": "Lengkapi dengan kata ganti “dia perempuan”. Ketik hanya kata yang hilang.\n___ طَالِبَةٌ.",
      "options": [],
      "correctIndex": -1,
      "explanation": "هِيَ (hiya) adalah kata ganti dia perempuan. هُوَ (huwa) untuk dia laki-laki."
    },
    {
      "id": "ar1-w6",
      "sectionId": "ar-writing",
      "answerType": "text",
      "acceptedAnswers": [
        "هذا كتاب"
      ],
      "prompt": "Susun semua kata agar berarti “Ini sebuah buku”. Ketik kalimat Arab.\nكِتَابٌ / هَذَا",
      "options": [],
      "correctIndex": -1,
      "explanation": "هَذَا كِتَابٌ. Hādhā kitāb. Kata tunjuk هَذَا mendahului benda yang dikenalkan. Tidak perlu kata tambahan untuk “adalah”."
    },
    {
      "id": "ar1-w7",
      "sectionId": "ar-writing",
      "answerType": "text",
      "acceptedAnswers": [
        "أنا طالب"
      ],
      "prompt": "Susun semua kata agar berarti “Saya seorang pelajar laki-laki”.\nطَالِبٌ / أَنَا",
      "options": [],
      "correctIndex": -1,
      "explanation": "أَنَا طَالِبٌ. Anā ṭālib. أَنَا adalah subjek, طَالِبٌ memberi informasi tentang subjek."
    },
    {
      "id": "ar1-w8",
      "sectionId": "ar-writing",
      "answerType": "text",
      "acceptedAnswers": [
        "الكتاب على المكتب",
        "على المكتب الكتاب"
      ],
      "prompt": "Susun semua kata agar berarti “Buku itu di atas meja tulis”.\nعَلَى / الْمَكْتَبِ / الْكِتَابُ",
      "options": [],
      "correctIndex": -1,
      "explanation": "الْكِتَابُ عَلَى الْمَكْتَبِ. Al-kitābu ʿalā al-maktab. عَلَى berarti di atas. Varian dengan frasa tempat di awal juga diterima; kata عَلَى tidak boleh diganti فِي."
    },
    {
      "id": "ar1-w9",
      "sectionId": "ar-writing",
      "answerType": "text",
      "acceptedAnswers": [
        "هي معلمة"
      ],
      "prompt": "Susun semua kata agar berarti “Dia perempuan seorang guru”.\nمُعَلِّمَةٌ / هِيَ",
      "options": [],
      "correctIndex": -1,
      "explanation": "هِيَ مُعَلِّمَةٌ. Hiya muʿallimah. Akhiran ة pada معلمة membedakannya dari bentuk laki-laki معلم; jangan menggantinya dengan ه."
    },
    {
      "id": "ar1-w10",
      "sectionId": "ar-writing",
      "answerType": "text",
      "acceptedAnswers": [
        "أين البيت"
      ],
      "prompt": "Susun semua kata menjadi pertanyaan “Di mana rumah itu?”\nالْبَيْتُ / أَيْنَ",
      "options": [],
      "correctIndex": -1,
      "explanation": "أَيْنَ الْبَيْتُ؟ Ayna al-bayt? Kata tanya أَيْنَ ditempatkan di awal. Tanda tanya boleh dihilangkan, tetapi hamzah dan spasi tetap diperlukan."
    }
  ]
};
