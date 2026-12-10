const name = "Fathia";
const fullName = "Ayudya Fathia Zahra";
const age = 20;

function photo(url, alt, width = 1200, height = 1600) {
  return { url, alt, width, height };
}

export const journey = {
  title: "The Journey",
  description: `Sebuah perjalanan ${fullName}.`,
  recipient: { name, fullName },
  birthday: {
    date: "2026-12-12T00:00:00+07:00",
    timeZone: "Asia/Jakarta",
    birthYear: 2006,
    age,
  },
  navigation: {
    label: "Navigasi utama",
    skip: "Langsung ke ucapan",
    back: "Kembali ke atas",
    links: [
      { href: "#perjalanan", text: "Journey" },
      { href: "#galeri", text: "Galeri" },
      { href: "#surat", text: "Letter" },
    ],
  },
  curtain: {
    dedication: "For You",
    action: "Buka tirai",
    hints: ["Ketuk tombol untuk memulai", "Ayo, jangan malu-malu", "Tirainya tidak menggigit"],
  },
  hero: {
    greeting: "Happy birthday",
    introduction: "Dua puluh tahun, dua belas bab, dan masih banyak tempat baik untuk dituju.",
    wish: {
      text: "Here’s to your next chapter.",
      accent: "next chapter.",
    },
    cta: "Mulai perjalanan",
    photo: photo("/hero.jpeg", "heroo capture"),
  },
  ticket: {
    title: "Tiket Perjalanan",
    passenger: { label: "Penumpang", value: fullName },
    destination: { label: "Tujuan", value: `Usia ${age}` },
    travelClass: { label: "Kelas", value: "Spesial" },
    note: { label: "Catatan", value: "Dilarang turun sebelum selesai" },
  },
  route: {
    title: "Jejak perjalanan",
    accent: "perjalanan",
    edition: "Month by Month",
    chapterLabel: "Bab",
    pinnedHint: "Gulir ke bawah atau geser ke samping.",
    swipeHint: "Geser ke samping atau pilih bulan.",
    navigationLabel: "Pilih bulan dalam perjalanan",
  },
  months: [
    {
      number: "01",
      month: "Januari",
      shortMonth: "Jan",
      title: "Fresh Start",
      story:
        "Januari membuka satu halaman kosong. Semoga kamu punya ruang untuk memulai hal yang diinginkan, satu langkah kecil dulu kalau perlu.",
      note: "Resolusi pertama cukup sederhana: jangan lupa menikmati sarapan.",
      photo: photo("/january.jpeg", "Bulan pertama yang penuh riuh"),
    },
    {
      number: "02",
      month: "Februari",
      shortMonth: "Feb",
      title: "Hal-Hal Kecil",
      story:
        "Setiap perjalanan besar dimulai dari keberanian untuk mengambil langkah pertama, meskipun kita belum sepenuhnya tahu ke mana akan pergi.",
      note: "Tidak harus tahu semuanya untuk memulai. GPS saja kadang menghitung ulang rute.",
      photo: photo("/february.jpeg", "Seseorang berdiri tanpa alas kaki di rumput dengan gaun terang"),
    },
    {
      number: "03",
      month: "Maret",
      shortMonth: "Mar",
      title: "Pelan-Pelan Tumbuh",
      story:
        "Maret mengingatkan bahwa kemajuan kadang baru terasa saat menoleh. Kebiasaan kecil yang hari ini terasa biasa bisa jadi hal yang dulu susah sekali dilakukan.",
      note: "Berjalan pelan masih dihitung jalan. Bahkan kalau sempat mampir jajan.",
      photo: photo("maret.jpeg", "Jalan lurus dengan garis putus-putus menuju pegunungan"),
    },
    {
      number: "04",
      month: "April",
      shortMonth: "Apr",
      title: "Room to Breathe",
      story:
        "Semoga ada satu sore di April yang bisa kamu pakai untuk menarik napas panjang, mematikan notifikasi, dan menikmati waktu tanpa buru-buru.",
      note: "Jeda sebentar boleh. Bahkan playlist punya spasi di antara lagu.",
      photo: photo("/april.jpeg", "Langit-langit melengkung tinggi dengan deretan lengkung yang simetris"),
    },
    {
      number: "05",
      month: "Mei",
      shortMonth: "Mei",
      title: "Ritme Sendiri",
      story:
        "Mei cocok untuk menemukan ritme yang nyaman. Ada hari yang penuh rencana dan ada hari yang cukup dilewati sambil melakukan satu hal baik untuk diri sendiri.",
      note: "Kalau rencana hari ini cuma tidur lebih awal, itu tetap rencana yang bagus.",
      photo: photo("mei.jpeg", "Riak gelombang dengan garis busa tipis"),
    },
    {
      number: "06",
      month: "Juni",
      shortMonth: "Jun",
      title: "Sampai di Tengah",
      story:
        "Setengah tahun sudah lewat. Anggap Juni sebagai bangku dekat jendela, tempatmu bisa melihat sejauh mana sudah berjalan sambil memilih arah berikutnya.",
      note: "Belum semua rencana tercapai. Tidak semua hal harus tercapai dengan cepat.",
      photo: photo("/juni.jpeg", "Sungai berbatu di antara hutan dan pegunungan"),
    },
    {
      number: "07",
      month: "Juli",
      shortMonth: "Jul",
      title: "Berani Mencoba",
      story:
        "Juli membawa kesempatan untuk mencoba sesuatu yang sempat ditunda. Mungkin langkah pertamanya kecil, dan mungkin justru di situlah serunya.",
      note: "Percobaan pertama boleh berantakan. Yang penting ceritanya bisa ditertawakan nanti.",
      photo: photo("/julay.jpeg", "Perenang mengangkat lengan di permukaan danau"),
    },
    {
      number: "08",
      month: "Agustus",
      shortMonth: "Agu",
      title: "Ruang untuk Bahagia",
      story:
        "Bahagia di Agustus boleh sesederhana duduk bersama orang yang bikin nyaman dan tertawa sampai lupa mau membicarakan apa tadi.",
      note: "Topik pembicaraan boleh hilang. Senyumnya jangan.",
      photo: photo("/agust.jpeg", "Jalan kota di antara bangunan bertingkat dilihat dari atas"),
    },
    {
      number: "09",
      month: "September",
      shortMonth: "Sep",
      title: "Little Wins",
      story:
        "September adalah pengingat untuk merayakan kemenangan kecil. Hari yang berhasil dijalani, batas yang berani dijaga, dan bantuan yang akhirnya berani diminta.",
      note: "Satu tugas selesai tetap layak dirayakan, walau daftar tugasnya masih panjang.",
      photo: photo("/sept.jpeg", "Jembatan gantung merah di bawah cahaya senja"),
    },
    {
      number: "10",
      month: "Oktober",
      shortMonth: "Okt",
      title: "Jeda yang Baik",
      story:
        "Ada saatnya mengurangi rencana terasa melegakan. Semoga Oktober memberimu waktu untuk menyimpan yang berharga dan memberi ruang untuk hal baru.",
      note: "Folder foto mungkin sulit dirapikan. Mulai dari pikiran dulu.",
      photo: photo("/october.jpeg"),
    },
    {
      number: "11",
      month: "November",
      shortMonth: "Nov",
      title: "Menjelang Dua Puluh",
      story:
        "November membawa kabar bahwa stasiun dua puluh sudah dekat. Waktu yang pas untuk mengingat versi kecil yang penasaran dan memberinya alasan untuk bangga.",
      note: "Seragam mungkin sudah ganti. Semangat menunggu jam istirahat masih sama.",
      photo: photo("/november.jpeg"),
    },
    {
      number: "12",
      month: "Desember",
      shortMonth: "Des",
      title: "Dua Puluh",
      story:
        "Pada 12 Desember, Usiamu sampai di 20. Pemandangan dari jendela makin luas, dan kereta ini masih punya banyak kursi kosong untuk hal-hal baik.",
      note: "Resmi tidak bisa lagi bilang 'masih remaja', tapi tetap boleh bilang 'masih capek'.",
      photo: photo("/december.jpeg", "Atap-atap kota disinari matahari senja"),
    },
  ],
  facts: {
    title: "Fun Facts",
    accent: "Facts",
    items: [
      "Usiamu di Merkurius sudah sekitar 83 tahun. Kamu juga harus meniup 83 lilin dalam satu tarikan napas.",
      "Dari lahir sampai ulang tahun ini, Kamu sudah melewati 7.305 hari atau 175.320 jam.",
      "Kalau tidur delapan jam setiap hari, sekitar 6,7 tahun dari perjalanan ini dihabiskan di alam mimpi.",
      "Tanggal 12/12 adalah tanggal kembar terakhir dalam setahun. Dan itu adlalah angka yang indah",
    ],
  },
  marquee: `Happy Birthday ${name}`,
  gallery: {
    label: "Galeri",
    title: "Pieces of Memories",
    accent: "Memories",
    description: "Kumpulan gambar yang menemani perjalanan ini. Pilih foto untuk melihatnya lebih dekat.",
    open: "Perbesar foto",
    close: "Tutup galeri",
    previous: "Foto sebelumnya",
    next: "Foto berikutnya",
    photos: [
      photo("/agust.jpeg", "Rumput keemasan dengan pepohonan gelap di belakangnya", 1600, 1200),
      photo("juni.jpeg", ""),
      photo("julay.jpeg", ""),
      photo("december.jpeg", "Hamparan rumput dengan pepohonan yang terselubung kabut", 1600, 1200),
      photo("january.jpeg", "Garis-garis ladang terbuka yang bertemu di cakrawala", 1600, 1200),
      photo("2024.webp", ""),
      photo("october.jpeg", ""),
      photo("04.jpeg", "Danau yang membentang di kaki pegunungan", 1600, 1200),
    ],
  },
  letter: {
    label: "Surat kecil",
    paragraphs: [
      "Dari penumpang kecil yang datang dengan suara paling lantang, kamu pelan-pelan tumbuh jadi seseorang yang berani melangkah, belajar, dan mencoba lagi. Sekarang, akhirnya sampai juga di stasiun dua puluh.",
      "Di usia baru ini, semoga ada lebih banyak hari yang terasa ringan, orang-orang yang membuatmu nyaman jadi diri sendiri, dan keberanian untuk memilih jalan yang kamu mau. Semoga juga ada waktu tidur yang cukup. Mungkin doa yang satu itu kadang paling susah.",
      "Kalau suatu hari rutenya terasa berputar-putar, semoga kamu ingat bahwa kamu boleh berhenti sebentar. Pemandangan bagus pun kadang baru terlihat saat kereta melambat. Selamat ulang tahun.",
    ],
    postscript: "Have a blast on your special day!",
  },
  finale: {
    title: `Twenty looks good on you.`,
    accent: `${name}.`,
    wish: "Semoga selalu ada hal baik di setiap stasiun berikutnya.",
    button: "Tiup Lilin",
    success: 'Permintaan dikabulkan. "Syarat dan ketentuan berlaku".',
  },
  music: {
    enabled: true,
    defaultVolume: 0.5,
    fadeDurationMs: 1500,
    loop: true,
    // Cari lagu berbahasa Inggris di Pixabay Music, Free Music Archive, atau YouTube Audio Library.
    // Pilih lisensi yang mengizinkan pemakaian di situs pribadi dan ikuti ketentuan atribusi.
    tracks: [
      {
        id: "about-you",
        title: "About You",
        artist: "The 1975",
        src: "/audio/aboutyouthe1975.mp3",
        startAtSeconds: 5,
      },
      {
        id: "kita-lewati-berdua",
        title: "Kita Lewati Berdua",
        artist: "Overnight",
        src: "/audio/overnightkitalewatiberdua.m4a",
      },
      {
        id: "33x",
        title: "33x",
        artist: "Perunggu",
        src: "/audio/perunggu33x.mp3",
      },
    ],
  },
  musicUi: {
    label: "Musik",
    open: "Buka kontrol musik",
    close: "Tutup kontrol musik",
    play: "Putar musik",
    pause: "Jeda musik",
    previous: "Lagu sebelumnya",
    next: "Lagu berikutnya",
    mute: "Bisukan",
    unmute: "Aktifkan suara",
    volume: "Volume musik",
    seek: "Posisi lagu",
    playing: "Musik diputar",
    paused: "Musik dijeda",
    unavailable: "Lagu belum tersedia",
  },
};
