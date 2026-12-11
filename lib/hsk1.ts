import type { Quiz } from "./catalog";
export const hsk1Practice: Quiz = {
  "id": "hsk-1-practice-a",
  "title": "HSK 1 · Latihan Lengkap A",
  "description": "40 soal orisinal: 20 listening + 20 reading. Adaptasi pemula dengan petunjuk Indonesia; bukan ujian resmi. Skor latihan 0–100, bukan skor resmi HSK.",
  "language": "zh",
  "level": "beginner",
  "sections": [
    {
      "id": "hsk-listening",
      "groupId": "listening",
      "groupTitle": "Listening Mandarin",
      "title": "Listening · 听力",
      "shortTitle": "Listening",
      "durationMinutes": 20,
      "questionCount": 20,
      "instructions": "Dengarkan 20 nomor secara berurutan. Setiap kalimat/dialog dibaca dua kali. Pilih satu jawaban. Audio memuat jeda untuk menjawab.",
      "audio": "/materials/hsk1/listening-a.mp3",
      "directions": "Sebelum mulai: siapkan headphone dan atur volume. Audio lengkap berdurasi sekitar 5 menit. Setiap nomor dibacakan dua kali dengan jeda delapan detik. Baca pilihan sebelum rekaman nomor berikutnya. Jangan menunggu audio berhenti untuk menjawab. Setelah dikumpulkan, kamu dapat memutar ulang setiap nomor di pembahasan."
    },
    {
      "id": "hsk-reading",
      "groupId": "reading",
      "groupTitle": "Reading Mandarin",
      "title": "Reading · 阅读",
      "shortTitle": "Reading",
      "durationMinutes": 17,
      "questionCount": 20,
      "instructions": "Baca setiap soal dan pilih satu jawaban. Pinyin disediakan sebagai bantuan. Setelah dikumpulkan, kunci dan pembahasan tersedia."
    }
  ],
  "questions": [
    {
      "id": "hsk1-l1",
      "sectionId": "hsk-listening",
      "prompt": "Apa pekerjaan pembicara?",
      "options": [
        "Dokter",
        "Pelajar",
        "Guru"
      ],
      "correctIndex": 1,
      "explanation": "Naskah audio: 我是学生。\nPinyin: Wǒ shì xuésheng.\nArti: Saya seorang pelajar.\n\nPembahasan: 学生 (xuésheng) berarti pelajar; 我是学生 berarti saya seorang pelajar."
    },
    {
      "id": "hsk1-l2",
      "sectionId": "hsk-listening",
      "prompt": "Apa yang diminum?",
      "options": [
        "Teh",
        "Susu",
        "Air"
      ],
      "correctIndex": 2,
      "explanation": "Naskah audio: 我喝水。\nPinyin: Wǒ hē shuǐ.\nArti: Saya minum air.\n\nPembahasan: 水 (shuǐ) berarti air. 喝 (hē) berarti minum."
    },
    {
      "id": "hsk1-l3",
      "sectionId": "hsk-listening",
      "prompt": "Siapakah perempuan itu?",
      "options": [
        "Kakak",
        "Teman",
        "Ibu"
      ],
      "correctIndex": 2,
      "explanation": "Naskah audio: 她是我妈妈。\nPinyin: Tā shì wǒ māma.\nArti: Dia ibu saya.\n\nPembahasan: 妈妈 (māma) berarti ibu; 她是我妈妈 = dia ibu saya."
    },
    {
      "id": "hsk1-l4",
      "sectionId": "hsk-listening",
      "prompt": "Hari apakah hari ini?",
      "options": [
        "Minggu",
        "Selasa",
        "Senin"
      ],
      "correctIndex": 2,
      "explanation": "Naskah audio: 今天星期一。\nPinyin: Jīntiān xīngqīyī.\nArti: Hari ini Senin.\n\nPembahasan: 星期一 (xīngqīyī) adalah Senin; 今天 berarti hari ini."
    },
    {
      "id": "hsk1-l5",
      "sectionId": "hsk-listening",
      "prompt": "Berapa buah apel yang dimiliki?",
      "options": [
        "Dua",
        "Empat",
        "Tiga"
      ],
      "correctIndex": 2,
      "explanation": "Naskah audio: 我有三个苹果。\nPinyin: Wǒ yǒu sān ge píngguǒ.\nArti: Saya mempunyai tiga apel.\n\nPembahasan: 三个苹果 (sān ge píngguǒ) = tiga buah apel. 个 adalah kata penggolong."
    },
    {
      "id": "hsk1-l6",
      "sectionId": "hsk-listening",
      "prompt": "Di mana ayah berada?",
      "options": [
        "Toko",
        "Sekolah",
        "Rumah"
      ],
      "correctIndex": 2,
      "explanation": "Naskah audio: 爸爸在家。\nPinyin: Bàba zài jiā.\nArti: Ayah ada di rumah.\n\nPembahasan: 在家 (zài jiā) berarti berada di rumah."
    },
    {
      "id": "hsk1-l7",
      "sectionId": "hsk-listening",
      "prompt": "Apa yang disukai pembicara?",
      "options": [
        "Minum teh",
        "Membaca",
        "Makan nasi"
      ],
      "correctIndex": 0,
      "explanation": "Naskah audio: 我喜欢喝茶。\nPinyin: Wǒ xǐhuan hē chá.\nArti: Saya suka minum teh.\n\nPembahasan: 喜欢 (xǐhuan) berarti suka; 喝茶 (hē chá) = minum teh."
    },
    {
      "id": "hsk1-l8",
      "sectionId": "hsk-listening",
      "prompt": "Pukul berapa sekarang?",
      "options": [
        "Pukul sembilan",
        "Pukul delapan",
        "Pukul tujuh"
      ],
      "correctIndex": 1,
      "explanation": "Naskah audio: 现在八点。\nPinyin: Xiànzài bā diǎn.\nArti: Sekarang pukul delapan.\n\nPembahasan: 八点 (bā diǎn) = pukul delapan; 现在 berarti sekarang."
    },
    {
      "id": "hsk1-l9",
      "sectionId": "hsk-listening",
      "prompt": "Berapa harga buku?",
      "options": [
        "Lima yuan",
        "Sepuluh yuan",
        "Tujuh yuan"
      ],
      "correctIndex": 1,
      "explanation": "Naskah audio: 这本书十块钱。\nPinyin: Zhè běn shū shí kuài qián.\nArti: Buku ini harganya sepuluh yuan.\n\nPembahasan: 十块钱 (shí kuài qián) = sepuluh yuan. 本 adalah penggolong buku."
    },
    {
      "id": "hsk1-l10",
      "sectionId": "hsk-listening",
      "prompt": "Kapan pembicara pergi ke Beijing?",
      "options": [
        "Kemarin",
        "Besok",
        "Hari ini"
      ],
      "correctIndex": 1,
      "explanation": "Naskah audio: 我明天去北京。\nPinyin: Wǒ míngtiān qù Běijīng.\nArti: Saya besok pergi ke Beijing.\n\nPembahasan: 明天 (míngtiān) berarti besok; 去 berarti pergi."
    },
    {
      "id": "hsk1-l11",
      "sectionId": "hsk-listening",
      "prompt": "Siapa nama penjawab?",
      "options": [
        "小明 Xiǎo Míng",
        "小李 Xiǎo Lǐ",
        "小王 Xiǎo Wáng"
      ],
      "correctIndex": 0,
      "explanation": "Naskah audio: 你叫什么名字？我叫小明。\nPinyin: Nǐ jiào shénme míngzi? Wǒ jiào Xiǎo Míng.\nArti: Siapa namamu? Nama saya Xiaoming.\n\nPembahasan: 我叫小明 (wǒ jiào Xiǎo Míng) = nama saya Xiaoming."
    },
    {
      "id": "hsk1-l12",
      "sectionId": "hsk-listening",
      "prompt": "Berapa umur penjawab?",
      "options": [
        "Enam tahun",
        "Lima tahun",
        "Delapan tahun"
      ],
      "correctIndex": 0,
      "explanation": "Naskah audio: 你几岁？我六岁。\nPinyin: Nǐ jǐ suì? Wǒ liù suì.\nArti: Berapa umurmu? Saya enam tahun.\n\nPembahasan: 六岁 (liù suì) = enam tahun. 几岁 digunakan untuk menanyakan umur."
    },
    {
      "id": "hsk1-l13",
      "sectionId": "hsk-listening",
      "prompt": "Ke mana penjawab pergi?",
      "options": [
        "Rumah sakit",
        "Restoran",
        "Sekolah"
      ],
      "correctIndex": 2,
      "explanation": "Naskah audio: 你去哪儿？我去学校。\nPinyin: Nǐ qù nǎr? Wǒ qù xuéxiào.\nArti: Kamu pergi ke mana? Saya pergi ke sekolah.\n\nPembahasan: 学校 (xuéxiào) = sekolah. 去哪儿 berarti pergi ke mana."
    },
    {
      "id": "hsk1-l14",
      "sectionId": "hsk-listening",
      "prompt": "Hewan apa yang disukai penjawab?",
      "options": [
        "Burung",
        "Kucing",
        "Anjing"
      ],
      "correctIndex": 2,
      "explanation": "Naskah audio: 你喜欢猫吗？我喜欢狗。\nPinyin: Nǐ xǐhuan māo ma? Wǒ xǐhuan gǒu.\nArti: Apakah kamu suka kucing? Saya suka anjing.\n\nPembahasan: 狗 (gǒu) = anjing, sedangkan 猫 (māo) = kucing."
    },
    {
      "id": "hsk1-l15",
      "sectionId": "hsk-listening",
      "prompt": "Apakah penjawab bisa berbahasa Mandarin?",
      "options": [
        "Tidak diketahui",
        "Bisa",
        "Tidak bisa"
      ],
      "correctIndex": 1,
      "explanation": "Naskah audio: 你会说汉语吗？会。\nPinyin: Nǐ huì shuō Hànyǔ ma? Huì.\nArti: Apakah kamu bisa berbahasa Mandarin? Bisa.\n\nPembahasan: 会 (huì) menyatakan kemampuan yang dipelajari; jawaban 会 berarti bisa."
    },
    {
      "id": "hsk1-l16",
      "sectionId": "hsk-listening",
      "prompt": "Apa yang dimakan?",
      "options": [
        "Roti",
        "Apel",
        "Nasi"
      ],
      "correctIndex": 2,
      "explanation": "Naskah audio: 你吃什么？我吃米饭。\nPinyin: Nǐ chī shénme? Wǒ chī mǐfàn.\nArti: Apa yang kamu makan? Saya makan nasi.\n\nPembahasan: 米饭 (mǐfàn) berarti nasi; 吃 berarti makan."
    },
    {
      "id": "hsk1-l17",
      "sectionId": "hsk-listening",
      "prompt": "Apakah penjawab mempunyai uang?",
      "options": [
        "Ya",
        "Tidak diketahui",
        "Tidak"
      ],
      "correctIndex": 2,
      "explanation": "Naskah audio: 你有钱吗？我没有钱。\nPinyin: Nǐ yǒu qián ma? Wǒ méiyǒu qián.\nArti: Apakah kamu punya uang? Saya tidak punya uang.\n\nPembahasan: 没有 (méiyǒu) berarti tidak mempunyai. Negasi 有 memakai 没, bukan 不."
    },
    {
      "id": "hsk1-l18",
      "sectionId": "hsk-listening",
      "prompt": "Bagaimana cuaca hari ini?",
      "options": [
        "Dingin",
        "Panas",
        "Hangat"
      ],
      "correctIndex": 0,
      "explanation": "Naskah audio: 今天热吗？今天很冷。\nPinyin: Jīntiān rè ma? Jīntiān hěn lěng.\nArti: Apakah hari ini panas? Hari ini dingin.\n\nPembahasan: 冷 (lěng) = dingin; 很冷 = dingin/sangat dingin, bergantung konteks."
    },
    {
      "id": "hsk1-l19",
      "sectionId": "hsk-listening",
      "prompt": "Milik siapa cangkir itu?",
      "options": [
        "Ibu",
        "Guru",
        "Pembicara"
      ],
      "correctIndex": 1,
      "explanation": "Naskah audio: 这是谁的杯子？是老师的。\nPinyin: Zhè shì shéi de bēizi? Shì lǎoshī de.\nArti: Cangkir ini milik siapa? Milik guru.\n\nPembahasan: 老师的 (lǎoshī de) berarti milik guru. 的 menandai kepemilikan."
    },
    {
      "id": "hsk1-l20",
      "sectionId": "hsk-listening",
      "prompt": "Kapan penjawab akan datang?",
      "options": [
        "Malam",
        "Sore/siang setelah tengah hari",
        "Pagi"
      ],
      "correctIndex": 1,
      "explanation": "Naskah audio: 你什么时候来？我下午来。\nPinyin: Nǐ shénme shíhou lái? Wǒ xiàwǔ lái.\nArti: Kapan kamu datang? Saya datang setelah tengah hari.\n\nPembahasan: 下午 (xiàwǔ) adalah waktu setelah tengah hari, sebelum malam."
    },
    {
      "id": "hsk1-r1",
      "sectionId": "hsk-reading",
      "prompt": "你好！(Nǐ hǎo!) berarti …",
      "options": [
        "Selamat tinggal!",
        "Halo!",
        "Maaf!"
      ],
      "correctIndex": 1,
      "explanation": "你好 adalah sapaan halo. 再见 berarti selamat tinggal dan 对不起 berarti maaf."
    },
    {
      "id": "hsk1-r2",
      "sectionId": "hsk-reading",
      "prompt": "谢谢 (xièxie) berarti …",
      "options": [
        "Terima kasih",
        "Tidak apa-apa",
        "Sampai jumpa"
      ],
      "correctIndex": 0,
      "explanation": "谢谢 digunakan untuk mengucapkan terima kasih."
    },
    {
      "id": "hsk1-r3",
      "sectionId": "hsk-reading",
      "prompt": "哪一个是“air”？",
      "options": [
        "人 rén",
        "水 shuǐ",
        "火 huǒ"
      ],
      "correctIndex": 1,
      "explanation": "水 (shuǐ) = air; 火 = api; 人 = orang."
    },
    {
      "id": "hsk1-r4",
      "sectionId": "hsk-reading",
      "prompt": "三 (sān) adalah angka …",
      "options": [
        "3",
        "5",
        "4"
      ],
      "correctIndex": 0,
      "explanation": "三 = tiga; 四 (sì) = empat; 五 (wǔ) = lima."
    },
    {
      "id": "hsk1-r5",
      "sectionId": "hsk-reading",
      "prompt": "哪一个是“guru”？",
      "options": [
        "朋友 péngyou",
        "老师 lǎoshī",
        "学生 xuésheng"
      ],
      "correctIndex": 1,
      "explanation": "老师 berarti guru; 学生 = pelajar; 朋友 = teman."
    },
    {
      "id": "hsk1-r6",
      "sectionId": "hsk-reading",
      "prompt": "我 ___ 中国人。(Wǒ ___ Zhōngguó rén.)",
      "options": [
        "在 zài",
        "有 yǒu",
        "是 shì"
      ],
      "correctIndex": 2,
      "explanation": "是 menghubungkan subjek dan identitas: 我是中国人 = saya orang Tiongkok."
    },
    {
      "id": "hsk1-r7",
      "sectionId": "hsk-reading",
      "prompt": "你 ___ 名字？(Nǐ ___ míngzi?)",
      "options": [
        "多少 duōshao",
        "叫什么 jiào shénme",
        "在哪儿 zài nǎr"
      ],
      "correctIndex": 1,
      "explanation": "你叫什么名字？ = Siapa namamu? 叫 berarti bernama."
    },
    {
      "id": "hsk1-r8",
      "sectionId": "hsk-reading",
      "prompt": "我 ___ 钱。(Wǒ ___ qián.) — Saya tidak punya uang.",
      "options": [
        "没有 méiyǒu",
        "不在 bú zài",
        "不是 bú shì"
      ],
      "correctIndex": 0,
      "explanation": "没有 adalah bentuk negatif 有: tidak mempunyai."
    },
    {
      "id": "hsk1-r9",
      "sectionId": "hsk-reading",
      "prompt": "这是我 ___ 书。(Zhè shì wǒ ___ shū.)",
      "options": [
        "的 de",
        "呢 ne",
        "吗 ma"
      ],
      "correctIndex": 0,
      "explanation": "我的书 = buku saya. 的 menunjukkan kepemilikan."
    },
    {
      "id": "hsk1-r10",
      "sectionId": "hsk-reading",
      "prompt": "你是老师 ___？(Nǐ shì lǎoshī ___?)",
      "options": [
        "不 bù",
        "吗 ma",
        "的 de"
      ],
      "correctIndex": 1,
      "explanation": "吗 di akhir kalimat mengubah pernyataan menjadi pertanyaan ya/tidak."
    },
    {
      "id": "hsk1-r11",
      "sectionId": "hsk-reading",
      "prompt": "你好吗？(Nǐ hǎo ma?) Pilih jawaban paling sesuai.",
      "options": [
        "这是书。",
        "我叫小明。",
        "我很好。"
      ],
      "correctIndex": 2,
      "explanation": "我很好 (wǒ hěn hǎo) = saya baik. Pertanyaan menanyakan kabar, bukan nama."
    },
    {
      "id": "hsk1-r12",
      "sectionId": "hsk-reading",
      "prompt": "谢谢！(Xièxie!) Pilih tanggapan yang sesuai.",
      "options": [
        "我三岁。",
        "她在家。",
        "不客气。"
      ],
      "correctIndex": 2,
      "explanation": "不客气 (bú kèqi) = sama-sama; tanggapan terhadap ucapan terima kasih."
    },
    {
      "id": "hsk1-r13",
      "sectionId": "hsk-reading",
      "prompt": "你去哪儿？(Nǐ qù nǎr?) Pilih jawaban yang sesuai.",
      "options": [
        "我去学校。",
        "我很好。",
        "我叫小王。"
      ],
      "correctIndex": 0,
      "explanation": "我去学校 (wǒ qù xuéxiào) menjawab tujuan: saya pergi ke sekolah."
    },
    {
      "id": "hsk1-r14",
      "sectionId": "hsk-reading",
      "prompt": "现在几点？(Xiànzài jǐ diǎn?) Pilih jawaban yang sesuai.",
      "options": [
        "我九岁。",
        "现在九点。",
        "今天星期一。"
      ],
      "correctIndex": 1,
      "explanation": "现在九点 (xiànzài jiǔ diǎn) = sekarang pukul sembilan. 岁 menyatakan umur."
    },
    {
      "id": "hsk1-r15",
      "sectionId": "hsk-reading",
      "prompt": "这是谁？(Zhè shì shéi?) Pilih jawaban yang sesuai.",
      "options": [
        "这是我爸爸。",
        "这是书。",
        "这是水。"
      ],
      "correctIndex": 0,
      "explanation": "谁 (shéi) menanyakan orang. 这是我爸爸 = ini ayah saya."
    },
    {
      "id": "hsk1-r16",
      "sectionId": "hsk-reading",
      "prompt": "我叫小红。我是学生。\nWǒ jiào Xiǎohóng. Wǒ shì xuésheng.\nApa pekerjaan Xiaohong?",
      "options": [
        "Guru",
        "Dokter",
        "Pelajar"
      ],
      "correctIndex": 2,
      "explanation": "Kalimat kedua secara langsung menyatakan 我是学生 = saya seorang pelajar."
    },
    {
      "id": "hsk1-r17",
      "sectionId": "hsk-reading",
      "prompt": "妈妈在家。爸爸在学校。\nMāma zài jiā. Bàba zài xuéxiào.\nDi mana ayah?",
      "options": [
        "Rumah",
        "Sekolah",
        "Toko"
      ],
      "correctIndex": 1,
      "explanation": "爸爸在学校 = ayah berada di sekolah. Jangan tertukar dengan lokasi ibu."
    },
    {
      "id": "hsk1-r18",
      "sectionId": "hsk-reading",
      "prompt": "我有两个苹果。他有三个苹果。\nWǒ yǒu liǎng ge píngguǒ. Tā yǒu sān ge píngguǒ.\nBerapa apel milik 他 (dia)?",
      "options": [
        "Tiga",
        "Satu",
        "Dua"
      ],
      "correctIndex": 0,
      "explanation": "他有三个苹果 berarti dia mempunyai tiga apel. 两个 adalah jumlah milik pembicara."
    },
    {
      "id": "hsk1-r19",
      "sectionId": "hsk-reading",
      "prompt": "今天星期二，明天星期三。\nJīntiān xīngqīèr, míngtiān xīngqīsān.\nHari apakah besok?",
      "options": [
        "Senin",
        "Rabu",
        "Selasa"
      ],
      "correctIndex": 1,
      "explanation": "明天星期三 = besok hari Rabu. 星期二 adalah Selasa."
    },
    {
      "id": "hsk1-r20",
      "sectionId": "hsk-reading",
      "prompt": "我喜欢喝茶，不喜欢喝水。\nWǒ xǐhuan hē chá, bù xǐhuan hē shuǐ.\nMinuman apa yang disukai pembicara?",
      "options": [
        "Air",
        "Teh",
        "Kopi"
      ],
      "correctIndex": 1,
      "explanation": "喜欢喝茶 = suka minum teh; 不喜欢喝水 = tidak suka minum air."
    }
  ]
};
