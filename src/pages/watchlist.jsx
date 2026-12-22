import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const WATCHLIST_KEY = "cinetix_watchlist";
const IMAGE_BASE = "https://image.tmdb.org/t/p/w500";

function readWatchlist() {
  try {
    const raw = localStorage.getItem(WATCHLIST_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export default function Watchlist() {
  const [watchlist, setWatchlist] = useState([]);

  useEffect(() => {
    setWatchlist(readWatchlist());
  }, []);

  const handleRemove = (id) => {
    const updated = watchlist.filter((item) => String(item.id) !== String(id));
    setWatchlist(updated);
    localStorage.setItem(WATCHLIST_KEY, JSON.stringify(updated));
  };

  const handleClearAll = () => {
    setWatchlist([]);
    localStorage.removeItem(WATCHLIST_KEY);
  };

  return (
    <section className="animate-fade-in mx-auto max-w-[1280px] px-4 py-8 sm:px-6 sm:py-10">
      {/* Header */}
      <div className="mb-6 flex flex-col justify-between gap-4 sm:mb-8 sm:flex-row sm:items-end">
        <div className="space-y-1">
          <h1 className="font-display text-2xl tracking-wide text-white sm:text-4xl lg:text-5xl">
            Watchlist
          </h1>
          <p className="text-xs text-[#b3b3b3] sm:text-sm">
            {watchlist.length > 0
              ? `${watchlist.length} film tersimpan di perangkat ini.`
              : "Daftar film yang ingin kamu tonton nanti."}
          </p>
        </div>

        {watchlist.length > 0 && (
          <button
            type="button"
            onClick={handleClearAll}
            className="w-full shrink-0 rounded-[4px] border border-[#2d2d2d] bg-[#161616] px-4 py-2 text-xs font-semibold text-[#b3b3b3] transition-colors hover:border-[#e50914] hover:text-[#e50914] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:w-auto sm:text-sm"
          >
            Hapus Semua
          </button>
        )}
      </div>

      {/* Empty State */}
      {watchlist.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-[12px] border border-dashed border-[#2d2d2d] bg-[#161616] px-5 py-14 text-center sm:rounded-[16px] sm:px-6 sm:py-20">
          <p className="text-base font-bold text-white sm:text-lg">
            Watchlist kamu masih kosong
          </p>
          <p className="mt-1.5 max-w-md text-xs text-[#b3b3b3] sm:text-sm">
            Buka salah satu film lalu tekan tombol{" "}
            <span className="font-semibold text-white">
              + Simpan ke Watchlist
            </span>{" "}
            agar muncul di sini.
          </p>
          <Link
            to="/film"
            className="mt-6 rounded-[4px] bg-[#e50914] px-6 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#c10710] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Jelajahi Film
          </Link>
        </div>
      ) : (
        /* Grid Film Watchlist */
        <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
          {watchlist.map((movie) => (
            <article
              key={movie.id}
              className="group flex flex-col overflow-hidden rounded-[12px] bg-[#161616] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#e50914]/25 sm:rounded-[16px]"
            >
              <Link
                to={`/film/${movie.id}`}
                className="relative block overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <img
                  src={
                    movie.poster_path
                      ? `${IMAGE_BASE}${movie.poster_path}`
                      : "https://via.placeholder.com/500x750?text=No+Poster"
                  }
                  alt={movie.title}
                  className="aspect-[2/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#161616] to-transparent" />
                <span className="absolute top-2 right-2 inline-flex items-center gap-1 rounded-full border border-white/20 bg-black/60 px-2 py-0.5 text-[11px] font-semibold text-white backdrop-blur-md sm:top-3 sm:right-3 sm:px-2.5 sm:py-1 sm:text-xs">
                  ⭐ {Number(movie.vote_average || 0).toFixed(1)}
                </span>
              </Link>

              <div className="flex flex-1 flex-col justify-between p-3 pt-2 sm:p-4 sm:pt-2">
                <div>
                  <Link to={`/film/${movie.id}`}>
                    <h2 className="line-clamp-1 text-sm font-bold text-white transition-colors group-hover:text-[#e50914] sm:text-base">
                      {movie.title}
                    </h2>
                  </Link>
                  <p className="mt-1 text-[11px] text-[#b3b3b3] sm:text-xs">
                    {movie.release_date
                      ? movie.release_date.slice(0, 4)
                      : "Bioskop"}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleRemove(movie.id)}
                  className="mt-3 w-full rounded-[4px] border border-[#2d2d2d] bg-[#000000] px-3 py-1.5 text-xs font-semibold text-[#b3b3b3] transition-colors hover:border-[#e50914] hover:text-[#e50914] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  Hapus
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}