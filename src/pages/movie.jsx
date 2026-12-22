import { useEffect, useMemo, useState } from "react";
import { MOVIES } from "../data/movies";
import MovieCard from "../components/moviecard";

function Movies({ favorites, onToggleFavorite }) {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedCity, setSelectedCity] = useState("ALL");

  useEffect(() => {
    const timer = setTimeout(() => {
      setMovies(MOVIES);
      setLoading(false);
    }, 300);

    return () => clearTimeout(timer);
  }, []);

  const cities = useMemo(() => {
    const set = new Set();
    movies.forEach((m) => m.schedules?.forEach((s) => set.add(s.city)));
    return ["ALL", ...set];
  }, [movies]);

  const filteredMovies = useMemo(() => {
    return movies.filter((movie) => {
      const matchQuery =
        !search.trim() ||
        movie.title.toLowerCase().includes(search.toLowerCase()) ||
        movie.genre.toLowerCase().includes(search.toLowerCase()) ||
        movie.schedules?.some((s) =>
          s.cinema.toLowerCase().includes(search.toLowerCase())
        );

      const matchCity =
        selectedCity === "ALL" ||
        movie.schedules?.some((s) => s.city === selectedCity);

      return matchQuery && matchCity;
    });
  }, [movies, search, selectedCity]);

  return (
    <section className="mx-auto max-w-6xl space-y-6 px-4 py-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Daftar Film Bioskop</h1>
          <p className="text-sm text-slate-400">
            Pilih film untuk melihat cuplikan, ulasan, kru, dan jadwal tayang.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari judul, genre, atau mall..."
            className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white"
          />
          <select
            value={selectedCity}
            onChange={(e) => setSelectedCity(e.target.value)}
            className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white"
          >
            {cities.map((city) => (
              <option key={city} value={city}>
                {city === "ALL" ? "Semua Kota" : city}
              </option>
            ))}
          </select>
        </div>
      </div>

      {loading ? (
        <p className="py-12 text-center text-sm text-slate-400">
          Memuat katalog film...
        </p>
      ) : filteredMovies.length === 0 ? (
        <p className="rounded-xl border border-slate-800 bg-slate-900 py-10 text-center text-sm text-slate-400">
          Film atau bioskop tidak ditemukan.
        </p>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredMovies.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              isFavorite={favorites.includes(movie.id)}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default Movies;
