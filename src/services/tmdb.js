const BASE = "https://api.themoviedb.org/3";
const IMG = "https://image.tmdb.org/t/p";
const KEY = import.meta.env.VITE_TMDB_API_KEY;

async function get(path, params = {}) {
  if (!KEY || !String(KEY).trim()) {
    throw new Error("API key TMDB belum diisi di file .env (VITE_TMDB_API_KEY)");
  }

  const searchParams = new URLSearchParams({
    api_key: KEY.trim(),
    language: "id-ID",
    ...params,
  });

  let response;
  try {
    response = await fetch(`${BASE}${path}?${searchParams.toString()}`);
  } catch {
    throw new Error(
      "Tidak dapat terhubung ke server TMDB. Periksa koneksi internet Anda."
    );
  }

  if (!response.ok) {
    let message = `Gagal memuat data dari TMDB (status ${response.status}).`;
    if (response.status === 401) {
      message = "API key TMDB tidak valid. Periksa kembali file .env.";
    } else if (response.status === 404) {
      message = "Film tidak ditemukan di TMDB.";
    }
    const error = new Error(message);
    error.status = response.status;
    throw error;
  }

  return response.json();
}

export function getNowPlaying() {
  return get("/movie/now_playing", { region: "ID" });
}

export function getUpcoming() {
  return get("/movie/upcoming", { region: "ID" });
}

export function getGenres() {
  return get("/genre/movie/list");
}

export function getMovieDetail(id) {
  return get(`/movie/${id}`, {
    append_to_response: "videos,credits",
    include_video_language: "id,en",
  });
}

export function posterUrl(path, size = "w500") {
  if (!path) return null;
  return `${IMG}/${size}${path}`;
}

export function backdropUrl(path, size = "original") {
  if (!path) return null;
  return `${IMG}/${size}${path}`;
}

export function pickTrailer(videos) {
  const results = videos?.results;
  if (!Array.isArray(results) || results.length === 0) {
    return null;
  }

  const youtubeTrailers = results.filter(
    (video) => video.site === "YouTube" && video.type === "Trailer"
  );

  if (youtubeTrailers.length === 0) {
    return null;
  }

  const officialTrailer = youtubeTrailers.find((video) => video.official === true);
  return (officialTrailer || youtubeTrailers[0]).key || null;
}
