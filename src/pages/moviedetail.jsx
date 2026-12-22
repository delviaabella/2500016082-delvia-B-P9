import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import ShowtimeSection from "../components/showtimesection";
import TrailerModal from "../components/TrailerModal";
import { FALLBACK_GENRES, FALLBACK_MOVIES } from "../data/movies";
import {
  backdropUrl,
  getMovieDetail,
  pickTrailer,
  posterUrl,
} from "../services/tmdb";
import { formatDurasi, formatTanggal } from "../utils/format";

function DetailSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="mx-auto max-w-[1280px] space-y-6 px-4 py-8 sm:space-y-8 sm:px-6 sm:py-12 motion-safe:animate-pulse motion-reduce:animate-none"
    >
      <div className="h-9 w-24 rounded-[4px] bg-[#2d2d2d] sm:w-28" />
      <div className="grid gap-6 md:grid-cols-[280px_1fr] md:gap-8 lg:grid-cols-[320px_1fr]">
        <div className="mx-auto aspect-[2/3] w-48 rounded-[12px] bg-[#2d2d2d] sm:w-56 md:mx-0 md:w-full md:rounded-[16px]" />
        <div className="space-y-4">
          <div className="h-8 w-3/4 rounded-[4px] bg-[#2d2d2d] sm:h-10 sm:w-2/3" />
          <div className="h-4 w-1/2 rounded-[4px] bg-[#2d2d2d] sm:h-5 sm:w-1/3" />
          <div className="h-24 w-full rounded-[12px] bg-[#2d2d2d] sm:rounded-[16px]" />
          <div className="h-32 w-full rounded-[12px] bg-[#2d2d2d] sm:rounded-[16px]" />
        </div>
      </div>
    </div>
  );
}

function MovieDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [film, setFilm] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [bukaTrailer, setBukaTrailer] = useState(false);
  const [posterError, setPosterError] = useState(false);

  useEffect(() => {
    let batal = false;

    async function loadDetail() {
      setLoading(true);
      setError("");
      setBukaTrailer(false);
      setPosterError(false);

      try {
        const data = await getMovieDetail(id);
        if (batal) return;
        setFilm(data);
      } catch (err) {
        if (batal) return;

        const fallbackMatch =
          err.status !== 404
            ? FALLBACK_MOVIES.find((item) => String(item.id) === String(id))
            : null;

        if (fallbackMatch) {
          setFilm(fallbackMatch);
          setError(err.message || "Menampilkan data contoh (offline).");
        } else {
          setFilm(null);
          setError(err.message || "Film tidak ditemukan.");
        }
      } finally {
        if (!batal) {
          setLoading(false);
        }
      }
    }

    loadDetail();

    return () => {
      batal = true;
    };
  }, [id]);

  if (loading) {
    return <DetailSkeleton />;
  }

  if (!film) {
    return (
      <section className="animate-fade-in mx-auto max-w-[1280px] px-4 py-16 text-center sm:px-6 sm:py-20">
        <div className="mx-auto max-w-lg rounded-[12px] border border-[#2d2d2d] bg-[#161616] p-6 sm:rounded-[16px] sm:p-8">
          <h1 className="font-display text-2xl font-bold text-[#ffffff]">
            Film tidak ditemukan
          </h1>
          <p className="mt-2 text-sm text-[#b3b3b3] sm:text-base">
            {error || "Data film dengan ID tersebut tidak tersedia."}
          </p>
          <Link
            to="/film"
            className="mt-6 inline-block rounded-[4px] bg-[#e50914] px-6 py-2.5 text-sm font-bold text-[#ffffff] transition-colors hover:bg-[#c10710] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Kembali ke Daftar Film
          </Link>
        </div>
      </section>
    );
  }

  const backdrop = backdropUrl(film.backdrop_path);
  const poster = posterUrl(film.poster_path);
  const showPlaceholder = !poster || posterError;

  const fallbackGenreMap = FALLBACK_GENRES.reduce((acc, g) => {
    acc[g.id] = g.name;
    return acc;
  }, {});

  const genreNames =
    film.genres?.map((g) => g.name) ||
    film.genre_ids?.map((gid) => fallbackGenreMap[gid]).filter(Boolean) ||
    [];

  const director =
    film.credits?.crew?.find((person) => person.job === "Director")?.name ||
    "-";

  const castList = film.credits?.cast?.slice(0, 8) || [];
  const trailerKey = pickTrailer(film.videos);
  const ratingText = Number(film.vote_average || 0).toFixed(1);

  return (
    <div className="animate-fade-in bg-[#000000] pb-16">
      {/* Banner Atas + Backdrop */}
      <section className="relative overflow-hidden border-b border-[#2d2d2d]">
        {backdrop && (
          <img
            src={backdrop}
            alt={`Backdrop ${film.title}`}
            className="absolute inset-0 h-full w-full object-cover opacity-30"
          />
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#000000] via-[#000000]/75 to-[#000000]/45" />

        <div className="relative mx-auto max-w-[1280px] space-y-5 px-4 py-8 sm:space-y-6 sm:px-6 sm:py-10">
          {error && (
            <div className="rounded-[4px] border border-[#2d2d2d] bg-[#161616] px-4 py-2.5 text-xs text-[#b3b3b3]">
              <span className="font-bold text-[#ffffff]">
                Menampilkan data contoh (offline)
              </span>{" "}
              &mdash; {error}
            </div>
          )}

          <div>
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="rounded-[4px] bg-[#2d2d2d] px-4 py-2 text-sm font-medium text-[#ffffff] transition-colors hover:bg-[#3d3d3d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Kembali
            </button>
          </div>

          <div className="grid gap-6 md:grid-cols-[280px_1fr] md:gap-8 lg:grid-cols-[320px_1fr]">
            {/* Poster Kiri */}
            <div className="mx-auto w-48 overflow-hidden rounded-[12px] border border-[#2d2d2d] sm:w-56 md:mx-0 md:w-full md:rounded-[16px]">
              {showPlaceholder ? (
                <div className="bg-feature-card flex aspect-[2/3] w-full flex-col items-center justify-center p-6 text-center">
                  <span className="mb-3 text-xs font-bold uppercase tracking-widest text-[#b3b3b3]">
                    CINETIX
                  </span>
                  <p className="text-lg font-bold text-[#ffffff] sm:text-xl">
                    {film.title}
                  </p>
                </div>
              ) : (
                <img
                  src={poster}
                  alt={`Poster ${film.title}`}
                  loading="lazy"
                  onError={() => setPosterError(true)}
                  className="aspect-[2/3] w-full object-cover"
                />
              )}
            </div>

            {/* Info Kanan */}
            <div className="flex flex-col justify-end space-y-4 sm:space-y-5">
              <div className="space-y-2 text-center md:text-left">
                <h1 className="font-display text-2xl font-bold leading-tight text-[#ffffff] sm:text-4xl lg:text-5xl">
                  {film.title}
                </h1>
                {film.tagline && (
                  <p className="text-sm italic text-[#b3b3b3] sm:text-base">
                    &ldquo;{film.tagline}&rdquo;
                  </p>
                )}
              </div>

              {genreNames.length > 0 && (
                <div className="flex flex-wrap justify-center gap-2 md:justify-start">
                  {genreNames.map((name) => (
                    <span
                      key={name}
                      className="rounded-[4px] bg-[#2d2d2d] px-2.5 py-1 text-xs font-medium text-[#ffffff] sm:px-3"
                    >
                      {name}
                    </span>
                  ))}
                </div>
              )}

              <div className="grid grid-cols-2 gap-4 rounded-[12px] border border-[#2d2d2d] bg-[#161616]/85 p-4 sm:rounded-[16px] sm:p-6 lg:grid-cols-4">
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-wider text-[#b3b3b3] sm:text-xs">
                    Rating
                  </p>
                  <p className="mt-1 text-base font-black text-[#ffffff] sm:text-lg">
                    ★ {ratingText} / 10
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-wider text-[#b3b3b3] sm:text-xs">
                    Durasi
                  </p>
                  <p className="mt-1 text-sm font-bold text-[#ffffff] sm:text-base">
                    {formatDurasi(film.runtime)}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-wider text-[#b3b3b3] sm:text-xs">
                    Tanggal Rilis
                  </p>
                  <p className="mt-1 text-sm font-bold text-[#ffffff] sm:text-base">
                    {formatTanggal(film.release_date)}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-wider text-[#b3b3b3] sm:text-xs">
                    Sutradara
                  </p>
                  <p className="mt-1 text-sm font-bold text-[#ffffff] sm:text-base">
                    {director}
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <h2 className="font-display text-lg font-bold text-[#ffffff] sm:text-xl">
                  Sinopsis
                </h2>
                <p className="text-sm leading-relaxed text-[#b3b3b3] sm:text-base">
                  {film.overview ||
                    "Sinopsis belum tersedia dalam bahasa Indonesia."}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                {trailerKey ? (
                  <button
                    type="button"
                    onClick={() => setBukaTrailer(true)}
                    className="w-full rounded-[4px] bg-[#e50914] px-6 py-3 text-sm font-bold text-[#ffffff] transition-colors hover:bg-[#c10710] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:w-auto sm:text-base"
                  >
                    ▶ Tonton Trailer
                  </button>
                ) : (
                  <span className="w-full rounded-[4px] bg-[#2d2d2d] px-5 py-3 text-center text-sm font-medium text-[#b3b3b3] sm:w-auto">
                    Trailer belum tersedia
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Simpan Watchlist & Ajak Nonton */}
      <ShowtimeSection movie={film} />

      {/* Pemeran Utama */}
      {castList.length > 0 && (
        <section className="mx-auto max-w-[1280px] space-y-5 px-4 pt-10 sm:space-y-6 sm:px-6 sm:pt-12">
          <h2 className="font-display text-xl font-bold text-[#ffffff] sm:text-2xl">
            Pemeran Utama
          </h2>
          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
            {castList.map((actor) => (
              <div
                key={actor.id || actor.name}
                className="rounded-[12px] border border-[#2d2d2d] bg-[#161616] p-3.5 sm:rounded-[16px] sm:p-4"
              >
                <p className="text-sm font-bold text-[#ffffff] sm:text-base">
                  {actor.name}
                </p>
                <p className="mt-1 text-xs text-[#b3b3b3] sm:text-sm">
                  {actor.character || "-"}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Modal Trailer (dirender hanya saat terbuka agar iframe berhenti saat ditutup) */}
      {bukaTrailer && trailerKey && (
        <TrailerModal
          videoKey={trailerKey}
          judul={film.title}
          onClose={() => setBukaTrailer(false)}
        />
      )}
    </div>
  );
}

export default MovieDetail;