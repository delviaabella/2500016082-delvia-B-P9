export const FALLBACK_GENRES = [
  { id: 18, name: "Drama" },
  { id: 28, name: "Aksi" },
  { id: 878, name: "Fiksi Ilmiah" },
  { id: 53, name: "Thriller" },
  { id: 10751, name: "Keluarga" },
  { id: 16, name: "Animasi" },
  { id: 9648, name: "Misteri" },
  { id: 35, name: "Komedi" },
  { id: 10749, name: "Romansa" },
];

export const FALLBACK_MOVIES = [
  {
    id: 9001,
    title: "Senja di Stasiun Tugu",
    tagline: "Di antara jadwal kereta dan mimpi yang tertunda.",
    overview:
      "Dua perantau yang terpisah sepuluh tahun kembali bertemu di peron stasiun terakhir sebelum malam pergantian tahun. Di antara jadwal kereta dan mimpi yang tertunda, keduanya harus memilih antara menetap atau melangkah pergi.",
    release_date: "2026-12-10",
    genre_ids: [18, 10749],
    poster_path: null,
    backdrop_path: null,
    vote_average: 8.6,
    runtime: 125,
    status: "Sedang Tayang",
    credits: {
      crew: [{ job: "Director", name: "Raka Pradipta" }],
      cast: [
        { id: 1, name: "Nadia Kusuma", character: "Rania" },
        { id: 2, name: "Dimas Mahendra", character: "Bima" },
        { id: 3, name: "Sari Wulandari", character: "Ibu Ratna" },
      ],
    },
    videos: { results: [] },
  },
  {
    id: 9002,
    title: "Protokol Orbit Nol",
    tagline: "Enam jam sebelum sistem kota lumpuh total.",
    overview:
      "Seorang insinyur jaringan menemukan anomali tersembunyi di pusat kendali satelit cuaca nasional. Dengan waktu kurang dari enam jam, ia berpacu menembus protokol darurat sebelum sistem kota lumpuh total.",
    release_date: "2026-12-12",
    genre_ids: [878, 53],
    poster_path: null,
    backdrop_path: null,
    vote_average: 8.9,
    runtime: 138,
    status: "Sedang Tayang",
    credits: {
      crew: [{ job: "Director", name: "Hendra Wijaya" }],
      cast: [
        { id: 4, name: "Kevin Santoso", character: "Ardi" },
        { id: 5, name: "Tara Anindita", character: "Nayla" },
      ],
    },
    videos: { results: [] },
  },
  {
    id: 9003,
    title: "Penjaga Mercusuar Selatan",
    tagline: "Setiap berkas tua menyimpan satu rahasia.",
    overview:
      "Seorang jurnalis muda ditugaskan menyelidiki hilangnya catatan kapal kargo di sebuah pulau karang terpencil. Setiap berkas tua yang ia buka justru mengarah pada rahasia penjaga mercusuar terdahulu.",
    release_date: "2026-12-05",
    genre_ids: [9648, 18],
    poster_path: null,
    backdrop_path: null,
    vote_average: 8.4,
    runtime: 118,
    status: "Sedang Tayang",
    credits: {
      crew: [{ job: "Director", name: "Larasati Putri" }],
      cast: [
        { id: 6, name: "Arief Nugraha", character: "Bagas" },
        { id: 7, name: "Maya Kartika", character: "Sinta" },
      ],
    },
    videos: { results: [] },
  },
  {
    id: 9004,
    title: "Langit Kertas untuk Bumi",
    tagline: "Pesan kecil dari desa pesisir menuju cakrawala.",
    overview:
      "Bumi, bocah delapan tahun di desa pesisir, merakit pesawat kertas raksasa bersama kakaknya untuk mengirim pesan ke langit. Petualangan sederhana itu berubah menjadi kisah hangat tentang persahabatan dan menjaga laut.",
    release_date: "2026-12-15",
    genre_ids: [10751, 16],
    poster_path: null,
    backdrop_path: null,
    vote_average: 8.7,
    runtime: 102,
    status: "Sedang Tayang",
    credits: {
      crew: [{ job: "Director", name: "Bima Sakti" }],
      cast: [
        { id: 8, name: "Rani Puspita", character: "Bumi" },
        { id: 9, name: "Gilang Ramadhan", character: "Kak Adi" },
      ],
    },
    videos: { results: [] },
  },
  {
    id: 9005,
    title: "Kafe Tengah Malam",
    tagline: "Buka dari tengah malam hingga subuh.",
    overview:
      "Sebuah kafe kecil yang hanya buka dari pukul dua belas malam hingga subuh menjadi tempat singgah orang-orang dengan kisah unik. Malam demi malam, sang barista membantu para tamunya menemukan tawa di tengah kelelahan kota.",
    release_date: "2027-01-08",
    genre_ids: [35, 18],
    poster_path: null,
    backdrop_path: null,
    vote_average: 8.1,
    runtime: 112,
    status: "Segera Tayang",
    credits: {
      crew: [{ job: "Director", name: "Dina Marlina" }],
      cast: [
        { id: 10, name: "Tio Pakusadewo", character: "Pak Herman" },
        { id: 11, name: "Nabila Putri", character: "Mila" },
      ],
    },
    videos: { results: [] },
  },
  {
    id: 9006,
    title: "Kode Bayangan",
    tagline: "Tidak ada jejak digital yang benar-benar terhapus.",
    overview:
      "Seorang analis forensik digital terjebak dalam konspirasi pencurian data perbankan lintas negara. Untuk membersihkan namanya, ia harus menyusup ke jaringan bawah tanah yang memburunya.",
    release_date: "2027-01-22",
    genre_ids: [28, 53],
    poster_path: null,
    backdrop_path: null,
    vote_average: 8.5,
    runtime: 142,
    status: "Segera Tayang",
    credits: {
      crew: [{ job: "Director", name: "Rendra Kusuma" }],
      cast: [
        { id: 12, name: "Vino Pratama", character: "Dion" },
        { id: 13, name: "Salma Azzahra", character: "Rina" },
      ],
    },
    videos: { results: [] },
  },
];

export const movies = FALLBACK_MOVIES;
export const genres = FALLBACK_GENRES;
