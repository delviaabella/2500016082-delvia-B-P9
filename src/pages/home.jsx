import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import MovieCard from "../components/moviecard";
import SkeletonCard from "../components/SkeletonCard";
import { FALLBACK_GENRES, FALLBACK_MOVIES } from "../data/movies";
import {
  backdropUrl,
  getGenres,
  getNowPlaying,
  getUpcoming,
} from "../services/tmdb";

const FEATURES = [
  {
    title: "Jadwal & Status Tayang",
    description:
      "Daftar film yang sedang tayang maupun segera hadir di bioskop Indonesia selalu diperbarui langsung dari katalog TMDB.",
  },
  {
    title: "Poster & Trailer Resmi",
    description:
      "Dilengkapi poster resolusi tinggi, backdrop layar lebar, sinopsis lengkap, daftar pemeran, serta pemutar trailer YouTube.",
  },
  {
    title: "Mudah Dijelajahi",
    description:
      "Pencarian judul cepat serta filter genre dan status tayang membantu Anda menemukan film pilihan tanpa repot.",
  },
];

function Home() {
  const navigate = useNavigate();

  const [filmTayang, setFilmTayang] = useState([]);
  const [filmSegera, setFilmSegera] = useState([]);
  const [daftarGenre, setDaftarGenre] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadCount, setReloadCount] = useState(0);

  useEffect(() => {
    let batal = false;

    async function loadHome() {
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

    loadHome();

    return () => {
      batal = true;
    };
  }, [reloadCount]);

  const genreMap = daftarGenre.reduce((acc, item) => {
    acc[item.id] = item.name;
    return acc;
  }, {});

  const nowShowing = filmTayang.slice(0, 5);
  const comingSoon = filmSegera.slice(0, 8);
  const heroMovie = filmTayang.find((item) => item.backdrop_path) || null;
  const heroBackdrop = heroMovie ? backdropUrl(heroMovie.backdrop_path) : null;

  return (
    <div className="animate-fade-in bg-[#000000] pb-16">
      {/* Banner Offline Cadangan */}
      {error && (
        <div className="border-b border-[#2d2d2d] bg-[#161616]">
          <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-3 px-4 py-3 text-xs sm:px-6 sm:text-sm">
            <p className="text-[#b3b3b3]">
              <span className="font-bold text-[#ffffff]">
                Menampilkan data contoh (offline)
              </span>{" "}
              &mdash; {error}
            </p>
            <button
              type="button"
              onClick={() => setReloadCount((c) => c + 1)}
              className="rounded-[4px] bg-[#e50914] px-3.5 py-1.5 text-xs font-bold text-[#ffffff] transition-colors hover:bg-[#c10710] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Coba Lagi
            </button>
          </div>
        </div>
      )}

      {/* Section 1: Hero Penuh Lebar */}
      <section className="relative overflow-hidden border-b border-[#2d2d2d] bg-[#000000]">
        {heroBackdrop && (
          <img
            src={heroBackdrop}
            alt={`Latar ${heroMovie.title}`}
            className="absolute inset-0 h-full w-full object-cover object-center opacity-75"
          />
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#000000] via-transparent to-[#000000]/30" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#000000] via-[#000000]/65 to-transparent" />

        <div className="relative mx-auto flex max-w-[1280px] flex-col items-start px-4 py-12 sm:px-6 sm:py-24">
          <span className="mb-3 rounded-[4px] bg-[#e50914] px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-[#ffffff] sm:mb-4 sm:text-xs">
            Bioskop Indonesia
          </span>
          <h1 className="font-display max-w-3xl text-3xl font-bold leading-tight text-[#ffffff] sm:text-5xl lg:text-[56px] lg:leading-[1.1]">
            Temukan film terbaik yang tayang di bioskop
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-[#b3b3b3] sm:mt-4 sm:text-lg">
            Jelajahi daftar film terbaru yang sedang tayang maupun segera
            hadir, lengkap dengan poster, sinopsis, dan cuplikan trailer.
          </p>

          {heroMovie && (
            <p className="mt-4 text-xs text-[#b3b3b3] sm:text-sm">
              Film unggulan saat ini:{" "}
              <Link
                to={`/film/${heroMovie.id}`}
                className="rounded-[4px] font-bold text-[#ffffff] underline decoration-[#e50914] underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                {heroMovie.title}
              </Link>
            </p>
          )}

          <button
            type="button"
            onClick={() => navigate("/film")}
            className="mt-6 w-full rounded-[4px] bg-[#e50914] px-6 py-3 text-base font-bold text-[#ffffff] transition-colors hover:bg-[#c10710] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:mt-8 sm:w-auto sm:px-7 sm:py-3.5 sm:text-xl"
          >
            Lihat Semua Film
          </button>
        </div>
      </section>

      <div className="mx-auto max-w-[1280px] space-y-10 px-4 pt-10 sm:space-y-12 sm:px-6 sm:pt-12">
        {/* Section 2: Sedang Tayang dengan Nomor 1-5 */}
        <section className="space-y-5 sm:space-y-6">
          <div className="flex items-end justify-between gap-4">
            <h2 className="font-display text-xl font-bold text-[#ffffff] sm:text-2xl">
              Sedang Tayang
            </h2>
            <Link
              to="/film"
              className="shrink-0 rounded-[4px] text-xs font-medium text-[#b3b3b3] transition-colors hover:text-[#ffffff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:text-sm"
            >
              Semua Film
            </Link>
          </div>

          {loading ? (
            <div className="flex gap-4 overflow-x-auto pb-4 sm:gap-6">
              {Array.from({ length: 5 }).map((_, idx) => (
                <div key={idx} className="w-40 shrink-0 sm:w-52">
                  <SkeletonCard />
                </div>
              ))}
            </div>
          ) : (
            <div className="flex gap-4 overflow-x-auto pb-4 sm:gap-6">
              {nowShowing.map((film, index) => (
                <div
                  key={film.id}
                  className="relative w-40 shrink-0 pl-4 sm:w-52 sm:pl-6"
                >
                  <span
                    aria-hidden="true"
                    style={{ WebkitTextStroke: "2px #ffffff" }}
                    className="pointer-events-none absolute bottom-20 left-0 z-10 select-none text-[64px] font-black leading-none text-[#000000] sm:bottom-24 sm:text-[100px]"
                  >
                    {index + 1}
                  </span>
                  <MovieCard film={film} genreMap={genreMap} />
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Section 3: Segera Tayang */}
        <section className="space-y-5 sm:space-y-6">
          <h2 className="font-display text-xl font-bold text-[#ffffff] sm:text-2xl">
            Segera Tayang
          </h2>

          {loading ? (
            <div className="flex gap-4 overflow-x-auto pb-4 sm:gap-6">
              {Array.from({ length: 5 }).map((_, idx) => (
                <div key={idx} className="w-40 shrink-0 sm:w-52">
                  <SkeletonCard />
                </div>
              ))}
            </div>
          ) : (
            <div className="flex gap-4 overflow-x-auto pb-4 sm:gap-6">
              {comingSoon.map((film) => (
                <div key={film.id} className="w-40 shrink-0 sm:w-52">
                  <MovieCard film={film} genreMap={genreMap} />
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Section 4: Kenapa Cinetix */}
        <section className="space-y-5 sm:space-y-6">
          <h2 className="font-display text-xl font-bold text-[#ffffff] sm:text-2xl">
            Kenapa Cinetix
          </h2>

          <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-3">
            {FEATURES.map((feature) => (
              <article
                key={feature.title}
                className="bg-feature-card rounded-[16px] p-5 sm:p-6"
              >
                <h3 className="text-lg font-black text-[#ffffff] sm:text-xl">
                  {feature.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#b3b3b3] sm:mt-3 sm:text-base">
                  {feature.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Section 5: Penutup Ajakan */}
        <section className="bg-feature-card flex flex-col items-start justify-between gap-5 rounded-[16px] p-5 sm:flex-row sm:items-center sm:gap-6 sm:p-8">
          <div className="space-y-2">
            <h2 className="font-display text-xl font-bold text-[#ffffff] sm:text-2xl">
              Siap memilih film berikutnya?
            </h2>
            <p className="text-sm text-[#b3b3b3] sm:text-base">
              Telusuri seluruh katalog film bioskop berdasarkan judul, genre,
              dan status penayangan.
            </p>
          </div>
          <Link
            to="/film"
            className="w-full shrink-0 rounded-[4px] bg-[#e50914] px-6 py-3 text-center text-sm font-bold text-[#ffffff] transition-colors hover:bg-[#c10710] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:w-auto sm:text-base"
          >
            Buka Katalog Film
          </Link>
        </section>
      </div>
    </div>
  );
}

export default Home;