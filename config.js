/* =========================================================
   config.js — SEMUA ISI WEBSITE YANG BISA KAMU EDIT ADA DI SINI ♡
   ---------------------------------------------------------
   Tips:
   - Teks ditulis di antara tanda kutip "...".
   - Jangan lupa koma (,) di akhir setiap item dalam daftar.
   - Path foto selalu relatif, diawali "./" (aman untuk GitHub Pages).
   - Foto untuk website ada di assets/photos/ (salinan yang sudah
     dikompres dari folder "foto khansa" dan "fotobareng").
   ========================================================= */

const CONFIG = {
  name: "cacaa",

  /* ---------------------------------------------------------
     TANGGAL ULANG TAHUN
     Format: "TAHUN-BULAN-TANGGALTJAM:MENIT:DETIK" (waktu lokal)
     Contoh 1 November 2026 jam 00:00 -> "2026-11-01T00:00:00"
     --------------------------------------------------------- */
  birthday: "2026-11-30T00:00:00",

  /* ---------------------------------------------------------
     MUSIK LATAR
     1. Taruh file lagu di folder assets/music/ (mp3 paling aman).
     2. Isi src, contoh: "./assets/music/our-song.mp3"
     Kalau src dikosongkan (""), tombol musik otomatis disembunyikan.
     --------------------------------------------------------- */
  music: {
    src: "./assets/music/dropdeadv3.MP3",
    title: "our song",
    volume: 0.25 // 0 = hening, 1 = paling kencang
  },

  /* ---------------------------------------------------------
     GALERI — "A collection of you" (foto caca)
     caption boleh dikosongkan: caption: ""
     --------------------------------------------------------- */
  gallery: [
    // Urutan di sini = urutan tampil di website (kiri ke kanan, baris per baris)
    { src: "./assets/photos/caca/caca1.jpeg", caption: "my kesayangan akuu" },
    { src: "./assets/photos/caca/caca2.jpeg", caption: "kucingpun kalah lucuu sama kamuu" },
    { src: "./assets/photos/caca/caca3.jpeg", caption: "orang cantik yang bikin akuu kekangenan" },
    { src: "./assets/photos/caca/caca4.jpeg", caption: "top 1 orang paling bikin kangenn :(((" },
    { src: "./assets/photos/caca/caca5.jpeg", caption: "orang imoett" },
    { src: "./assets/photos/caca/caca6.jpeg", caption: "kesayangan akuu yg paling cantikkkk" },
    { src: "./assets/photos/caca/caca8.jpeg", caption: "ada orang cantikk" },
    { src: "./assets/photos/caca/caca9.jpeg", caption: "sedang melihat my istri" },
    { src: "./assets/photos/caca/caca10.jpeg", caption: "naksirr bangett sama my lop" }
  ],

  /* ---------------------------------------------------------
     FOTO BERSAMA — "My favorite place is next to you"
     date = stempel kecil di pojok polaroid (boleh dikosongkan)
     --------------------------------------------------------- */
  memories: [
    { src: "./assets/photos/together/monumen-pers.jpg",  date: "oktober 2025", caption: "first time kitaa satu frame taukkk, lucuukk bngttt" },
    { src: "./assets/photos/together/ruang-dosen.jpg", date: "oktober 2025", caption: "ingett ngga, ini adegan sebelum ke S2 taukk ehehehe" },
    { src: "./assets/photos/together/perpus-uns.jpg",  date: "april 2026", caption: "pertama kali kita nugas barengg, sweruu bangettt" },
    { src: "./assets/photos/together/kampung-batik.jpg", date: "mei 2026", caption: "inii nihh, pertama kali kita keluar dan di post dii sg, jyaakhh monumentall!!" },
    { src: "./assets/photos/together/colnat.jpg", date: "mei 2026", caption: "ini sudah kali keberapa kita diajak pak relly keluar, makasii pak relly hehe" },
    { src: "./assets/photos/together/samwis-satu.jpg", date: "juni 2026", caption: "tau ngga, ni kita ngisi waktu bareng dan akhire ikut samwis pertamaa!" },
    { src: "./assets/photos/together/danau-uns.jpg", date: "agustus 2026", caption: "sempetin mampir ke danau but bikin trend sebelum ke student centerr" },
    { src: "./assets/photos/together/warmin-riverside.jpg", date: "jul 2026", caption: "inii adegan sebelum kitaa bisa keluar malem for the first timee!" },
    { src: "./assets/photos/together/satu-oktober.jpg", date: "oktober 2026", caption: "OMAGAAA!! coba kamuu yang bikin caption nyaa :)" },
    { src: "./assets/photos/together/prokeran-bareng.jpg", date: "oktober 2026", caption: "wahahaa ini kitaa prokeran barengg taaukk, seruu + lucuu kalo diinget lagiii" },
    { src: "./assets/photos/together/sportteep.jpg", date: "oktober 2026", caption: "inii kita juga prokeran barengg ahahahaaa" },
    { src: "./assets/photos/together/embung-giriroto.jpg", date: "november 2026", caption: "inii pertama kalii kamu main kerumahh, girirotoo" }
  ],

  /* ---------------------------------------------------------
     VIDEO — "Little moments, big feelings"
     Saat ini belum ada video, jadi section video disembunyikan.
     Cara menambah:
       1. Taruh video di assets/videos/ (mp4 H.264, usahakan < 20 MB)
       2. (opsional) taruh gambar thumbnail di assets/videos/
       3. Tambahkan item seperti contoh di bawah (hapus tanda //)
     --------------------------------------------------------- */
  videos: [
    { src: "./assets/videos/Video2.mp4", poster: "./assets/photos/together/poster-recap.jpg", title: "video pertama kita yang akuu edit" },
    { src: "./assets/videos/Video3.mp4", poster: "./assets/photos/together/poster-makan.jpg", title: "uss join trend bahahaa" },
    { src: "./assets/videos/video4.mp4", poster: "./assets/photos/together/poster-trend1.jpg", title: "cielaahhh inii kitaa bikin dii danauu" },
  ],

  /* ---------------------------------------------------------
     SURAT CINTA
     Setiap item di "paragraphs" = satu paragraf.
     --------------------------------------------------------- */
  letter: {
    greeting: "happy birthday sayanggtuu cantiikuu maniss manjakuu ilopyuuuu!!,",
    paragraphs: [
      "selamatt berkepala duaa yaak ehehehe, dengan aku tuangkan semua ucapanku disini, semoga ini menjadi hadiah yang bisa kamu terima dari akuu yang aku buat dengan kasih sayang hehehe",
      "selamat 20 tahun ya sayangg, semoga semua hal baik menghampiri kamu ya sayangg, kamu biar makin dewasaa, makin pinterr, makin cantikk jugaa suapaya akuu tambah kecintaannn hihihi, dan semogaa kedepannya kamu bisa menjadi versi yang lebih baik dari kamu sekarang, biar tambah suksess kedepannyaa, dan ku doakan juga kamu bisa meraih semua mimpii dan harapan yang kamuu harapkann selama inii",
      "mungkin selama kita menjalin hubungan darii hts ann (kata orang) sampai sedekat inii aku banyak buat salah ya sama kamu sampe sering bikin kamu ngerasaa lelaahh, ngerasa kesepian banget, dan masih banyak lagi yangg bikin kitaa ngerasa kita jadi jauhh, maafkan yaak sayangg",
      "aku ngerasa kamu udah jadi yang terbaik buat akuu selama ini, kamu udah banyak ngajarin aku cara jadi cowo yang baik buat kamu, karena aku masih banyak kurangnyaa, aku mintaa maaf kalau selama ini aku masih belum bisa jadi yang terbaik buat kamu, dan kedepannya aku janji buat selalu berusaha menjadi yang terbaik menurut versi kamu, sebagaimana kamu yang udah jadi versi terbaik di mata aku..",
      "untuk ulang tahun kamu yangg ke 20 ini harapan akuu buat kitaa, semoga kita bisa terus langgeng teruss, dan aku bisa nemenin kamu teruss sampe seterusnyaa, sampee mengaaminkan doa pak rellyy, semogaa kita bisa saling cinta, saling sayanggg, dan saling mengerti satu sama lainnn, dan semoga juga kita bisaa bareng teruss sampai tumbuh uban di kepala kitaa"
    ],
    closing: "Selamat ulang tahun, cantikk akuu. i love you, more than this website can handle.",
    signoff: "peluk paling erat,",
    signature: "your favorite person ♡"
  },

  /* ---------------------------------------------------------
     GAME 1 — OUR LITTLE LOVE QUIZ
     answer = nomor pilihan yang benar, MULAI DARI 0
       (pilihan pertama = 0, kedua = 1, ketiga = 2, keempat = 3)
     Kalau jawabannya benar semua, tulis: answer: "all"
     Kalau benarnya lebih dari satu, tulis: answer: [0, 2]
     yay  = pesan kalau benar, oops = pesan kalau salah
     --------------------------------------------------------- */
  loveQuiz: {
    title: "Our Little Love Quiz",
    intro: "5 pertanyaan tentang kita. Ga ada hadiahnya, tapi ada harga diri yang dipertaruhkan.",
    questions: [
      {
        q: "kapan aniv kita?",
        options: ["0011", "0110", "1001", "1100"],
        answer: 1,
        yay: "Pinterr, 0110! Ga lupa ternyata hihi.",
        oops: "Ihh kok lupa :( jawabannya 0110 sayangg."
      },
      {
        q: "siapa orang yang paling aku sayanggg?",
        options: ["kamu", "kamu", "kamu", "kamu doangan"],
        answer: "all",
        yay: "Ya iyalah, kamu semua jawabannya. Mau pilih yang mana juga tetap kamu.",
        oops: ""
      },
      {
        q: "siapa orang paling cantikkk?",
        options: ["nurizsa", "caca", "aulya syifa", "nurizsa aulya syifa"],
        answer: "all",
        yay: "Benar semua! Soalnya semuanya kamu, cuma dipisah-pisah aja namanya.",
        oops: ""
      },
      {
        q: "selain cacaa, siapa yang paling cantik?",
        options: ["ga ada udah"],
        answer: 0,
        yay: "Betul. Ga ada lagi, udah habis stoknya di kamu.",
        oops: ""
      },
      {
        q: "couple goals favorit kamu?",
        options: ["couple gilaa", "farizz rizzsa", "queenzaa", "fazaa"],
        answer: "all",
        yay: "Semuanya benar, soalnya semuanya kita berdua ♡",
        oops: ""
      }
    ],
    // Pesan hasil akhir. "min" = skor minimal untuk dapat pesan ini.
    results: [
      { min: 5, title: "perfect score! 💯", text: "kamu kenal kita luar dalam. pantes aku sayang bangett." },
      { min: 4, title: "hampir sempurna ♡", text: "cuma salah satu... dan itu tanggal aniv kita 😤 gapapa, aku tetap sayangg." },
      { min: 0, title: "waduh 😳", text: "skornya kecil, tapi sayangku ke kamu tetap full. coba lagi yaa?" }
    ]
  },

  /* ---------------------------------------------------------
     GAME 2 — CATCH THE HEARTS
     --------------------------------------------------------- */
  catchGame: {
    duration: 25, // detik
    results: [
      { min: 45, title: "heart collector pro!", text: "kamu nangkep semuanya. termasuk hati aku, dari dulu sihh mwehehe." },
      { min: 30, title: "geelooo!", text: "refleksmuu cakepp kek kamuu. pantes hatiku ga bisa kaburr." },
      { min: 15, title: "not bad, canntiik", text: "beberapa jatuh, tapi tenang, yang punya aku udah aman di kamu." },
      { min: 0,  title: "horokk", text: "gapapaa. hati yang paling penting udah kamu pegang kok." }
    ]
  },

  /* ---------------------------------------------------------
     GAME 3 — ROAD TO LOVE (mobil Khansa & Rifki)
     heads = potongan wajah dari foto (dalam piksel foto tersebut):
       x, y = pojok kiri atas kotak wajah, size = lebar kotak
     length = panjang jalan (makin besar makin lama)
     --------------------------------------------------------- */
  loveRide: {
    title: "Road to Love",
    intro: "ayookk bawa fariz & rizsa naik turun bukit sampai ke love di ujung jalan. kumpulin hati di jalan biar bensin cintanya ga habis eheekk!",
    length: 7500,
    heads: {
      caca: { src: "./assets/photos/together/kepala-caca.jpg", x: 175, y: 320, size: 800, name: "caca" },
      fariz:  { src: "./assets/photos/together/kepala-faris.jpg", x: 490, y: 360,  size: 1000, name: "fariz" }
    },
    // Pesan kalau sampai di love. "min" = jumlah hati minimal.
    results: [
      { min: 40, title: "perfect road trip! 💞", text: "sampai di love bawa hati sebanyak ini. kayakk kita gasii? penuh cinta sepanjang jalan cielahh" },
      { min: 20, title: "sampai dengan selamat ♡", text: "naik turun dikit gapapa, yang penting sampainya barengg cantiikk akuu" },
      { min: 0,  title: "yyeay, sampaii!", text: "hatinya cuma sedikit yang kebawa, tapi yang penting kita sampai bareng yaa cantiikk" }
    ],
    // Pesan kalau bensin cinta habis sebelum sampai
    lose: { title: "yyaah, bensin cintanya abiss", text: "gapapa sayangg, isi ulang dulu terus kita jalan lagi. Coba lagi yaa cantiikk?" }
  },

  /* ---------------------------------------------------------
     SECRET SURPRISE — "One last thing..."
     --------------------------------------------------------- */
  surprise: {
    // Pesan yang muncul tiap kali kado diketuk (kado terbuka di ketukan terakhir)
    hints: [
      "there's one more thing...",
      "hmm, a little harder?",
      "almost there... ♡"
    ],
    photo: "./assets/photos/together/photo-giftbox.jpg",
    photoCaption: "you & me ♡",
    title: "You are so loved.",
    paragraphs: [
      "If you made it all the way here, thank you for staying until the very end. This little world was made for you, one small detail at a time.",
      "I hope you know how much you mean to me. Not only today, but on the quiet days, the tired days, and every day in between. You make my life softer, warmer, and so much brighter.",
      "Happy 20th birthday, my love. I can't wait to see everything this new year brings you, and I hope I get to be right beside you for all of it."
    ],
    finalLine: "I love you, today and every ordinary day after."
  }
};
