const name = "Fathia";
const fullName = "Ayudya Fathia Zahra";
const age = 20;

function photo(url, alt, width = 1200, height = 1600) {
  return { url, alt, width, height };
}

export const journey = {
  title: "The Journey",
  description: `Sebuah perjalanan ulang tahun untuk ${fullName}, dari 2006 hingga usia ${age}.`,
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
    greeting: "Selamat Ulang Tahun",
    introduction: "Dua puluh tahun, dua belas bab, dan masih banyak tempat baik untuk dituju.",
    cta: "Mulai perjalanan",
    photo: photo(
      "https://picsum.photos/seed/journey-hero/1200/1600?grayscale",
      "Siluet rambut seseorang dengan cahaya kabur di latar belakang",
    ),
  },
  ticket: {
    title: "Tiket Perjalanan",
    passenger: { label: "Penumpang", value: fullName },
    destination: { label: "Tujuan", value: `Usia ${age}` },
    travelClass: { label: "Kelas", value: "Spesial" },
    note: { label: "Catatan", value: "Dilarang turun sebelum selesai" },
  },
  countdown: {
    heading: "Menuju hari ulang tahun",
    units: ["Hari", "Jam", "Menit", "Detik"],
    arrived: "Hari ini adalah harinya",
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
      photo: photo("https://picsum.photos/seed/journey-01/1200/1600", "Gumpalan awan di atas cakrawala"),
    },
    {
      number: "02",
      month: "Februari",
      shortMonth: "Feb",
      title: "Hal-Hal Kecil",
      story:
        "Kadang yang paling lama diingat justru hal sederhana. Obrolan yang membuat lupa waktu, makanan yang dibagi, atau kabar kecil yang datang di hari yang tepat.",
      note: "Hal kecil juga termasuk kentang terakhir yang rela dibagi.",
      photo: photo(
        "https://picsum.photos/seed/journey-02/1200/1600",
        "Seseorang berdiri tanpa alas kaki di rumput dengan gaun terang",
      ),
    },
    {
      number: "03",
      month: "Maret",
      shortMonth: "Mar",
      title: "Pelan-Pelan Tumbuh",
      story:
        "Maret mengingatkan bahwa kemajuan kadang baru terasa saat menoleh. Kebiasaan kecil yang hari ini terasa biasa bisa jadi hal yang dulu susah sekali dilakukan.",
      note: "Berjalan pelan masih dihitung jalan. Bahkan kalau sempat mampir jajan.",
      photo: photo("https://picsum.photos/seed/journey-03/1200/1600", "Jalan lurus dengan garis putus-putus menuju pegunungan"),
    },
    {
      number: "04",
      month: "April",
      shortMonth: "Apr",
      title: "Room to Breathe",
      story:
        "Semoga ada satu sore di April yang bisa kamu pakai untuk menarik napas panjang, mematikan notifikasi, dan menikmati waktu tanpa buru-buru.",
      note: "Jeda sebentar boleh. Bahkan playlist punya spasi di antara lagu.",
      photo: photo(
        "https://picsum.photos/seed/journey-04/1200/1600",
        "Langit-langit melengkung tinggi dengan deretan lengkung yang simetris",
      ),
    },
    {
      number: "05",
      month: "Mei",
      shortMonth: "Mei",
      title: "Ritme Sendiri",
      story:
        "Mei cocok untuk menemukan ritme yang nyaman. Ada hari yang penuh rencana dan ada hari yang cukup dilewati sambil melakukan satu hal baik untuk diri sendiri.",
      note: "Kalau rencana hari ini cuma tidur lebih awal, itu tetap rencana yang bagus.",
      photo: photo("https://picsum.photos/seed/journey-05/1200/1600", "Riak gelombang dengan garis busa tipis"),
    },
    {
      number: "06",
      month: "Juni",
      shortMonth: "Jun",
      title: "Sampai di Tengah",
      story:
        "Setengah tahun sudah lewat. Anggap Juni sebagai bangku dekat jendela, tempatmu bisa melihat sejauh mana sudah berjalan sambil memilih arah berikutnya.",
      note: "Belum semua rencana tercapai. Tidak semua hal harus tercapai dengan cepat.",
      photo: photo("https://picsum.photos/seed/journey-06/1200/1600", "Sungai berbatu di antara hutan dan pegunungan"),
    },
    {
      number: "07",
      month: "Juli",
      shortMonth: "Jul",
      title: "Berani Mencoba",
      story:
        "Juli membawa kesempatan untuk mencoba sesuatu yang sempat ditunda. Mungkin langkah pertamanya kecil, dan mungkin justru di situlah serunya.",
      note: "Percobaan pertama boleh berantakan. Yang penting ceritanya bisa ditertawakan nanti.",
      photo: photo("https://picsum.photos/seed/journey-07/1200/1600", "Perenang mengangkat lengan di permukaan danau"),
    },
    {
      number: "08",
      month: "Agustus",
      shortMonth: "Agu",
      title: "Ruang untuk Bahagia",
      story:
        "Bahagia di Agustus boleh sesederhana duduk bersama orang yang bikin nyaman dan tertawa sampai lupa mau membicarakan apa tadi.",
      note: "Topik pembicaraan boleh hilang. Camilannya jangan.",
      photo: photo(
        "https://picsum.photos/seed/journey-08/1200/1600",
        "Jalan kota di antara bangunan bertingkat dilihat dari atas",
      ),
    },
    {
      number: "09",
      month: "September",
      shortMonth: "Sep",
      title: "Little Wins",
      story:
        "September adalah pengingat untuk merayakan kemenangan kecil. Hari yang berhasil dijalani, batas yang berani dijaga, dan bantuan yang akhirnya berani diminta.",
      note: "Satu tugas selesai tetap layak dirayakan, walau daftar tugasnya masih panjang.",
      photo: photo("https://picsum.photos/seed/journey-09/1200/1600", "Jembatan gantung merah di bawah cahaya senja"),
    },
    {
      number: "10",
      month: "Oktober",
      shortMonth: "Okt",
      title: "Jeda yang Baik",
      story:
        "Ada saatnya mengurangi rencana terasa melegakan. Semoga Oktober memberimu waktu untuk menyimpan yang berharga dan memberi ruang untuk hal baru.",
      note: "Folder foto mungkin sulit dirapikan. Mulai dari pikiran dulu.",
      photo: photo("https://picsum.photos/seed/journey-10/1200/1600", "Seseorang menghadap laut di bawah langit berawan"),
    },
    {
      number: "11",
      month: "November",
      shortMonth: "Nov",
      title: "Menjelang Dua Puluh",
      story:
        "November membawa kabar bahwa stasiun dua puluh sudah dekat. Waktu yang pas untuk mengingat versi kecil yang penasaran dan memberinya alasan untuk bangga.",
      note: "Seragam mungkin sudah ganti. Semangat menunggu jam istirahat masih sama.",
      photo: photo("https://picsum.photos/seed/journey-11/1200/1600", "Hutan pinus yang diselimuti kabut"),
    },
    {
      number: "12",
      month: "Desember",
      shortMonth: "Des",
      title: "Dua Puluh",
      story:
        "Pada 12 Desember, Usiamu sampai di 20. Pemandangan dari jendela makin luas, dan kereta ini masih punya banyak kursi kosong untuk hal-hal baik.",
      note: "Resmi tidak bisa lagi bilang 'masih remaja', tapi tetap boleh bilang 'masih capek'.",
      photo: photo("https://picsum.photos/seed/journey-13/1200/1600", "Atap-atap kota disinari matahari senja"),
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
    title: "Potongan Kenangan",
    accent: "Kenangan",
    description: "Kumpulan gambar yang menemani perjalanan ini. Pilih foto untuk melihatnya lebih dekat.",
    open: "Perbesar foto",
    close: "Tutup galeri",
    previous: "Foto sebelumnya",
    next: "Foto berikutnya",
    photos: [
      photo(
        "https://picsum.photos/seed/gallery-09/1600/1200",
        "Rumput keemasan dengan pepohonan gelap di belakangnya",
        1600,
        1200,
      ),
      photo("https://picsum.photos/seed/gallery-02/1200/1600", "Ranting berdaun rimbun dengan langit berawan"),
      photo("https://picsum.photos/seed/gallery-03/1200/1600", "Jalan kayu berpagar yang mengarah ke pantai"),
      photo(
        "https://picsum.photos/seed/gallery-04/1600/1200",
        "Hamparan rumput dengan pepohonan yang terselubung kabut",
        1600,
        1200,
      ),
      photo(
        "https://picsum.photos/seed/gallery-05/1600/1200",
        "Garis-garis ladang terbuka yang bertemu di cakrawala",
        1600,
        1200,
      ),
      photo("https://picsum.photos/seed/gallery-06/1200/1600", "Seseorang duduk di kano menghadap danau dan hutan"),
      photo("https://picsum.photos/seed/gallery-07/1200/1600", "Riak air yang berlapis-lapis di permukaan laut"),
      photo("https://picsum.photos/seed/gallery-08/1600/1200", "Danau yang membentang di kaki pegunungan", 1600, 1200),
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
    title: `Selamat ulang tahun, ${name}.`,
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
        id: "track-01",
        title: "Follow the Road",
        artist: "Josh Woodward",
        src: "/audio/track-01.mp3",
      },
      {
        id: "track-02",
        title: "The Dreamers",
        artist: "Josh Woodward",
        src: "/audio/track-02.mp3",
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
