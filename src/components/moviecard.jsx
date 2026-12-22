import { useState } from "react";
import { Link } from "react-router-dom";
import { posterUrl } from "../services/tmdb";
import { formatTanggal } from "../utils/format";

function MovieCard({ film, genreMap = {} }) {
  const [imgError, setImgError] = useState(false);

  const imageSrc = posterUrl(film.poster_path);
  const showPlaceholder = !imageSrc || imgError;

  const genreNames = (
    film.genre_ids?.map((id) => genreMap[id]).filter(Boolean) ||
    film.genres?.map((g) => g.name) ||
    []
  ).slice(0, 2);

  return (
    <Link
      to={`/film/${film.id}`}
      className="group block rounded-[16px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
    >
      <article className="flex h-full flex-col">
        <div className="aspect-[2/3] w-full overflow-hidden rounded-[16px] border border-[#2d2d2d] motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-105">
          {showPlaceholder ? (
            <div className="bg-feature-card flex h-full w-full flex-col items-center justify-center p-6 text-center">
              <span className="mb-2 text-xs font-bold uppercase tracking-widest text-[#b3b3b3]">
                CINETIX
              </span>
              <h3 className="text-lg font-bold leading-snug text-[#ffffff]">
                {film.title}
              </h3>
            </div>
          ) : (
            <img
              src={imageSrc}
              alt={`Poster ${film.title}`}
              loading="lazy"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover"
            />
          )}
        </div>

        <div className="mt-3 space-y-1.5">
          <h3 className="line-clamp-1 text-base font-bold text-[#ffffff]">
            {film.title}
          </h3>

          <p className="line-clamp-1 text-sm text-[#b3b3b3]">
            {genreNames.length > 0 ? genreNames.join(", ") : "Film Bioskop"}
          </p>

          <p className="text-xs text-[#808080]">
            {formatTanggal(film.release_date)}
          </p>

          {film.status && (
            <div className="pt-0.5">
              <span
                className={`inline-block rounded-[4px] px-2 py-0.5 text-xs font-medium ${
                  film.status === "Sedang Tayang"
                    ? "bg-[#e50914] text-[#ffffff]"
                    : "bg-[#2d2d2d] text-[#b3b3b3]"
                }`}
              >
                {film.status}
              </span>
            </div>
          )}
        </div>
      </article>
    </Link>
  );
}

export default MovieCard;
