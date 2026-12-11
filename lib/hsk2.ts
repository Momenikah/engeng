import type { Quiz } from "./catalog";
export const hsk2Practice: Quiz = {
  "id": "hsk-2-practice-a",
  "title": "HSK 2 · Latihan Lengkap A",
  "description": "Format terbaru: 25 listening + 25 reading + 10 writing. Soal orisinal adaptasi dengan petunjuk Indonesia. Nilai latihan, bukan skor resmi HSK.",
  "language": "zh",
  "level": "beginner",
  "sections": [
    {
      "id": "hsk-listening",
      "groupId": "listening",
      "groupTitle": "Listening · 听力",
      "title": "Listening · 听力",
      "shortTitle": "Listening",
      "durationMinutes": 20,
      "questionCount": 25,
      "instructions": "Dengarkan 25 nomor, masing-masing dibaca dua kali. Waktu 20 menit mencakup 17 menit latihan listening dan 3 menit pemeriksaan jawaban. Audio latihan ini lebih singkat daripada durasi bagian; gunakan sisa waktu untuk memeriksa jawaban.",
      "audio": "/materials/hsk2/listening-a.mp3"
    },
    {
      "id": "hsk-reading",
      "groupId": "reading",
      "groupTitle": "Reading · 阅读",
      "title": "Reading · 阅读",
      "shortTitle": "Reading",
      "durationMinutes": 25,
      "questionCount": 25,
      "instructions": "Baca soal dan pilih satu jawaban terbaik. Pinyin disediakan sebagai bantuan belajar dalam paket adaptasi ini."
    },
    {
      "id": "hsk-writing",
      "groupId": "writing",
      "groupTitle": "Writing · 书写",
      "title": "Writing · 书写",
      "shortTitle": "Writing",
      "durationMinutes": 10,
      "questionCount": 10,
      "instructions": "Nomor 1–5: susun kata dan ketik kalimat hanzi. Nomor 6–10: tulis hanzi sesuai pinyin. Gunakan hanzi sederhana (简体字) dan papan ketik Mandarin/IME. Spasi dan tanda baca tidak memengaruhi nilai; varian jawaban yang terdaftar diterima. Penilaian otomatis latihan bukan penilaian resmi HSK."
    }
  ],
  "questions": [
    {
      "id": "hsk2-l1",
      "sectionId": "hsk-listening",
      "prompt": "Apa yang dibeli kemarin?",
      "options": [
        "Mobil",
        "Tiket bus",
        "Sepeda"
      ],
      "correctIndex": 2,
      "explanation": "Naskah audio: 我昨天买了一辆自行车。\nPinyin: Wǒ zuótiān mǎi le yí liàng zìxíngchē.\nArti: Kemarin saya membeli sebuah sepeda.\n\nPembahasan: 自行车 berarti sepeda; 辆 adalah penggolong kendaraan. 昨天 menunjukkan waktu kemarin."
    },
    {
      "id": "hsk2-l2",
      "sectionId": "hsk-listening",
      "prompt": "Pukul berapa dia biasanya bangun?",
      "options": [
        "6.00",
        "7.30",
        "6.30"
      ],
      "correctIndex": 2,
      "explanation": "Naskah audio: 她每天六点半起床。\nPinyin: Tā měitiān liù diǎn bàn qǐchuáng.\nArti: Dia bangun setiap hari pukul setengah tujuh.\n\nPembahasan: 六点半 = enam lewat setengah jam, yaitu 6.30. 每天 berarti setiap hari."
    },
    {
      "id": "hsk2-l3",
      "sectionId": "hsk-listening",
      "prompt": "Bagaimana cuaca di luar?",
      "options": [
        "Cerah",
        "Bersalju",
        "Hujan"
      ],
      "correctIndex": 1,
      "explanation": "Naskah audio: 外面正在下雪，别出去。\nPinyin: Wàimian zhèngzài xià xuě, bié chūqu.\nArti: Di luar sedang turun salju, jangan keluar.\n\nPembahasan: 下雪 berarti turun salju. 正在 menyatakan kejadian sedang berlangsung; 别 berarti jangan."
    },
    {
      "id": "hsk2-l4",
      "sectionId": "hsk-listening",
      "prompt": "Ikan mana yang lebih besar?",
      "options": [
        "Sama besar",
        "Ikan ini",
        "Ikan itu"
      ],
      "correctIndex": 1,
      "explanation": "Naskah audio: 这条鱼比那条鱼大。\nPinyin: Zhè tiáo yú bǐ nà tiáo yú dà.\nArti: Ikan ini lebih besar daripada ikan itu.\n\nPembahasan: Pola A 比 B 大 menyatakan A lebih besar daripada B. 这条鱼 adalah ikan ini."
    },
    {
      "id": "hsk2-l5",
      "sectionId": "hsk-listening",
      "prompt": "Bagaimana keadaan pekerjaan rumah pembicara?",
      "options": [
        "Belum dimulai",
        "Masih dikerjakan",
        "Sudah selesai"
      ],
      "correctIndex": 2,
      "explanation": "Naskah audio: 我已经做完作业了。\nPinyin: Wǒ yǐjīng zuò wán zuòyè le.\nArti: Saya sudah selesai mengerjakan pekerjaan rumah.\n\nPembahasan: 已经…了 berarti sudah. 做完 berarti selesai mengerjakan; 完 menyatakan hasil selesai."
    },
    {
      "id": "hsk2-l6",
      "sectionId": "hsk-listening",
      "prompt": "Bagaimana penjawab pergi ke sekolah?",
      "options": [
        "Bersepeda",
        "Berjalan kaki",
        "Naik bus"
      ],
      "correctIndex": 0,
      "explanation": "Naskah audio: 你怎么去学校？我骑自行车去。\nPinyin: Nǐ zěnme qù xuéxiào? Wǒ qí zìxíngchē qù.\nArti: Bagaimana kamu pergi ke sekolah? Saya bersepeda.\n\nPembahasan: 骑自行车 berarti bersepeda. 怎么 menanyakan cara, bukan waktu."
    },
    {
      "id": "hsk2-l7",
      "sectionId": "hsk-listening",
      "prompt": "Mengapa penjawab tidak sarapan?",
      "options": [
        "Tidak lapar",
        "Sedang sakit",
        "Bangun terlambat"
      ],
      "correctIndex": 2,
      "explanation": "Naskah audio: 你为什么没吃早饭？我今天起晚了。\nPinyin: Nǐ wèishénme méi chī zǎofàn? Wǒ jīntiān qǐ wǎn le.\nArti: Mengapa kamu tidak sarapan? Hari ini saya bangun terlambat.\n\nPembahasan: 起晚了 berarti bangun terlambat. Itu alasan yang diberikan untuk 没吃早饭, tidak sarapan."
    },
    {
      "id": "hsk2-l8",
      "sectionId": "hsk-listening",
      "prompt": "Berapa harganya?",
      "options": [
        "8 yuan",
        "18 yuan",
        "80 yuan"
      ],
      "correctIndex": 2,
      "explanation": "Naskah audio: 这件衣服多少钱？八十块。太贵了。\nPinyin: Zhè jiàn yīfu duōshao qián? Bāshí kuài. Tài guì le.\nArti: Berapa harga pakaian ini? Delapan puluh yuan. Terlalu mahal.\n\nPembahasan: 八十 = delapan puluh, berbeda dengan 十八 = delapan belas. 块 adalah sebutan sehari-hari untuk yuan."
    },
    {
      "id": "hsk2-l9",
      "sectionId": "hsk-listening",
      "prompt": "Pukul berapa mereka akan bertemu?",
      "options": [
        "6.30",
        "7.00",
        "7.30"
      ],
      "correctIndex": 0,
      "explanation": "Naskah audio: 电影几点开始？七点。我们六点半见吧。\nPinyin: Diànyǐng jǐ diǎn kāishǐ? Qī diǎn. Wǒmen liù diǎn bàn jiàn ba.\nArti: Film mulai pukul berapa? Tujuh. Mari bertemu pukul enam tiga puluh.\n\nPembahasan: 六点半见 menetapkan waktu bertemu pukul 6.30. 七点 adalah waktu film mulai."
    },
    {
      "id": "hsk2-l10",
      "sectionId": "hsk-listening",
      "prompt": "Berapa kali penjawab pernah ke Shanghai?",
      "options": [
        "Belum pernah",
        "Dua kali",
        "Satu kali"
      ],
      "correctIndex": 1,
      "explanation": "Naskah audio: 你去过上海吗？去过两次。\nPinyin: Nǐ qù guo Shànghǎi ma? Qù guo liǎng cì.\nArti: Pernahkah kamu ke Shanghai? Pernah dua kali.\n\nPembahasan: 两次 = dua kali. 过 menyatakan pengalaman pernah melakukan sesuatu."
    },
    {
      "id": "hsk2-l11",
      "sectionId": "hsk-listening",
      "prompt": "Warna apa yang lebih disukai penjawab?",
      "options": [
        "Biru",
        "Merah",
        "Putih"
      ],
      "correctIndex": 1,
      "explanation": "Naskah audio: 你喜欢这个颜色吗？我更喜欢红色。\nPinyin: Nǐ xǐhuan zhège yánsè ma? Wǒ gèng xǐhuan hóngsè.\nArti: Apakah kamu suka warna ini? Saya lebih suka merah.\n\nPembahasan: 红色 berarti merah. 更喜欢 berarti lebih menyukai."
    },
    {
      "id": "hsk2-l12",
      "sectionId": "hsk-listening",
      "prompt": "Apa pekerjaan kakak perempuan itu?",
      "options": [
        "Guru",
        "Dokter",
        "Pelajar"
      ],
      "correctIndex": 1,
      "explanation": "Naskah audio: 你姐姐做什么工作？她在医院工作，是医生。\nPinyin: Nǐ jiějie zuò shénme gōngzuò? Tā zài yīyuàn gōngzuò, shì yīshēng.\nArti: Apa pekerjaan kakak perempuanmu? Dia bekerja di rumah sakit sebagai dokter.\n\nPembahasan: 医生 adalah dokter. 医院 adalah rumah sakit, yaitu tempat bekerja, bukan nama pekerjaannya."
    },
    {
      "id": "hsk2-l13",
      "sectionId": "hsk-listening",
      "prompt": "Apa yang sedang dilakukan penjawab?",
      "options": [
        "Tidur",
        "Bekerja di kantor",
        "Memasak"
      ],
      "correctIndex": 2,
      "explanation": "Naskah audio: 我们出去走走吧。等一下，我正在做饭。\nPinyin: Wǒmen chūqu zǒuzou ba. Děng yíxià, wǒ zhèngzài zuò fàn.\nArti: Mari keluar berjalan-jalan. Tunggu sebentar, saya sedang memasak.\n\nPembahasan: 正在做饭 = sedang memasak. 等一下 meminta orang lain menunggu sebentar."
    },
    {
      "id": "hsk2-l14",
      "sectionId": "hsk-listening",
      "prompt": "Di mana stasiun itu?",
      "options": [
        "Di belakang rumah",
        "Di sebelah sekolah",
        "Di dalam sekolah"
      ],
      "correctIndex": 1,
      "explanation": "Naskah audio: 请问，车站在哪儿？就在学校旁边。\nPinyin: Qǐngwèn, chēzhàn zài nǎr? Jiù zài xuéxiào pángbiān.\nArti: Permisi, stasiun ada di mana? Tepat di sebelah sekolah.\n\nPembahasan: 旁边 berarti di sebelah. 就在 mempertegas lokasi yang dekat atau tepat di tempat tersebut."
    },
    {
      "id": "hsk2-l15",
      "sectionId": "hsk-listening",
      "prompt": "Apa yang sekarang diinginkan penjawab?",
      "options": [
        "Teh",
        "Air",
        "Kopi"
      ],
      "correctIndex": 0,
      "explanation": "Naskah audio: 你还要喝水吗？不要了，谢谢。我想喝点儿茶。\nPinyin: Nǐ hái yào hē shuǐ ma? Bú yào le, xièxie. Wǒ xiǎng hē diǎnr chá.\nArti: Masih ingin minum air? Tidak lagi, terima kasih. Saya ingin sedikit teh.\n\nPembahasan: 我想喝点儿茶 menyatakan keinginan minum sedikit teh. 不要了 menolak tambahan air."
    },
    {
      "id": "hsk2-l16",
      "sectionId": "hsk-listening",
      "prompt": "Hari apa mereka mengusulkan berenang?",
      "options": [
        "Minggu",
        "Jumat",
        "Sabtu"
      ],
      "correctIndex": 2,
      "explanation": "Naskah audio: 今天是星期五。我们明天不用上班，一起去游泳吧。\nPinyin: Jīntiān shì xīngqīwǔ. Wǒmen míngtiān bú yòng shàngbān, yìqǐ qù yóuyǒng ba.\nArti: Hari ini Jumat. Besok kita tidak perlu bekerja; mari berenang bersama.\n\nPembahasan: Hari ini Jumat, sehingga 明天 atau besok adalah Sabtu. 不用上班 berarti tidak perlu bekerja."
    },
    {
      "id": "hsk2-l17",
      "sectionId": "hsk-listening",
      "prompt": "Mengapa Xiaoli tidak datang ke kelas?",
      "options": [
        "Sakit",
        "Pergi berlibur",
        "Lupa jadwal"
      ],
      "correctIndex": 0,
      "explanation": "Naskah audio: 小李生病了，今天不能来上课。他想请老师帮他请假。\nPinyin: Xiǎo Lǐ shēngbìng le, jīntiān bù néng lái shàng kè. Tā xiǎng qǐng lǎoshī bāng tā qǐng jià.\nArti: Xiaoli sakit dan hari ini tidak bisa mengikuti pelajaran. Ia ingin meminta guru membantunya mengurus izin.\n\nPembahasan: 生病了 = jatuh sakit. 不能来上课 berarti tidak dapat hadir mengikuti pelajaran."
    },
    {
      "id": "hsk2-l18",
      "sectionId": "hsk-listening",
      "prompt": "Berapa lama jika berjalan kaki?",
      "options": [
        "Dua puluh menit",
        "Sepuluh menit",
        "Tiga puluh menit"
      ],
      "correctIndex": 1,
      "explanation": "Naskah audio: 我家离公司很近。走路只要十分钟，坐车要二十分钟。\nPinyin: Wǒ jiā lí gōngsī hěn jìn. Zǒu lù zhǐ yào shí fēnzhōng, zuò chē yào èrshí fēnzhōng.\nArti: Rumah saya dekat kantor. Jalan kaki hanya perlu sepuluh menit, naik kendaraan perlu dua puluh menit.\n\nPembahasan: 走路只要十分钟 = jalan kaki hanya memerlukan sepuluh menit. Dua puluh menit merujuk naik kendaraan."
    },
    {
      "id": "hsk2-l19",
      "sectionId": "hsk-listening",
      "prompt": "Apa yang dibelikan ibu?",
      "options": [
        "Telepon",
        "Buku",
        "Jam tangan"
      ],
      "correctIndex": 2,
      "explanation": "Naskah audio: 妈妈给我买了一块手表。我很喜欢，每天都戴着它。\nPinyin: Māma gěi wǒ mǎi le yí kuài shǒubiǎo. Wǒ hěn xǐhuan, měitiān dōu dài zhe tā.\nArti: Ibu membelikan saya sebuah jam tangan. Saya menyukainya dan memakainya setiap hari.\n\nPembahasan: 手表 adalah jam tangan. 块 merupakan penggolongnya; 戴 berarti mengenakan aksesori."
    },
    {
      "id": "hsk2-l20",
      "sectionId": "hsk-listening",
      "prompt": "Berapa total yang dibayar?",
      "options": [
        "Delapan belas yuan",
        "Enam yuan",
        "Tiga yuan"
      ],
      "correctIndex": 0,
      "explanation": "Naskah audio: 昨天我买了三斤苹果，一斤六块钱，一共十八块。\nPinyin: Zuótiān wǒ mǎi le sān jīn píngguǒ, yì jīn liù kuài qián, yígòng shíbā kuài.\nArti: Kemarin saya membeli tiga jin apel, enam yuan per jin, total delapan belas yuan.\n\nPembahasan: 一共十八块 menyatakan total delapan belas yuan. Perhitungannya tiga jin × enam yuan."
    },
    {
      "id": "hsk2-l21",
      "sectionId": "hsk-listening",
      "prompt": "Apa perubahan yang terjadi?",
      "options": [
        "Lebih sering sakit",
        "Tidak lagi berolahraga",
        "Tubuh lebih sehat"
      ],
      "correctIndex": 2,
      "explanation": "Naskah audio: 我以前不喜欢运动，现在每天都打篮球，身体比以前好了。\nPinyin: Wǒ yǐqián bù xǐhuan yùndòng, xiànzài měitiān dōu dǎ lánqiú, shēntǐ bǐ yǐqián hǎo le.\nArti: Dulu saya tidak suka olahraga. Sekarang saya bermain basket setiap hari dan tubuh saya lebih sehat daripada dulu.\n\nPembahasan: 身体比以前好了 = kondisi tubuh lebih baik daripada dulu. 以前 dan 现在 membedakan dahulu dan sekarang."
    },
    {
      "id": "hsk2-l22",
      "sectionId": "hsk-listening",
      "prompt": "Berapa selisih umur mereka?",
      "options": [
        "Delapan belas tahun",
        "Tiga tahun",
        "Lima belas tahun"
      ],
      "correctIndex": 1,
      "explanation": "Naskah audio: 哥哥比我大三岁。我今年十五岁，哥哥今年十八岁。\nPinyin: Gēge bǐ wǒ dà sān suì. Wǒ jīnnián shíwǔ suì, gēge jīnnián shíbā suì.\nArti: Kakak laki-laki tiga tahun lebih tua daripada saya. Saya lima belas tahun, kakak delapan belas tahun.\n\nPembahasan: 比我大三岁 menyatakan selisih umur tiga tahun. 15 dan 18 adalah umur masing-masing."
    },
    {
      "id": "hsk2-l23",
      "sectionId": "hsk-listening",
      "prompt": "Berapa soal yang belum selesai?",
      "options": [
        "Dua",
        "Semua",
        "Satu"
      ],
      "correctIndex": 0,
      "explanation": "Naskah audio: 这次考试不太难，但是我有两个问题没做完。\nPinyin: Zhè cì kǎoshì bú tài nán, dànshì wǒ yǒu liǎng ge wèntí méi zuò wán.\nArti: Ujian kali ini tidak terlalu sulit, tetapi ada dua soal yang belum saya selesaikan.\n\nPembahasan: 两个问题没做完 berarti dua soal belum diselesaikan. 不太难 tidak berarti semua soal telah selesai."
    },
    {
      "id": "hsk2-l24",
      "sectionId": "hsk-listening",
      "prompt": "Tiket apa yang akhirnya dibeli?",
      "options": [
        "Kereta",
        "Pesawat",
        "Bus"
      ],
      "correctIndex": 0,
      "explanation": "Naskah audio: 我本来想坐飞机去，但是飞机票太贵了，所以买了火车票。\nPinyin: Wǒ běnlái xiǎng zuò fēijī qù, dànshì fēijī piào tài guì le, suǒyǐ mǎi le huǒchē piào.\nArti: Awalnya saya ingin naik pesawat, tetapi tiketnya terlalu mahal, jadi saya membeli tiket kereta.\n\nPembahasan: 所以买了火车票 menunjukkan keputusan akhir membeli tiket kereta. Keinginan awal naik pesawat dibatalkan."
    },
    {
      "id": "hsk2-l25",
      "sectionId": "hsk-listening",
      "prompt": "Apa rencana pembicara?",
      "options": [
        "Bekerja di restoran itu",
        "Membuka restoran baru",
        "Datang lagi bersama teman"
      ],
      "correctIndex": 2,
      "explanation": "Naskah audio: 这家饭馆的菜很好吃，服务也很好。下次我想带朋友一起来。\nPinyin: Zhè jiā fànguǎn de cài hěn hǎochī, fúwù yě hěn hǎo. Xià cì wǒ xiǎng dài péngyou yìqǐ lái.\nArti: Masakan restoran ini enak dan pelayanannya baik. Lain kali saya ingin datang bersama teman.\n\nPembahasan: 下次我想带朋友一起来 = lain kali ingin mengajak teman datang bersama. Ini menunjukkan keinginan berkunjung kembali."
    },
    {
      "id": "hsk2-r1",
      "sectionId": "hsk-reading",
      "prompt": "今天太冷了，我不想出去。\nJīntiān tài lěng le, wǒ bù xiǎng chūqu.\nMengapa pembicara tidak ingin keluar?",
      "options": [
        "Karena lelah",
        "Karena sibuk",
        "Karena dingin"
      ],
      "correctIndex": 2,
      "explanation": "太冷了 (tài lěng le) berarti terlalu dingin. 不想出去 berarti tidak ingin keluar; alasan yang disebut adalah cuaca."
    },
    {
      "id": "hsk2-r2",
      "sectionId": "hsk-reading",
      "prompt": "他每天早上跑步。\nTā měitiān zǎoshang pǎobù.\nKegiatan apa yang dilakukan setiap pagi?",
      "options": [
        "Berlari",
        "Berenang",
        "Membaca"
      ],
      "correctIndex": 0,
      "explanation": "每天早上 = setiap pagi; 跑步 (pǎobù) = berlari. 每 menyatakan pengulangan setiap hari."
    },
    {
      "id": "hsk2-r3",
      "sectionId": "hsk-reading",
      "prompt": "这个房间比那个房间大。\nZhège fángjiān bǐ nàge fángjiān dà.\nPernyataan mana yang benar?",
      "options": [
        "Kedua kamar sama besar",
        "Kamar ini lebih besar",
        "Kamar itu lebih besar"
      ],
      "correctIndex": 1,
      "explanation": "Pola A 比 B + sifat membandingkan A dengan B. 这个房间 adalah kamar ini, yang lebih besar daripada kamar itu."
    },
    {
      "id": "hsk2-r4",
      "sectionId": "hsk-reading",
      "prompt": "我已经吃过饭了。\nWǒ yǐjīng chī guo fàn le.\nApakah pembicara sudah makan?",
      "options": [
        "Sudah",
        "Belum",
        "Tidak disebutkan"
      ],
      "correctIndex": 0,
      "explanation": "已经 (yǐjīng) berarti sudah; 吃过饭 menyatakan sudah makan. Ini bukan rencana makan nanti."
    },
    {
      "id": "hsk2-r5",
      "sectionId": "hsk-reading",
      "prompt": "这件衣服有点儿贵。\nZhè jiàn yīfu yǒudiǎnr guì.\nBagaimana pendapat pembicara tentang pakaian itu?",
      "options": [
        "Terlalu pendek",
        "Agak mahal",
        "Sangat murah"
      ],
      "correctIndex": 1,
      "explanation": "有点儿 (yǒudiǎnr) berarti agak, sering untuk penilaian yang kurang menyenangkan. 贵 berarti mahal."
    },
    {
      "id": "hsk2-r6",
      "sectionId": "hsk-reading",
      "prompt": "我正在 ___ 电视。\nWǒ zhèngzài ___ diànshì.",
      "options": [
        "看 kàn",
        "说 shuō",
        "听 tīng"
      ],
      "correctIndex": 0,
      "explanation": "看电视 = menonton televisi. 正在 menandai kegiatan yang sedang berlangsung; 听 berarti mendengar dan 说 berarti berbicara."
    },
    {
      "id": "hsk2-r7",
      "sectionId": "hsk-reading",
      "prompt": "因为下雨，___ 我们不去踢足球。\nYīnwèi xiàyǔ, ___ wǒmen bú qù tī zúqiú.",
      "options": [
        "但是 dànshì",
        "或者 huòzhě",
        "所以 suǒyǐ"
      ],
      "correctIndex": 2,
      "explanation": "因为…所以… menyatakan sebab dan akibat: karena hujan, maka kami tidak pergi bermain sepak bola."
    },
    {
      "id": "hsk2-r8",
      "sectionId": "hsk-reading",
      "prompt": "我想买两 ___ 票。\nWǒ xiǎng mǎi liǎng ___ piào.",
      "options": [
        "张 zhāng",
        "件 jiàn",
        "本 běn"
      ],
      "correctIndex": 0,
      "explanation": "张 adalah kata penggolong benda lembaran seperti tiket. 本 untuk buku dan 件 antara lain untuk pakaian."
    },
    {
      "id": "hsk2-r9",
      "sectionId": "hsk-reading",
      "prompt": "昨天他 ___ 来学校。\nZuótiān tā ___ lái xuéxiào. — Kemarin dia tidak datang ke sekolah.",
      "options": [
        "没 méi",
        "很 hěn",
        "别 bié"
      ],
      "correctIndex": 0,
      "explanation": "没 menegasikan kejadian lampau: 没来 berarti tidak datang. 别 dipakai untuk larangan, bukan laporan kejadian kemarin."
    },
    {
      "id": "hsk2-r10",
      "sectionId": "hsk-reading",
      "prompt": "你 ___ 我高。\nNǐ ___ wǒ gāo. — Kamu lebih tinggi daripada saya.",
      "options": [
        "在 zài",
        "比 bǐ",
        "向 xiàng"
      ],
      "correctIndex": 1,
      "explanation": "比 menghubungkan dua pihak yang dibandingkan. 你比我高 = kamu lebih tinggi daripada saya."
    },
    {
      "id": "hsk2-r11",
      "sectionId": "hsk-reading",
      "prompt": "请再说 ___。\nQǐng zài shuō ___. — Tolong katakan sekali lagi.",
      "options": [
        "一些 yìxiē",
        "一起 yìqǐ",
        "一次 yí cì"
      ],
      "correctIndex": 2,
      "explanation": "次 menghitung frekuensi tindakan. 再说一次 berarti katakan sekali lagi."
    },
    {
      "id": "hsk2-r12",
      "sectionId": "hsk-reading",
      "prompt": "他 ___ 游泳，但是不会开车。\nTā ___ yóuyǒng, dànshì bú huì kāichē.",
      "options": [
        "会 huì",
        "有 yǒu",
        "是 shì"
      ],
      "correctIndex": 0,
      "explanation": "会 menyatakan kemampuan yang dipelajari: 会游泳 = bisa berenang. 但是 menandai pertentangan dengan tidak bisa menyetir."
    },
    {
      "id": "hsk2-r13",
      "sectionId": "hsk-reading",
      "prompt": "我从家 ___ 学校要走十分钟。\nWǒ cóng jiā ___ xuéxiào yào zǒu shí fēnzhōng.",
      "options": [
        "和 hé",
        "到 dào",
        "也 yě"
      ],
      "correctIndex": 1,
      "explanation": "从…到… berarti dari…ke…. Kalimat menyatakan berjalan dari rumah ke sekolah membutuhkan sepuluh menit."
    },
    {
      "id": "hsk2-r14",
      "sectionId": "hsk-reading",
      "prompt": "你喜欢喝茶 ___ 喝咖啡？\nNǐ xǐhuan hē chá ___ hē kāfēi?\nPilih penghubung pertanyaan pilihan.",
      "options": [
        "还是 háishi",
        "所以 suǒyǐ",
        "因为 yīnwèi"
      ],
      "correctIndex": 0,
      "explanation": "还是 digunakan dalam pertanyaan pilihan: teh atau kopi? Ini berbeda dari 或者 yang biasa menghubungkan alternatif dalam pernyataan."
    },
    {
      "id": "hsk2-r15",
      "sectionId": "hsk-reading",
      "prompt": "___ 说话，老师来了。\n___ shuōhuà, lǎoshī lái le. — Jangan bicara, guru sudah datang.",
      "options": [
        "都 dōu",
        "最 zuì",
        "别 bié"
      ],
      "correctIndex": 2,
      "explanation": "别 + kata kerja adalah larangan. 别说话 = jangan berbicara; 都 berarti semuanya dan 最 berarti paling."
    },
    {
      "id": "hsk2-r16",
      "sectionId": "hsk-reading",
      "prompt": "你怎么去上班？\nNǐ zěnme qù shàngbān?\nPilih jawaban paling sesuai.",
      "options": [
        "我坐公共汽车去。",
        "我八点上班。",
        "我在医院工作。"
      ],
      "correctIndex": 0,
      "explanation": "怎么 menanyakan cara. 我坐公共汽车去 (wǒ zuò gōnggòng qìchē qù) menjawab bahwa pembicara naik bus, bukan jam atau tempat bekerja."
    },
    {
      "id": "hsk2-r17",
      "sectionId": "hsk-reading",
      "prompt": "你觉得这本书怎么样？\nNǐ juéde zhè běn shū zěnmeyàng?\nPilih jawaban paling sesuai.",
      "options": [
        "我觉得很有意思。",
        "我在图书馆。",
        "我买了两本。"
      ],
      "correctIndex": 0,
      "explanation": "怎么样 meminta penilaian. 我觉得很有意思 (wǒ juéde hěn yǒu yìsi) = menurut saya sangat menarik."
    },
    {
      "id": "hsk2-r18",
      "sectionId": "hsk-reading",
      "prompt": "你为什么没来？\nNǐ wèishénme méi lái?\nPilih jawaban paling sesuai.",
      "options": [
        "明天星期六。",
        "我来过这里。",
        "因为我生病了。"
      ],
      "correctIndex": 2,
      "explanation": "为什么 menanyakan alasan. 因为我生病了 (yīnwèi wǒ shēngbìng le) = karena saya sakit."
    },
    {
      "id": "hsk2-r19",
      "sectionId": "hsk-reading",
      "prompt": "你什么时候回来？\nNǐ shénme shíhou huílai?\nPilih jawaban paling sesuai.",
      "options": [
        "明天下午。",
        "我和朋友去。",
        "我坐飞机去。"
      ],
      "correctIndex": 0,
      "explanation": "什么时候 menanyakan waktu. 明天下午 (míngtiān xiàwǔ) berarti besok setelah tengah hari."
    },
    {
      "id": "hsk2-r20",
      "sectionId": "hsk-reading",
      "prompt": "请问，去车站怎么走？\nQǐngwèn, qù chēzhàn zěnme zǒu?\nPilih jawaban paling sesuai.",
      "options": [
        "向前走，再向右走。",
        "我昨天去了。",
        "车票十块钱。"
      ],
      "correctIndex": 0,
      "explanation": "Pertanyaan meminta arah ke stasiun. 向前走，再向右走 = jalan ke depan, lalu ke kanan. Pilihan lain menjawab harga dan pengalaman."
    },
    {
      "id": "hsk2-r21",
      "sectionId": "hsk-reading",
      "prompt": "小王每天七点起床，八点到公司。他今天起晚了，九点才到公司。\nXiǎo Wáng měitiān qī diǎn qǐchuáng, bā diǎn dào gōngsī. Tā jīntiān qǐ wǎn le, jiǔ diǎn cái dào gōngsī.\nJam berapa Xiaowang tiba di kantor hari ini?",
      "options": [
        "Pukul delapan",
        "Pukul sembilan",
        "Pukul tujuh"
      ],
      "correctIndex": 1,
      "explanation": "Kebiasaannya tiba pukul delapan, tetapi 今天…九点才到 berarti hari ini baru tiba pukul sembilan. Bedakan kebiasaan dan kejadian hari ini."
    },
    {
      "id": "hsk2-r22",
      "sectionId": "hsk-reading",
      "prompt": "姐姐喜欢唱歌，妹妹喜欢跳舞。她们都喜欢听音乐。\nJiějie xǐhuan chànggē, mèimei xǐhuan tiàowǔ. Tāmen dōu xǐhuan tīng yīnyuè.\nApa yang disukai keduanya?",
      "options": [
        "Mendengarkan musik",
        "Menari",
        "Menyanyi"
      ],
      "correctIndex": 0,
      "explanation": "都 berarti keduanya/semuanya. 她们都喜欢听音乐 secara eksplisit menyatakan kesukaan yang sama."
    },
    {
      "id": "hsk2-r23",
      "sectionId": "hsk-reading",
      "prompt": "这家商店的苹果一斤四块钱，旁边那家一斤五块钱。我在这家买了两斤。\nZhè jiā shāngdiàn de píngguǒ yì jīn sì kuài qián, pángbiān nà jiā yì jīn wǔ kuài qián. Wǒ zài zhè jiā mǎi le liǎng jīn.\nBerapa yang dibayar pembicara?",
      "options": [
        "Empat yuan",
        "Delapan yuan",
        "Sepuluh yuan"
      ],
      "correctIndex": 1,
      "explanation": "Pembelian dilakukan di toko ini dengan harga empat yuan per jīn. Dua jīn × empat yuan = delapan yuan; harga toko sebelah adalah pengecoh."
    },
    {
      "id": "hsk2-r24",
      "sectionId": "hsk-reading",
      "prompt": "明天我们去看电影。电影三点开始，我们两点半在学校门口见面。\nMíngtiān wǒmen qù kàn diànyǐng. Diànyǐng sān diǎn kāishǐ, wǒmen liǎng diǎn bàn zài xuéxiào ménkǒu jiànmiàn.\nKapan mereka bertemu?",
      "options": [
        "Pukul 3.30",
        "Pukul 3.00",
        "Pukul 2.30"
      ],
      "correctIndex": 2,
      "explanation": "两点半 = pukul dua lewat setengah jam. 三点 adalah jam film mulai, bukan waktu bertemu."
    },
    {
      "id": "hsk2-r25",
      "sectionId": "hsk-reading",
      "prompt": "我去年去过北京，今年想去上海。但是工作很忙，我还没买票。\nWǒ qùnián qù guo Běijīng, jīnnián xiǎng qù Shànghǎi. Dànshì gōngzuò hěn máng, wǒ hái méi mǎi piào.\nPernyataan mana yang sesuai?",
      "options": [
        "Pembicara pernah ke Beijing",
        "Tahun ini pembicara tidak bekerja",
        "Tiket Shanghai sudah dibeli"
      ],
      "correctIndex": 0,
      "explanation": "去年去过北京 menyatakan pernah ke Beijing tahun lalu. 还没买票 berarti belum membeli tiket; rencana Shanghai belum berarti sudah berangkat."
    },
    {
      "id": "hsk2-w1",
      "sectionId": "hsk-writing",
      "answerType": "text",
      "acceptedAnswers": [
        "我每天学习汉语",
        "每天我学习汉语"
      ],
      "prompt": "Susun semua kata menjadi kalimat Mandarin yang benar. Ketik hanzi.\n每天 / 我 / 学习 / 汉语",
      "options": [],
      "correctIndex": -1,
      "explanation": "我每天学习汉语。Wǒ měitiān xuéxí Hànyǔ. Artinya saya belajar Mandarin setiap hari. Keterangan waktu 每天 dapat diletakkan sebelum atau sesudah subjek."
    },
    {
      "id": "hsk2-w2",
      "sectionId": "hsk-writing",
      "answerType": "text",
      "acceptedAnswers": [
        "他比我高"
      ],
      "prompt": "Susun semua kata agar berarti “Dia lebih tinggi daripada saya”. Ketik hanzi.\n比 / 他 / 我 / 高",
      "options": [],
      "correctIndex": -1,
      "explanation": "他比我高。Tā bǐ wǒ gāo. Dia lebih tinggi daripada saya. Pola A 比 B 高 menyatakan A lebih tinggi daripada B; menukar 我 dan 他 akan membalik maknanya."
    },
    {
      "id": "hsk2-w3",
      "sectionId": "hsk-writing",
      "answerType": "text",
      "acceptedAnswers": [
        "妈妈正在做饭"
      ],
      "prompt": "Susun semua kata menjadi kalimat Mandarin yang benar.\n正在 / 妈妈 / 做饭",
      "options": [],
      "correctIndex": -1,
      "explanation": "妈妈正在做饭。Māma zhèngzài zuò fàn. Ibu sedang memasak. 正在 ditempatkan sebelum kata kerja untuk kegiatan berlangsung."
    },
    {
      "id": "hsk2-w4",
      "sectionId": "hsk-writing",
      "answerType": "text",
      "acceptedAnswers": [
        "你去过北京吗"
      ],
      "prompt": "Susun semua kata menjadi pertanyaan yang benar.\n去 / 你 / 过 / 北京 / 吗",
      "options": [],
      "correctIndex": -1,
      "explanation": "你去过北京吗？Nǐ qù guo Běijīng ma? Apakah kamu pernah ke Beijing? 过 mengikuti kata kerja dan 吗 berada di akhir."
    },
    {
      "id": "hsk2-w5",
      "sectionId": "hsk-writing",
      "answerType": "text",
      "acceptedAnswers": [
        "我想买两张票"
      ],
      "prompt": "Susun semua kata menjadi kalimat yang benar.\n买 / 我 / 想 / 两张 / 票",
      "options": [],
      "correctIndex": -1,
      "explanation": "我想买两张票。Wǒ xiǎng mǎi liǎng zhāng piào. Saya ingin membeli dua tiket. Penggolong 张 berada di antara jumlah dan tiket."
    },
    {
      "id": "hsk2-w6",
      "sectionId": "hsk-writing",
      "answerType": "text",
      "acceptedAnswers": [
        "茶"
      ],
      "prompt": "Lengkapi bagian kosong dengan hanzi sesuai pinyin. Ketik hanya kata yang hilang.\n我喜欢喝 ___。\nPinyin: chá",
      "options": [],
      "correctIndex": -1,
      "explanation": "茶 (chá) berarti teh. Kalimat lengkap: 我喜欢喝茶。Jangan menjawab dengan pinyin; bagian ini melatih penulisan hanzi."
    },
    {
      "id": "hsk2-w7",
      "sectionId": "hsk-writing",
      "answerType": "text",
      "acceptedAnswers": [
        "星期一"
      ],
      "prompt": "Lengkapi dengan hanzi sesuai pinyin. Ketik hanya kata yang hilang.\n今天是 ___。\nPinyin: xīngqīyī",
      "options": [],
      "correctIndex": -1,
      "explanation": "星期一 berarti Senin. Pinyin xīngqīyī terdiri dari 星期 (pekan/hari dalam pekan) dan 一 (satu)."
    },
    {
      "id": "hsk2-w8",
      "sectionId": "hsk-writing",
      "answerType": "text",
      "acceptedAnswers": [
        "公共汽车"
      ],
      "prompt": "Lengkapi dengan hanzi sesuai pinyin. Ketik hanya kata yang hilang.\n我每天坐 ___ 去学校。\nPinyin: gōnggòng qìchē",
      "options": [],
      "correctIndex": -1,
      "explanation": "公共汽车 berarti bus. Kalimat lengkap menyatakan pergi ke sekolah naik bus setiap hari."
    },
    {
      "id": "hsk2-w9",
      "sectionId": "hsk-writing",
      "answerType": "text",
      "acceptedAnswers": [
        "医生"
      ],
      "prompt": "Lengkapi dengan hanzi sesuai pinyin. Ketik hanya kata yang hilang.\n他在医院工作，是一名 ___。\nPinyin: yīshēng",
      "options": [],
      "correctIndex": -1,
      "explanation": "医生 (yīshēng) berarti dokter. 医院 adalah rumah sakit, tempat dokter bekerja."
    },
    {
      "id": "hsk2-w10",
      "sectionId": "hsk-writing",
      "answerType": "text",
      "acceptedAnswers": [
        "朋友"
      ],
      "prompt": "Lengkapi dengan hanzi sesuai pinyin. Ketik hanya kata yang hilang.\n这是我的 ___，他叫小王。\nPinyin: péngyou",
      "options": [],
      "correctIndex": -1,
      "explanation": "朋友 (péngyou) berarti teman. Suku kata kedua bernada netral; hanzi yang diminta adalah 朋友."
    }
  ]
};
