import type { Quiz } from "./catalog";
export const hsk3Practice: Quiz = {
  "id": "hsk-3-practice-a",
  "title": "HSK 3 · Latihan Lengkap A",
  "description": "70 soal orisinal adaptasi format terbaru: 30 listening, 30 reading, 10 writing. Petunjuk dan pembahasan Indonesia. Nilai latihan, bukan skor resmi HSK.",
  "language": "zh",
  "level": "intermediate",
  "sections": [
    {
      "id": "hsk-listening",
      "groupId": "listening",
      "groupTitle": "Listening · 听力",
      "title": "Listening · 听力",
      "shortTitle": "Listening",
      "durationMinutes": 28,
      "questionCount": 30,
      "instructions": "Dengarkan 30 nomor, masing-masing dibaca dua kali. Bagian ini menyediakan 23 menit listening dan 5 menit pemeriksaan jawaban dalam satu timer 28 menit. Rekaman latihan lebih singkat daripada durasi bagian; gunakan sisa waktu untuk memeriksa jawaban.",
      "audio": "/materials/hsk3/listening-a.mp3"
    },
    {
      "id": "hsk-reading",
      "groupId": "reading",
      "groupTitle": "Reading · 阅读",
      "title": "Reading · 阅读",
      "shortTitle": "Reading",
      "durationMinutes": 30,
      "questionCount": 30,
      "instructions": "Pilih satu jawaban terbaik. Bagian ini melatih kosakata, susunan kalimat, dan pemahaman bacaan. Petunjuk Indonesia adalah bantuan dalam latihan adaptasi ini."
    },
    {
      "id": "hsk-writing",
      "groupId": "writing",
      "groupTitle": "Writing · 书写",
      "title": "Writing · 书写",
      "shortTitle": "Writing",
      "durationMinutes": 20,
      "questionCount": 10,
      "instructions": "Nomor 1–5: susun kata sesuai makna yang diminta. Nomor 6–10: lengkapi hanzi berdasarkan konteks dan pinyin. Gunakan hanzi sederhana dan IME Mandarin. Penilaian otomatis menerima varian kunci terdaftar; spasi dan tanda baca diabaikan. Ini bukan penilaian resmi HSK."
    }
  ],
  "questions": [
    {
      "id": "hsk3-l1",
      "sectionId": "hsk-listening",
      "prompt": "Bagaimana penilaian pembicara terhadap makanan?",
      "options": [
        "Tidak enak",
        "Cukup enak",
        "Terlalu mahal"
      ],
      "correctIndex": 1,
      "explanation": "Naskah audio: 这家饭店虽然很小，但是味道不错。\nPinyin: Zhè jiā fàndiàn suīrán hěn xiǎo, dànshì wèidào búcuò.\nArti: Restoran ini kecil, tetapi rasa makanannya cukup enak.\n\nPembahasan: 虽然…但是… menunjukkan pertentangan. 很小 merujuk ukuran tempat; 味道不错 menilai rasa makanan secara positif."
    },
    {
      "id": "hsk3-l2",
      "sectionId": "hsk-listening",
      "prompt": "Kapan jadwal rapat yang baru?",
      "options": [
        "Besok pukul tiga pagi",
        "Besok pukul tiga sore",
        "Hari ini pukul tiga sore"
      ],
      "correctIndex": 1,
      "explanation": "Naskah audio: 会议改到明天下午三点，请大家准时参加。\nPinyin: Huìyì gǎi dào míngtiān xiàwǔ sān diǎn, qǐng dàjiā zhǔnshí cānjiā.\nArti: Rapat diubah menjadi besok pukul tiga sore; semua diminta hadir tepat waktu.\n\nPembahasan: 改到 berarti diubah ke waktu tertentu. 明天下午三点 menunjukkan jadwal baru, bukan jadwal semula."
    },
    {
      "id": "hsk3-l3",
      "sectionId": "hsk-listening",
      "prompt": "Di mana ponsel tertinggal?",
      "options": [
        "Di taksi",
        "Di kantor",
        "Di rumah"
      ],
      "correctIndex": 0,
      "explanation": "Naskah audio: 我把手机忘在出租车上了。\nPinyin: Wǒ bǎ shǒujī wàng zài chūzūchē shàng le.\nArti: Saya meninggalkan ponsel di dalam taksi.\n\nPembahasan: 忘在… menyatakan tertinggal di suatu tempat. 出租车 berarti taksi; 把 menempatkan objek sebelum tindakan."
    },
    {
      "id": "hsk3-l4",
      "sectionId": "hsk-listening",
      "prompt": "Hari apa museum tutup?",
      "options": [
        "Senin",
        "Minggu",
        "Selasa"
      ],
      "correctIndex": 0,
      "explanation": "Naskah audio: 除了星期一，这个博物馆每天都开门。\nPinyin: Chúle xīngqīyī, zhège bówùguǎn měitiān dōu kāimén.\nArti: Museum ini buka setiap hari kecuali Senin.\n\nPembahasan: 除了…都… di sini menyatakan pengecualian: semua hari buka selain Senin."
    },
    {
      "id": "hsk3-l5",
      "sectionId": "hsk-listening",
      "prompt": "Mengapa mereka memilih jalan lain?",
      "options": [
        "Jalan terlalu jauh",
        "Jalan tidak dikenal",
        "Jalan sedang diperbaiki"
      ],
      "correctIndex": 2,
      "explanation": "Naskah audio: 这条路正在修，我们走另一条路吧。\nPinyin: Zhè tiáo lù zhèngzài xiū, wǒmen zǒu lìng yì tiáo lù ba.\nArti: Jalan ini sedang diperbaiki; mari lewat jalan lain.\n\nPembahasan: 正在修 berarti sedang diperbaiki. 另一条路 adalah jalan yang lain."
    },
    {
      "id": "hsk3-l6",
      "sectionId": "hsk-listening",
      "prompt": "Apa yang ingin dilakukannya?",
      "options": [
        "Melanjutkan belajar",
        "Mengajar bahasa lain",
        "Berhenti belajar"
      ],
      "correctIndex": 0,
      "explanation": "Naskah audio: 他已经学了两年汉语，还想继续学习。\nPinyin: Tā yǐjīng xué le liǎng nián Hànyǔ, hái xiǎng jìxù xuéxí.\nArti: Dia sudah belajar Mandarin selama dua tahun dan ingin melanjutkan.\n\nPembahasan: 还想继续学习 menunjukkan keinginan melanjutkan. 两年 menyatakan durasi belajar yang sudah dijalani."
    },
    {
      "id": "hsk3-l7",
      "sectionId": "hsk-listening",
      "prompt": "Apa saran pembicara?",
      "options": [
        "Segera menyerah",
        "Mencoba sekali lagi",
        "Meminta orang lain mengerjakan"
      ],
      "correctIndex": 1,
      "explanation": "Naskah audio: 这件事并不难，你再试一次就会了。\nPinyin: Zhè jiàn shì bìng bù nán, nǐ zài shì yí cì jiù huì le.\nArti: Hal ini tidak sulit; coba sekali lagi, nanti kamu bisa.\n\nPembahasan: 再试一次 berarti mencoba sekali lagi. 并不难 menegaskan bahwa hal itu tidak sulit."
    },
    {
      "id": "hsk3-l8",
      "sectionId": "hsk-listening",
      "prompt": "Apa tujuan berjalan kaki ke kantor?",
      "options": [
        "Menghemat waktu",
        "Menghindari teman",
        "Menjaga kesehatan"
      ],
      "correctIndex": 2,
      "explanation": "Naskah audio: 为了身体健康，我现在每天走路上班。\nPinyin: Wèile shēntǐ jiànkāng, wǒ xiànzài měitiān zǒu lù shàngbān.\nArti: Demi kesehatan, sekarang saya berjalan kaki ke kantor setiap hari.\n\nPembahasan: 为了 memperkenalkan tujuan. 身体健康 berarti kesehatan tubuh, bukan alasan biaya atau waktu."
    },
    {
      "id": "hsk3-l9",
      "sectionId": "hsk-listening",
      "prompt": "Bagaimana tugas hari ini?",
      "options": [
        "Jauh lebih mudah",
        "Jauh lebih sulit",
        "Sama sulit"
      ],
      "correctIndex": 0,
      "explanation": "Naskah audio: 今天的作业比昨天的容易多了。\nPinyin: Jīntiān de zuòyè bǐ zuótiān de róngyì duō le.\nArti: Tugas hari ini jauh lebih mudah daripada tugas kemarin.\n\nPembahasan: 比…容易多了 berarti jauh lebih mudah dibandingkan. 多了 memperkuat derajat perbandingan."
    },
    {
      "id": "hsk3-l10",
      "sectionId": "hsk-listening",
      "prompt": "Apa yang terjadi ketika pembicara tiba?",
      "options": [
        "Kereta berangkat",
        "Stasiun tutup",
        "Kereta belum datang"
      ],
      "correctIndex": 0,
      "explanation": "Naskah audio: 我刚到车站，火车就开走了。\nPinyin: Wǒ gāng dào chēzhàn, huǒchē jiù kāi zǒu le.\nArti: Baru saja saya tiba di stasiun, kereta sudah berangkat.\n\nPembahasan: 刚…就… menunjukkan dua peristiwa yang terjadi berdekatan. 开走了 berarti telah berangkat meninggalkan tempat."
    },
    {
      "id": "hsk3-l11",
      "sectionId": "hsk-listening",
      "prompt": "Mengapa sepatu tidak dibeli?",
      "options": [
        "Warnanya jelek",
        "Harganya mahal",
        "Ukurannya kecil"
      ],
      "correctIndex": 2,
      "explanation": "Naskah audio: 你怎么不买这双鞋？颜色很好，可是有点儿小。\nPinyin: Nǐ zěnme bù mǎi zhè shuāng xié? Yánsè hěn hǎo, kěshì yǒudiǎnr xiǎo.\nArti: Mengapa tidak membeli sepatu ini? Warnanya bagus, tetapi agak kecil.\n\nPembahasan: 可是 menandai alasan yang berlawanan dengan pujian awal. 有点儿小 berarti agak kecil."
    },
    {
      "id": "hsk3-l12",
      "sectionId": "hsk-listening",
      "prompt": "Bagaimana keadaan tugas?",
      "options": [
        "Sudah semua selesai",
        "Belum mulai",
        "Tersisa dua soal"
      ],
      "correctIndex": 2,
      "explanation": "Naskah audio: 作业做完了吗？还差两道题。\nPinyin: Zuòyè zuò wán le ma? Hái chà liǎng dào tí.\nArti: Apakah tugas sudah selesai? Masih tersisa dua soal.\n\nPembahasan: 还差两道题 berarti masih kurang dua soal untuk selesai. 道 adalah penggolong soal."
    },
    {
      "id": "hsk3-l13",
      "sectionId": "hsk-listening",
      "prompt": "Kapan penjawab akan pindah?",
      "options": [
        "Malam ini",
        "Sebelum rumah diperbaiki",
        "Setelah rumah selesai diperbaiki"
      ],
      "correctIndex": 2,
      "explanation": "Naskah audio: 你打算什么时候搬家？等房子修好以后。\nPinyin: Nǐ dǎsuàn shénme shíhou bān jiā? Děng fángzi xiū hǎo yǐhòu.\nArti: Kapan kamu berencana pindah? Setelah rumah selesai diperbaiki.\n\nPembahasan: 等…以后 menunjukkan menunggu suatu kejadian selesai. 修好 berarti selesai memperbaiki dengan hasil baik."
    },
    {
      "id": "hsk3-l14",
      "sectionId": "hsk-listening",
      "prompt": "Seperti apa rekan kerja baru itu?",
      "options": [
        "Pendiam dan malas",
        "Ramah dan suka membantu",
        "Sering marah"
      ],
      "correctIndex": 1,
      "explanation": "Naskah audio: 你觉得新同事怎么样？很热情，也很愿意帮助别人。\nPinyin: Nǐ juéde xīn tóngshì zěnmeyàng? Hěn rèqíng, yě hěn yuànyì bāngzhù biérén.\nArti: Bagaimana menurutmu rekan kerja baru? Ramah dan suka membantu orang lain.\n\nPembahasan: 热情 berarti hangat/ramah. 愿意帮助别人 berarti bersedia membantu orang lain."
    },
    {
      "id": "hsk3-l15",
      "sectionId": "hsk-listening",
      "prompt": "Mengapa penjawab berjalan kaki?",
      "options": [
        "Sepedanya rusak",
        "Sepeda dipinjam teman",
        "Ingin olahraga"
      ],
      "correctIndex": 0,
      "explanation": "Naskah audio: 你为什么走路来？我的自行车坏了。\nPinyin: Nǐ wèishénme zǒu lù lái? Wǒ de zìxíngchē huài le.\nArti: Mengapa kamu datang berjalan kaki? Sepeda saya rusak.\n\nPembahasan: 坏了 menyatakan rusak. Jawaban menjelaskan alasan berjalan kaki, bukan sekadar kebiasaan."
    },
    {
      "id": "hsk3-l16",
      "sectionId": "hsk-listening",
      "prompt": "Apa syarat penjawab ikut?",
      "options": [
        "Berangkat siang",
        "Ada banyak teman",
        "Tidak hujan"
      ],
      "correctIndex": 2,
      "explanation": "Naskah audio: 明天去爬山吗？如果不下雨，我就去。\nPinyin: Míngtiān qù pá shān ma? Rúguǒ bú xiàyǔ, wǒ jiù qù.\nArti: Besok mau mendaki? Kalau tidak hujan, saya ikut.\n\nPembahasan: 如果…就… adalah pola syarat. Syarat yang disebut ialah 不下雨, tidak turun hujan."
    },
    {
      "id": "hsk3-l17",
      "sectionId": "hsk-listening",
      "prompt": "Bagaimana kemajuan membaca?",
      "options": [
        "Hampir selesai",
        "Sudah selesai",
        "Belum mulai"
      ],
      "correctIndex": 0,
      "explanation": "Naskah audio: 这本书你看完了吗？还没有，不过快看完了。\nPinyin: Zhè běn shū nǐ kàn wán le ma? Hái méiyǒu, búguò kuài kàn wán le.\nArti: Apakah buku ini sudah selesai kamu baca? Belum, tetapi hampir selesai.\n\nPembahasan: 快…了 menyatakan sesuatu hampir terjadi. 还没有 menegaskan bahwa kegiatan belum selesai."
    },
    {
      "id": "hsk3-l18",
      "sectionId": "hsk-listening",
      "prompt": "Bagaimana tanggapan penjawab?",
      "options": [
        "Tidak mendengar",
        "Bersedia membantu",
        "Menolak"
      ],
      "correctIndex": 1,
      "explanation": "Naskah audio: 你能帮我拿一下行李吗？当然可以。\nPinyin: Nǐ néng bāng wǒ ná yíxià xíngli ma? Dāngrán kěyǐ.\nArti: Bisakah kamu membantu membawa bagasi saya? Tentu bisa.\n\nPembahasan: 当然可以 berarti tentu bisa, sebuah persetujuan terhadap permintaan bantuan."
    },
    {
      "id": "hsk3-l19",
      "sectionId": "hsk-listening",
      "prompt": "Di mana nomor telepon disimpan?",
      "options": [
        "Di komputer kantor",
        "Di buku",
        "Di ponsel"
      ],
      "correctIndex": 2,
      "explanation": "Naskah audio: 你还记得他的电话号码吗？我存在手机里了。\nPinyin: Nǐ hái jìde tā de diànhuà hàomǎ ma? Wǒ cún zài shǒujī lǐ le.\nArti: Masih ingat nomor teleponnya? Saya menyimpannya di ponsel.\n\nPembahasan: 存在手机里 berarti disimpan di dalam ponsel. Penjawab tidak menyebut buku atau komputer."
    },
    {
      "id": "hsk3-l20",
      "sectionId": "hsk-listening",
      "prompt": "Apa penyebab kegembiraannya?",
      "options": [
        "Akan berlibur",
        "Mendapat pekerjaan baru",
        "Mendapat hadiah"
      ],
      "correctIndex": 1,
      "explanation": "Naskah audio: 为什么今天这么高兴？我找到新工作了。\nPinyin: Wèishénme jīntiān zhème gāoxìng? Wǒ zhǎo dào xīn gōngzuò le.\nArti: Mengapa begitu gembira hari ini? Saya memperoleh pekerjaan baru.\n\nPembahasan: 找到 menyatakan berhasil menemukan atau memperoleh. 新工作 adalah pekerjaan baru."
    },
    {
      "id": "hsk3-l21",
      "sectionId": "hsk-listening",
      "prompt": "Apa perubahan kebiasaannya?",
      "options": [
        "Sekarang datang lebih awal",
        "Sekarang bekerja dari rumah",
        "Sekarang makin terlambat"
      ],
      "correctIndex": 0,
      "explanation": "Naskah audio: 小张以前总是迟到，最近每天都提前十分钟到公司。\nPinyin: Xiǎo Zhāng yǐqián zǒngshì chídào, zuìjìn měitiān dōu tíqián shí fēnzhōng dào gōngsī.\nArti: Dulu Xiaozhang selalu terlambat, tetapi belakangan tiba sepuluh menit lebih awal setiap hari.\n\nPembahasan: 以前 dan 最近 membandingkan dulu dan belakangan. 提前十分钟 berarti sepuluh menit lebih awal."
    },
    {
      "id": "hsk3-l22",
      "sectionId": "hsk-listening",
      "prompt": "Mengapa pembicara menunggu Sabtu?",
      "options": [
        "Toko tutup pada hari lain",
        "Belum memilih pakaian",
        "Ada diskon akhir pekan"
      ],
      "correctIndex": 2,
      "explanation": "Naskah audio: 这家商店周末打折，所以我打算星期六再来买衣服。\nPinyin: Zhè jiā shāngdiàn zhōumò dǎzhé, suǒyǐ wǒ dǎsuàn xīngqīliù zài lái mǎi yīfu.\nArti: Toko ini memberi diskon pada akhir pekan, jadi saya berencana kembali Sabtu untuk membeli pakaian.\n\nPembahasan: 周末打折 merupakan alasan yang dinyatakan. 所以 menghubungkan diskon dengan rencana datang Sabtu."
    },
    {
      "id": "hsk3-l23",
      "sectionId": "hsk-listening",
      "prompt": "Apa masalah pembicara?",
      "options": [
        "Sudah lupa semua kosakata",
        "Mengulang bagian materi yang berbeda",
        "Tidak punya buku"
      ],
      "correctIndex": 1,
      "explanation": "Naskah audio: 老师说这次考试主要考前五课，我却一直在复习后面的内容。\nPinyin: Lǎoshī shuō zhè cì kǎoshì zhǔyào kǎo qián wǔ kè, wǒ què yìzhí zài fùxí hòumian de nèiróng.\nArti: Guru berkata ujian terutama mencakup lima pelajaran pertama, tetapi saya terus mengulang materi bagian belakang.\n\nPembahasan: 前五课 adalah lima pelajaran pertama; 后面的内容 adalah materi berikutnya. 却 menandai ketidaksesuaian keduanya."
    },
    {
      "id": "hsk3-l24",
      "sectionId": "hsk-listening",
      "prompt": "Pernyataan mana yang benar?",
      "options": [
        "Dia sering terlambat",
        "Dia tidak pernah terlambat",
        "Dia tinggal dekat"
      ],
      "correctIndex": 1,
      "explanation": "Naskah audio: 虽然他住得很远，但是他从来没有迟到过。\nPinyin: Suīrán tā zhù de hěn yuǎn, dànshì tā cónglái méiyǒu chídào guo.\nArti: Walaupun tinggal jauh, dia tidak pernah terlambat.\n\nPembahasan: 从来没有…过 menegaskan tidak pernah mengalami atau melakukan tindakan tersebut, yaitu terlambat."
    },
    {
      "id": "hsk3-l25",
      "sectionId": "hsk-listening",
      "prompt": "Mengapa rencana menonton batal?",
      "options": [
        "Harus lembur",
        "Tiket habis",
        "Teman sakit"
      ],
      "correctIndex": 0,
      "explanation": "Naskah audio: 我本来约了朋友看电影，可是临时要加班，只好取消了。\nPinyin: Wǒ běnlái yuē le péngyou kàn diànyǐng, kěshì línshí yào jiā bān, zhǐhǎo qǔxiāo le.\nArti: Saya semula berjanji menonton dengan teman, tetapi mendadak harus lembur sehingga terpaksa membatalkannya.\n\nPembahasan: 临时要加班 menyatakan harus lembur secara mendadak. 只好 berarti terpaksa melakukan pilihan yang tersisa."
    },
    {
      "id": "hsk3-l26",
      "sectionId": "hsk-listening",
      "prompt": "Bagaimana rasa sebenarnya?",
      "options": [
        "Sangat asam",
        "Agak manis",
        "Sangat asin"
      ],
      "correctIndex": 1,
      "explanation": "Naskah audio: 这道菜看起来很辣，吃起来却有点儿甜。\nPinyin: Zhè dào cài kàn qǐlai hěn là, chī qǐlai què yǒudiǎnr tián.\nArti: Masakan ini tampak sangat pedas, tetapi saat dimakan rasanya agak manis.\n\nPembahasan: 看起来 adalah kesan penampilan; 吃起来 adalah kesan setelah mencicipi. Rasa sebenarnya dijelaskan dengan 有点儿甜."
    },
    {
      "id": "hsk3-l27",
      "sectionId": "hsk-listening",
      "prompt": "Bagaimana jadwal latihannya?",
      "options": [
        "Hanya akhir pekan",
        "Setiap hari termasuk akhir pekan",
        "Hanya hari kerja"
      ],
      "correctIndex": 1,
      "explanation": "Naskah audio: 为了参加比赛，她每天练习一个小时，连周末也不休息。\nPinyin: Wèile cānjiā bǐsài, tā měitiān liànxí yí ge xiǎoshí, lián zhōumò yě bù xiūxi.\nArti: Untuk mengikuti lomba, dia berlatih satu jam setiap hari, bahkan akhir pekan pun tidak beristirahat.\n\nPembahasan: 每天 menunjukkan setiap hari dan 连周末也… mempertegas bahwa akhir pekan pun termasuk."
    },
    {
      "id": "hsk3-l28",
      "sectionId": "hsk-listening",
      "prompt": "Kemampuan tambahan apa yang disebut?",
      "options": [
        "Mengajar bahasa Jepang",
        "Menerjemahkan buku",
        "Menulis surel Mandarin"
      ],
      "correctIndex": 2,
      "explanation": "Naskah audio: 他不但会说汉语，而且能用汉语写邮件。\nPinyin: Tā búdàn huì shuō Hànyǔ, érqiě néng yòng Hànyǔ xiě yóujiàn.\nArti: Dia bukan hanya bisa berbicara Mandarin, tetapi juga menulis surel dalam Mandarin.\n\nPembahasan: 不但…而且… menambahkan kemampuan kedua, yaitu 用汉语写邮件."
    },
    {
      "id": "hsk3-l29",
      "sectionId": "hsk-listening",
      "prompt": "Mengapa pembicara membawa payung?",
      "options": [
        "Karena diperkirakan akan hujan",
        "Karena payung akan dijual",
        "Karena hujan sudah berhenti"
      ],
      "correctIndex": 0,
      "explanation": "Naskah audio: 天气预报说下午有雨，我出门前带了一把伞。\nPinyin: Tiānqì yùbào shuō xiàwǔ yǒu yǔ, wǒ chū mén qián dài le yì bǎ sǎn.\nArti: Prakiraan cuaca mengatakan sore akan hujan; sebelum keluar saya membawa payung.\n\nPembahasan: 天气预报 adalah prakiraan cuaca. Membawa payung merupakan persiapan menghadapi hujan yang diperkirakan turun."
    },
    {
      "id": "hsk3-l30",
      "sectionId": "hsk-listening",
      "prompt": "Apa perubahan pada dirinya?",
      "options": [
        "Lebih mandiri mengatur perjalanan",
        "Selalu membutuhkan bantuan",
        "Makin takut bepergian"
      ],
      "correctIndex": 0,
      "explanation": "Naskah audio: 他以前不敢一个人旅行，现在已经能自己安排所有事情了。\nPinyin: Tā yǐqián bù gǎn yí ge rén lǚxíng, xiànzài yǐjīng néng zìjǐ ānpái suǒyǒu shìqing le.\nArti: Dulu dia tidak berani bepergian sendiri; sekarang dia sudah bisa mengatur semuanya sendiri.\n\nPembahasan: 以前不敢 membahas ketakutan masa lalu; 现在能自己安排 menunjukkan kemampuan mandiri saat ini."
    },
    {
      "id": "hsk3-r1",
      "sectionId": "hsk-reading",
      "prompt": "虽然今天下雨，___ 我们还是按时到了学校。",
      "options": [
        "因为",
        "所以",
        "但是"
      ],
      "correctIndex": 2,
      "explanation": "虽然…但是… adalah pola pertentangan: walaupun hujan, kami tetap tiba tepat waktu. 所以 menyatakan akibat dan 因为 sebab."
    },
    {
      "id": "hsk3-r2",
      "sectionId": "hsk-reading",
      "prompt": "我找了半天，___ 找到了钥匙。",
      "options": [
        "正在",
        "已经",
        "终于"
      ],
      "correctIndex": 2,
      "explanation": "终于 berarti akhirnya setelah suatu proses atau usaha. 找了半天 menjelaskan usaha mencari yang cukup lama."
    },
    {
      "id": "hsk3-r3",
      "sectionId": "hsk-reading",
      "prompt": "这本书我还没看___，请再借我两天。",
      "options": [
        "见",
        "完",
        "到"
      ],
      "correctIndex": 1,
      "explanation": "看完 berarti selesai membaca. Permintaan meminjam dua hari lagi menunjukkan buku belum selesai dibaca."
    },
    {
      "id": "hsk3-r4",
      "sectionId": "hsk-reading",
      "prompt": "你把窗户___吧，外面太冷了。",
      "options": [
        "提高",
        "关上",
        "打开"
      ],
      "correctIndex": 1,
      "explanation": "关上 berarti menutup hingga tertutup. Karena di luar dingin, tindakan yang sesuai adalah menutup jendela."
    },
    {
      "id": "hsk3-r5",
      "sectionId": "hsk-reading",
      "prompt": "他一回家___开始做饭。",
      "options": [
        "才",
        "就",
        "还"
      ],
      "correctIndex": 1,
      "explanation": "一…就… berarti segera setelah suatu tindakan, tindakan berikutnya terjadi. Di sini langsung memasak begitu pulang."
    },
    {
      "id": "hsk3-r6",
      "sectionId": "hsk-reading",
      "prompt": "我不知道他___不来。你能帮我问一下吗？",
      "options": [
        "来",
        "还是",
        "或者"
      ],
      "correctIndex": 0,
      "explanation": "来不来 adalah pola tanya afirmatif-negatif, berarti apakah datang atau tidak. Klausa itu menjadi objek 不知道."
    },
    {
      "id": "hsk3-r7",
      "sectionId": "hsk-reading",
      "prompt": "这道题___难，我还需要想一想。",
      "options": [
        "一点儿",
        "有点儿",
        "一些"
      ],
      "correctIndex": 1,
      "explanation": "有点儿 + sifat menyatakan agak, sering untuk hal yang kurang diharapkan. 有点儿难 = agak sulit."
    },
    {
      "id": "hsk3-r8",
      "sectionId": "hsk-reading",
      "prompt": "这几年，这个城市变得___漂亮了。",
      "options": [
        "来来去去",
        "越来越",
        "越来"
      ],
      "correctIndex": 1,
      "explanation": "越来越 + sifat menyatakan perubahan makin lama makin: 越来越漂亮 = semakin indah."
    },
    {
      "id": "hsk3-r9",
      "sectionId": "hsk-reading",
      "prompt": "他今天没来上课，___身体不舒服。",
      "options": [
        "除了",
        "因为",
        "为了"
      ],
      "correctIndex": 1,
      "explanation": "因为 memperkenalkan alasan tidak hadir, yaitu kondisi tubuh kurang sehat. 为了 menyatakan tujuan."
    },
    {
      "id": "hsk3-r10",
      "sectionId": "hsk-reading",
      "prompt": "请把这些书放___桌子上。",
      "options": [
        "从",
        "向",
        "在"
      ],
      "correctIndex": 2,
      "explanation": "放在 + lokasi menyatakan meletakkan di suatu tempat. 从 menandai asal dan 向 arah."
    },
    {
      "id": "hsk3-r11",
      "sectionId": "hsk-reading",
      "prompt": "你为什么最近每天都这么早来？\nPilih jawaban yang paling sesuai.",
      "options": [
        "我的家很远。",
        "我想在上课前复习一下。",
        "今天是星期三。"
      ],
      "correctIndex": 1,
      "explanation": "Pertanyaan menanyakan alasan datang lebih awal. 想在上课前复习一下 berarti ingin mengulang pelajaran sebelum kelas, yang menjelaskan tujuan datang awal."
    },
    {
      "id": "hsk3-r12",
      "sectionId": "hsk-reading",
      "prompt": "这件工作你一个人做得完吗？\nPilih jawaban yang paling sesuai.",
      "options": [
        "可能做不完，需要你帮忙。",
        "我昨天坐车来的。",
        "这件衣服很漂亮。"
      ],
      "correctIndex": 0,
      "explanation": "做得完 menanyakan kemampuan menyelesaikan. 可能做不完，需要你帮忙 berarti mungkin tidak selesai dan memerlukan bantuan."
    },
    {
      "id": "hsk3-r13",
      "sectionId": "hsk-reading",
      "prompt": "你觉得坐火车好还是坐飞机好？\nPilih jawaban yang paling sesuai.",
      "options": [
        "我朋友会开车。",
        "火车便宜一些，我想坐火车。",
        "我已经吃饭了。"
      ],
      "correctIndex": 1,
      "explanation": "Pertanyaan meminta pilihan kereta atau pesawat. Jawaban membandingkan biaya kereta dan menyatakan pilihan, bukan membahas makanan atau kemampuan teman."
    },
    {
      "id": "hsk3-r14",
      "sectionId": "hsk-reading",
      "prompt": "请问，这附近有没有银行？\nPilih jawaban yang paling sesuai.",
      "options": [
        "有，过了前面的路口就能看到。",
        "我不喜欢存钱。",
        "我有两张银行卡。"
      ],
      "correctIndex": 0,
      "explanation": "Pertanyaan meminta keberadaan/lokasi bank dekat sini. Jawaban 有 lalu petunjuk melewati persimpangan langsung memenuhi pertanyaan."
    },
    {
      "id": "hsk3-r15",
      "sectionId": "hsk-reading",
      "prompt": "你是什么时候开始学汉语的？\nPilih jawaban yang paling sesuai.",
      "options": [
        "我觉得汉语很有意思。",
        "我的老师是中国人。",
        "我是去年九月开始学的。"
      ],
      "correctIndex": 2,
      "explanation": "是什么时候…的 menanyakan waktu kejadian yang sudah berlangsung. 去年九月 berarti September tahun lalu."
    },
    {
      "id": "hsk3-r16",
      "sectionId": "hsk-reading",
      "prompt": "我今天忘带钱包了，可以借我一点钱吗？\nPilih jawaban yang paling sesuai.",
      "options": [
        "今天比昨天热。",
        "我的书包是蓝色的。",
        "没问题，你需要多少？"
      ],
      "correctIndex": 2,
      "explanation": "Permintaan meminjam uang dijawab dengan persetujuan dan pertanyaan jumlah: tidak masalah, kamu butuh berapa?"
    },
    {
      "id": "hsk3-r17",
      "sectionId": "hsk-reading",
      "prompt": "你看起来很累，怎么了？\nPilih jawaban yang paling sesuai.",
      "options": [
        "昨天晚上睡得太晚了。",
        "我喜欢这个颜色。",
        "这张照片是昨天拍的。"
      ],
      "correctIndex": 0,
      "explanation": "看起来很累 berarti terlihat lelah. Tidur terlalu larut semalam memberi penjelasan yang relevan."
    },
    {
      "id": "hsk3-r18",
      "sectionId": "hsk-reading",
      "prompt": "这份表格应该怎么填？\nPilih jawaban yang paling sesuai.",
      "options": [
        "先写姓名，再写电话号码。",
        "明天是我的生日。",
        "我每天跑步。"
      ],
      "correctIndex": 0,
      "explanation": "怎么填 meminta langkah mengisi formulir. 先…再… memberi urutan: nama dahulu, lalu nomor telepon."
    },
    {
      "id": "hsk3-r19",
      "sectionId": "hsk-reading",
      "prompt": "如果明天下雨，我们还去公园吗？\nPilih jawaban yang paling sesuai.",
      "options": [
        "这把伞是红色的。",
        "下雨的话，就改去博物馆。",
        "我昨天去过公园。"
      ],
      "correctIndex": 1,
      "explanation": "Jawaban langsung menetapkan rencana jika syarat hujan terjadi: beralih ke museum. Informasi kemarin atau warna payung tidak menjawab rencana."
    },
    {
      "id": "hsk3-r20",
      "sectionId": "hsk-reading",
      "prompt": "你能把那张照片发给我吗？\nPilih jawaban yang paling sesuai.",
      "options": [
        "我正在学习做饭。",
        "那张照片很大。",
        "可以，我一会儿就发。"
      ],
      "correctIndex": 2,
      "explanation": "发给我 berarti mengirim kepada saya. 可以，我一会儿就发 menyetujui permintaan dan menyebut akan mengirim sebentar lagi."
    },
    {
      "id": "hsk3-r21",
      "sectionId": "hsk-reading",
      "prompt": "小林以前住在学校附近，走路五分钟就到。搬家以后，他每天要坐半个小时的公共汽车。\nApa perubahan perjalanan Xiaolin ke sekolah?",
      "options": [
        "Sekarang naik bus setengah jam",
        "Sekarang lebih dekat",
        "Sekarang tetap berjalan lima menit"
      ],
      "correctIndex": 0,
      "explanation": "搬家以后 berarti setelah pindah rumah. Klausa berikutnya secara langsung menyatakan 坐半个小时的公共汽车, naik bus setengah jam."
    },
    {
      "id": "hsk3-r22",
      "sectionId": "hsk-reading",
      "prompt": "这家面包店每天晚上八点以后卖半价面包。小王想省钱，决定吃完晚饭再去。\nMengapa Xiaowang memilih pergi setelah makan malam?",
      "options": [
        "Ingin mendapat harga lebih murah",
        "Toko hanya buka malam",
        "Tidak suka roti segar"
      ],
      "correctIndex": 0,
      "explanation": "八点以后卖半价 berarti setelah pukul delapan roti dijual setengah harga. 想省钱 menyatakan tujuan berhemat; bukan berarti toko hanya buka malam."
    },
    {
      "id": "hsk3-r23",
      "sectionId": "hsk-reading",
      "prompt": "李老师让学生周五交作业。小刘周四要去外地，所以周三就把作业交了。\nKapan Xiaoliu mengumpulkan tugas?",
      "options": [
        "Kamis",
        "Rabu",
        "Jumat"
      ],
      "correctIndex": 1,
      "explanation": "周三就把作业交了 menyatakan sudah mengumpulkan Rabu. Jumat adalah tenggat, Kamis hari keberangkatan."
    },
    {
      "id": "hsk3-r24",
      "sectionId": "hsk-reading",
      "prompt": "小陈觉得自己的汉语听力不太好。从这个月开始，他每天听十分钟新闻，还把不懂的词写下来。\nApa tujuan utama kebiasaan baru Xiaocheng?",
      "options": [
        "Mencari pekerjaan di televisi",
        "Mengurangi waktu belajar",
        "Meningkatkan kemampuan mendengar"
      ],
      "correctIndex": 2,
      "explanation": "Kalimat pertama menyatakan listening kurang baik. Mendengar berita dan mencatat kosakata adalah tindakan untuk memperbaiki kemampuan itu."
    },
    {
      "id": "hsk3-r25",
      "sectionId": "hsk-reading",
      "prompt": "我们原来准备星期天去爬山。天气预报说那天会下雨，于是大家决定提前一天去。\nHari apa mereka akhirnya akan mendaki?",
      "options": [
        "Sabtu",
        "Minggu",
        "Senin"
      ],
      "correctIndex": 0,
      "explanation": "Rencana awal Minggu, lalu 提前一天 berarti dimajukan satu hari, yaitu Sabtu. Bukan ditunda ke Senin."
    },
    {
      "id": "hsk3-r26",
      "sectionId": "hsk-reading",
      "prompt": "王先生开会时把手机关了。会议结束后，他才看到妻子发来的三条消息。\nMengapa Wang baru melihat pesan setelah rapat?",
      "options": [
        "Ia tidak memiliki ponsel",
        "Istrinya baru mengirim malam hari",
        "Ponselnya dimatikan saat rapat"
      ],
      "correctIndex": 2,
      "explanation": "开会时把手机关了 menjelaskan ponsel dimatikan selama rapat. 结束后…才… menegaskan baru melihat setelah selesai."
    },
    {
      "id": "hsk3-r27",
      "sectionId": "hsk-reading",
      "prompt": "这本小说我已经看了两遍。第一次看时只觉得故事有意思，第二次才发现里面还有很多值得思考的问题。\nApa yang disadari saat membaca kedua kali?",
      "options": [
        "Ada banyak hal yang patut dipikirkan",
        "Ceritanya tidak menarik",
        "Tokohnya berubah"
      ],
      "correctIndex": 0,
      "explanation": "第二次才发现 menunjukkan penemuan pada pembacaan kedua: banyak pertanyaan atau persoalan yang layak direnungkan."
    },
    {
      "id": "hsk3-r28",
      "sectionId": "hsk-reading",
      "prompt": "妈妈说，学游泳不能只看视频，还要到水里练习。小明听了以后，报名参加了游泳课。\nApa yang dilakukan Xiaoming setelah mendengar saran ibu?",
      "options": [
        "Berhenti belajar renang",
        "Hanya menonton lebih banyak video",
        "Mendaftar kelas renang"
      ],
      "correctIndex": 2,
      "explanation": "报名参加了游泳课 berarti mendaftar dan mengikuti kelas renang. Saran ibu menekankan praktik, bukan hanya menonton."
    },
    {
      "id": "hsk3-r29",
      "sectionId": "hsk-reading",
      "prompt": "这件外套原价三百元，现在打八折。小红买了一件，付了二百四十元。\nBerapa potongan harganya?",
      "options": [
        "Dua puluh yuan",
        "Enam puluh yuan",
        "Delapan puluh yuan"
      ],
      "correctIndex": 1,
      "explanation": "Harga awal 300, dibayar 240, sehingga diskon 60 yuan. 打八折 berarti membayar 80% harga awal, bukan mendapat potongan 80%."
    },
    {
      "id": "hsk3-r30",
      "sectionId": "hsk-reading",
      "prompt": "小赵不喜欢在很吵的地方学习。图书馆关门以后，他常常去一家安静的咖啡馆看书。\nMengapa Xiaozhao memilih kafe tersebut?",
      "options": [
        "Kafe itu paling dekat",
        "Suasananya tenang",
        "Kopinya selalu gratis"
      ],
      "correctIndex": 1,
      "explanation": "Tidak menyukai tempat bising dan memilih 安静的咖啡馆 menunjukkan alasan suasana tenang. Bacaan tidak menyebut harga atau jarak."
    },
    {
      "id": "hsk3-w1",
      "sectionId": "hsk-writing",
      "answerType": "text",
      "acceptedAnswers": [
        "我已经看完这本书了",
        "这本书我已经看完了"
      ],
      "prompt": "Susun semua kata agar berarti “Saya sudah selesai membaca buku ini”.\n已经 / 我 / 这本书 / 看完 / 了",
      "options": [],
      "correctIndex": -1,
      "explanation": "我已经看完这本书了。Wǒ yǐjīng kàn wán zhè běn shū le. 已经…了 menyatakan sudah; 看完 adalah membaca hingga selesai. Kalimat bertopik 这本书 di awal juga diterima."
    },
    {
      "id": "hsk3-w2",
      "sectionId": "hsk-writing",
      "answerType": "text",
      "acceptedAnswers": [
        "请把那扇窗户关上"
      ],
      "prompt": "Susun semua kata agar berarti “Tolong tutup jendela itu”.\n把 / 请 / 关上 / 那扇窗户",
      "options": [],
      "correctIndex": -1,
      "explanation": "请把那扇窗户关上。Qǐng bǎ nà shàn chuānghu guān shàng. Pola 把 + objek + tindakan/hasil; 关上 berarti menutup sampai tertutup."
    },
    {
      "id": "hsk3-w3",
      "sectionId": "hsk-writing",
      "answerType": "text",
      "acceptedAnswers": [
        "他一回家就睡觉"
      ],
      "prompt": "Susun semua kata agar berarti “Dia langsung tidur begitu pulang”.\n一 / 他 / 就 / 回家 / 睡觉",
      "options": [],
      "correctIndex": -1,
      "explanation": "他一回家就睡觉。Tā yì huí jiā jiù shuìjiào. 一…就… menghubungkan kejadian yang langsung berurutan."
    },
    {
      "id": "hsk3-w4",
      "sectionId": "hsk-writing",
      "answerType": "text",
      "acceptedAnswers": [
        "妹妹比我小两岁"
      ],
      "prompt": "Susun semua kata agar berarti “Adik perempuan lebih muda dua tahun daripada saya”.\n比 / 妹妹 / 我 / 小 / 两岁",
      "options": [],
      "correctIndex": -1,
      "explanation": "妹妹比我小两岁。Mèimei bǐ wǒ xiǎo liǎng suì. Selisih 两岁 ditempatkan setelah sifat 小; subjek 妹妹 adalah pihak yang lebih muda."
    },
    {
      "id": "hsk3-w5",
      "sectionId": "hsk-writing",
      "answerType": "text",
      "acceptedAnswers": [
        "虽然天气很冷但是他还是来了",
        "天气虽然很冷但是他还是来了"
      ],
      "prompt": "Susun semua kata agar berarti “Walaupun cuaca sangat dingin, dia tetap datang”.\n虽然 / 天气 / 很冷 / 但是 / 他 / 还是 / 来了",
      "options": [],
      "correctIndex": -1,
      "explanation": "虽然天气很冷，但是他还是来了。Suīrán tiānqì hěn lěng, dànshì tā háishi lái le. Pola 虽然…但是… menyatakan pertentangan antara keadaan dingin dan kedatangan. 还是 berarti tetap. Subjek 天气 juga boleh mendahului 虽然."
    },
    {
      "id": "hsk3-w6",
      "sectionId": "hsk-writing",
      "answerType": "text",
      "acceptedAnswers": [
        "准备"
      ],
      "prompt": "Isi bagian kosong dengan hanzi sesuai pinyin. Ketik hanya kata yang hilang.\n我们需要提前 ___ 明天的会议。\nPinyin: zhǔnbèi",
      "options": [],
      "correctIndex": -1,
      "explanation": "准备 (zhǔnbèi) berarti mempersiapkan. 提前准备 = mempersiapkan lebih awal."
    },
    {
      "id": "hsk3-w7",
      "sectionId": "hsk-writing",
      "answerType": "text",
      "acceptedAnswers": [
        "地址"
      ],
      "prompt": "Isi hanzi sesuai pinyin. Ketik hanya kata yang hilang.\n请告诉我你的 ___，我明天去找你。\nPinyin: dìzhǐ",
      "options": [],
      "correctIndex": -1,
      "explanation": "地址 (dìzhǐ) adalah alamat. Konteks akan mendatangi seseorang memerlukan alamat, bukan sekadar nama."
    },
    {
      "id": "hsk3-w8",
      "sectionId": "hsk-writing",
      "answerType": "text",
      "acceptedAnswers": [
        "机会"
      ],
      "prompt": "Isi hanzi sesuai pinyin. Ketik hanya kata yang hilang.\n谢谢你给我这个学习的 ___。\nPinyin: jīhuì",
      "options": [],
      "correctIndex": -1,
      "explanation": "机会 (jīhuì) berarti kesempatan. 学习的机会 = kesempatan untuk belajar."
    },
    {
      "id": "hsk3-w9",
      "sectionId": "hsk-writing",
      "answerType": "text",
      "acceptedAnswers": [
        "进步"
      ],
      "prompt": "Isi hanzi sesuai pinyin. Ketik hanya kata yang hilang.\n他每天练习，所以汉语有了很大的 ___。\nPinyin: jìnbù",
      "options": [],
      "correctIndex": -1,
      "explanation": "进步 (jìnbù) berarti kemajuan. 有了很大的进步 = telah mengalami kemajuan besar."
    },
    {
      "id": "hsk3-w10",
      "sectionId": "hsk-writing",
      "answerType": "text",
      "acceptedAnswers": [
        "重复"
      ],
      "prompt": "Isi hanzi sesuai pinyin. Ketik hanya kata yang hilang.\n我没听清楚，请你再 ___ 一遍。\nPinyin: chóngfù",
      "options": [],
      "correctIndex": -1,
      "explanation": "重复 (chóngfù) berarti mengulangi. 一遍 menghitung satu pengulangan lengkap; permintaan muncul karena belum mendengar jelas."
    }
  ]
};
