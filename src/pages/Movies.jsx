import { useEffect, useState } from "react";
import MovieCard from "../components/moviecard";
import SkeletonCard from "../components/SkeletonCard";
import { FALLBACK_GENRES, FALLBACK_MOVIES } from "../data/movies";
import { getGenres, getNowPlaying, getUpcoming } from "../services/tmdb";

const STATUS_OPTIONS = ["Semua Status", "Sedang Tayang", "Segera Tayang"];

function Movies() {
  const [filmTayang, setFilmTayang] = useState([]);
  const [filmSegera, setFilmSegera] = useState([]);
  const [daftarGenre, setDaftarGenre] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadCount, setReloadCount] = useState(0);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGenreId, setSelectedGenreId] = useState("Semua");
  const [selectedStatus, setSelectedStatus] = useState("Semua Status");

  useEffect(() => {
    let batal = false;

    async function loadMovies() {
      setLoading(true);
      setError("");

      try {
        const [nowRes, upcomingRes, genreRes] = await Promise.all([
          getNowPlaying(),
          getUpcoming(),
          getGenres(),
        ]);

        if (batal) return;

        setFilmTayang(
          (nowRes.results || []).map((item) => ({
            ...item,
            status: "Sedang Tayang",
          }))
        );
        setFilmSegera(
          (upcomingRes.results || []).map((item) => ({
            ...item,
            status: "Segera Tayang",
          }))
        );
        setDaftarGenre(genreRes.genres || []);
      } catch (err) {
        if (batal) return;
        setError(err.message || "Gagal memuat data dari TMDB.");
        setFilmTayang(
          FALLBACK_MOVIES.filter((item) => item.status === "Sedang Tayang")
        );
        setFilmSegera(
          FALLBACK_MOVIES.filter((item) => item.status === "Segera Tayang")
        );
        setDaftarGenre(FALLBACK_GENRES);
      } finally {
        if (!batal) {
          setLoading(false);
        }
      }
    }

    loadMovies();

    return () => {
      batal = true;
    };
  }, [reloadCount]);

  // Gabungkan dua daftar dan hapus duplikat berdasarkan id
  const seenIds = new Set();
  const combinedMovies = [];
  for (const film of [...filmTayang, ...filmSegera]) {
    if (!seenIds.has(film.id)) {
      seenIds.add(film.id);
      combinedMovies.push(film);
    }
  }

  const genreMap = daftarGenre.reduce((acc, item) => {
    acc[item.id] = item.name;
    return acc;
  }, {});

  // Ambil genre yang relevan muncul pada daftar film agar tombol filter rapi
  const availableGenreIds = new Set(
    combinedMovies.flatMap((film) => film.genre_ids || [])
  );
  const visibleGenres = daftarGenre.filter((g) => availableGenreIds.has(g.id));

  const query = searchQuery.trim().toLowerCase();
  const filteredMovies = combinedMovies.filter((film) => {
    const matchTitle = !query || film.title.toLowerCase().includes(query);
    const matchGenre =
      selectedGenreId === "Semua" ||
      (film.genre_ids || []).includes(Number(selectedGenreId));
    const matchStatus =
      selectedStatus === "Semua Status" || film.status === selectedStatus;

    return matchTitle && matchGenre && matchStatus;
  });

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedGenreId("Semua");
    setSelectedStatus("Semua Status");
  };

  return (
    <div className="mx-auto max-w-[1280px] space-y-8 px-4 py-12 sm:px-6">
      {/* Header */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-[#ffffff] sm:text-4xl">
            Katalog Film
          </h1>
          <p className="mt-1 text-base text-[#b3b3b3]">
            Daftar lengkap film yang sedang tayang dan segera tayang di bioskop.
          </p>
        </div>

        <p className="text-sm font-medium text-[#b3b3b3]">
          {loading
            ? "Memuat daftar film..."
            : `Menampilkan ${filteredMovies.length} dari ${combinedMovies.length} film`}
        </p>
      </div>

      {/* Banner Error / Offline Cadangan */}
      {error && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-[16px] border border-[#2d2d2d] bg-[#161616] px-5 py-3.5 text-sm">
          <p className="text-[#b3b3b3]">
            <span className="font-bold text-[#ffffff]">
              Menampilkan data contoh (offline)
            </span>{" "}
            &mdash; {error}
          </p>
          <button
            type="button"
            onClick={() => setReloadCount((c) => c + 1)}
            className="rounded-[4px] bg-[#e50914] px-4 py-1.5 text-xs font-bold text-[#ffffff] transition-colors hover:bg-[#c10710] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Coba Lagi
          </button>
        </div>
      )}

      {/* Search & Filters */}
      <div className="space-y-4 rounded-[16px] border border-[#2d2d2d] bg-[#161616]/70 p-6">
        <div className="grid gap-4 md:grid-cols-[1fr_220px]">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari judul film..."
            aria-label="Cari judul film"
            className="w-full rounded-[4px] border border-[#5a5a5a] bg-[rgba(22,22,22,0.7)] px-4 py-3 text-base text-[#ffffff] placeholder-[#808080] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          />

          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            aria-label="Filter status tayang"
            className="w-full rounded-[4px] border border-[#5a5a5a] bg-[rgba(22,22,22,0.7)] px-4 py-3 text-base text-[#ffffff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            {STATUS_OPTIONS.map((status) => (
              <option key={status} value={status} className="bg-[#000000]">
                {status}
              </option>
            ))}
          </select>
        </div>

        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="Filter genre"
        >
          <button
            type="button"
            onClick={() => setSelectedGenreId("Semua")}
            className={`rounded-[4px] px-3.5 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
              selectedGenreId === "Semua"
                ? "bg-[#e50914] text-[#ffffff]"
                : "bg-[#2d2d2d] text-[#b3b3b3] hover:text-[#ffffff]"
            }`}
          >
            Semua
          </button>

          {visibleGenres.map((genre) => {
            const isActive = String(selectedGenreId) === String(genre.id);
            return (
              <button
                key={genre.id}
                type="button"
                onClick={() => setSelectedGenreId(genre.id)}
                className={`rounded-[4px] px-3.5 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                  isActive
                    ? "bg-[#e50914] text-[#ffffff]"
                    : "bg-[#2d2d2d] text-[#b3b3b3] hover:text-[#ffffff]"
                }`}
              >
                {genre.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Grid */}
      {loading ? (
        <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, idx) => (
            <SkeletonCard key={idx} />
          ))}
        </div>
      ) : filteredMovies.length === 0 ? (
        <div className="rounded-[16px] border border-[#2d2d2d] bg-[#161616] px-6 py-12 text-center">
          <p className="text-lg font-bold text-[#ffffff]">
            Tidak ada film yang cocok
          </p>
          <p className="mt-2 text-sm text-[#b3b3b3]">
            Coba ubah kata kunci pencarian atau pilih filter genre dan status
            lainnya.
          </p>
          <button
            type="button"
            onClick={handleResetFilters}
            className="mt-6 rounded-[4px] bg-[#e50914] px-5 py-2.5 text-sm font-bold text-[#ffffff] transition-colors hover:bg-[#c10710] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Reset Filter
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
          {filteredMovies.map((film) => (
            <MovieCard key={film.id} film={film} genreMap={genreMap} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Movies;
