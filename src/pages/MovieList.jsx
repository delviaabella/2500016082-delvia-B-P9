import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const IMAGE_BASE = "https://image.tmdb.org/t/p/w500";

export default function MovieList() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [error, setError] = useState(false);

  const fetchMovies = () => {
    setLoading(true);
    setError(false);
    fetch(
      `https://api.themoviedb.org/3/movie/now_playing?api_key=${API_KEY}&language=id-ID`
    )
      .then((res) => {
        if (!res.ok) throw new Error("Gagal mengambil data");
        return res.json();
      })
      .then((data) => {
        setMovies(data.results || []);
        setLoading(false);
      })
      .catch(() => {
        setError(true);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchMovies();
  }, []);

  const filteredMovies = movies.filter((movie) =>
    movie.title?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) {
    return (
      <div className="mx-auto max-w-[1280px] px-4 py-8 sm:px-6 sm:py-10">
        <div className="mb-6 flex flex-col justify-between gap-4 sm:mb-8 sm:flex-row sm:items-center">
          <div className="h-8 w-44 animate-pulse rounded bg-[#2d2d2d] sm:h-10 sm:w-56" />
          <div className="h-10 w-full animate-pulse rounded-full bg-[#2d2d2d] sm:w-72" />
        </div>
        <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
          {Array.from({ length: 8 }).map((_, index) => (
            <div
              key={index}
              className="animate-pulse overflow-hidden rounded-[12px] bg-[#161616] sm:rounded-[16px]"
            >
              <div className="aspect-[2/3] w-full bg-[#2d2d2d]" />
              <div className="space-y-2 p-3 sm:p-4">
                <div className="h-3.5 w-3/4 rounded bg-[#2d2d2d] sm:h-4" />
                <div className="h-2.5 w-1/2 rounded bg-[#2d2d2d] sm:h-3" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <section className="animate-fade-in mx-auto max-w-[1280px] px-4 py-8 sm:px-6 sm:py-10">
      {/* Header + Search Bar */}
      <div className="mb-6 flex flex-col justify-between gap-4 sm:mb-8 sm:flex-row sm:items-center">
        <h1 className="font-display text-2xl tracking-wide text-white sm:text-4xl lg:text-5xl">
          Sedang Tayang
        </h1>

        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Cari judul film..."
          className="w-full rounded-full border border-[#2d2d2d] bg-[#161616] px-4 py-2.5 text-sm text-white placeholder-[#808080] outline-none transition-colors focus:border-[#e50914] focus:ring-1 focus:ring-[#e50914] sm:max-w-sm sm:px-5"
        />
      </div>

      {/* Error State */}
      {error ? (
        <div className="flex flex-col items-center justify-center rounded-[12px] border border-dashed border-[#2d2d2d] bg-[#161616] px-5 py-12 text-center sm:rounded-[16px] sm:px-6 sm:py-16">
          <p className="text-base font-semibold text-white sm:text-lg">
            Gagal memuat daftar film
          </p>
          <p className="mt-1 text-xs text-[#b3b3b3] sm:text-sm">
            Periksa koneksi internet atau API key TMDB kamu.
          </p>
          <button
            type="button"
            onClick={fetchMovies}
            className="mt-5 rounded-[4px] bg-[#e50914] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#c10710]"
          >
            Muat Ulang
          </button>
        </div>
      ) : filteredMovies.length === 0 ? (
        /* Empty State saat pencarian tidak cocok */
        <div className="flex flex-col items-center justify-center rounded-[12px] border border-dashed border-[#2d2d2d] bg-[#161616] px-5 py-12 text-center sm:rounded-[16px] sm:px-6 sm:py-16">
          <p className="text-base font-semibold text-white sm:text-lg">
            Film tidak ditemukan
          </p>
          <p className="mt-1 text-xs text-[#b3b3b3] sm:text-sm">
            Tidak ada hasil untuk &ldquo;{searchQuery}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => setSearchQuery("")}
            className="mt-5 rounded-[4px] bg-[#2d2d2d] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#e50914]"
          >
            Reset Pencarian
          </button>
        </div>
      ) : (
        /* Grid Daftar Film */
        <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
          {filteredMovies.map((movie) => (
            <Link
              key={movie.id}
              to={`/film/${movie.id}`}
              className="group relative overflow-hidden rounded-[12px] bg-[#161616] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#e50914]/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:rounded-[16px]"
            >
              <div className="relative overflow-hidden">
                <img
                  src={
                    movie.poster_path
                      ? `${IMAGE_BASE}${movie.poster_path}`
                      : "https://via.placeholder.com/500x750?text=No+Poster"
                  }
                  alt={movie.title}
                  className="aspect-[2/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {/* Gradasi overlay halus di bawah poster */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#161616] to-transparent" />

                {/* Badge rating glassmorphism di pojok kanan atas */}
                <span className="absolute top-2 right-2 inline-flex items-center gap-1 rounded-full border border-white/20 bg-black/60 px-2 py-0.5 text-[11px] font-semibold text-white backdrop-blur-md sm:top-3 sm:right-3 sm:px-2.5 sm:py-1 sm:text-xs">
                  ⭐ {movie.vote_average?.toFixed(1)}
                </span>
              </div>

              <div className="p-3 pt-2 sm:p-4 sm:pt-2">
                <h3 className="line-clamp-1 text-sm font-bold text-white transition-colors group-hover:text-[#e50914] sm:text-base">
                  {movie.title}
                </h3>
                <p className="mt-1 text-[11px] text-[#b3b3b3] sm:text-xs">
                  {movie.release_date ? movie.release_date.slice(0, 4) : "Bioskop"}
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}