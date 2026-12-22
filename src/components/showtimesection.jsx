import { useEffect, useState } from "react";

const WATCHLIST_KEY = "cinetix_watchlist";

const HARI_OPTIONS = ["Hari Ini", "Besok", "Weekend Ini"];
const JAM_OPTIONS = ["13:00", "16:00", "17:00", "19:00", "21:15"];

function readWatchlist() {
  try {
    const raw = localStorage.getItem(WATCHLIST_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function ShowtimeSection({ movie }) {
  const movieId = movie?.id;
  const movieTitle = movie?.title || "Film Ini";

  // State Watchlist
  const [isSaved, setIsSaved] = useState(false);

  // State Ajakan Nonton Bareng
  const [hari, setHari] = useState(HARI_OPTIONS[0]);
  const [jam, setJam] = useState(JAM_OPTIONS[2]);
  const [lokasi, setLokasi] = useState("Bioskop terdekat");
  const [catatan, setCatatan] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!movieId) return;
    const list = readWatchlist();
    setIsSaved(list.some((item) => String(item.id) === String(movieId)));
  }, [movieId]);

  const toggleWatchlist = () => {
    if (!movieId) return;
    const list = readWatchlist();

    if (isSaved) {
      const updated = list.filter((item) => String(item.id) !== String(movieId));
      localStorage.setItem(WATCHLIST_KEY, JSON.stringify(updated));
      setIsSaved(false);
    } else {
      const entry = {
        id: movieId,
        title: movieTitle,
        poster_path: movie?.poster_path || null,
        vote_average: movie?.vote_average || 0,
        release_date: movie?.release_date || "",
      };
      localStorage.setItem(WATCHLIST_KEY, JSON.stringify([entry, ...list]));
      setIsSaved(true);
    }
  };

  const linkFilm = window.location.href;
  const pesanAjakan = [
    `Eh, nonton ${movieTitle} bareng yuk!`,
    ``,
    `Waktu: ${hari}, jam ${jam}`,
    `Tempat: ${lokasi.trim() || "Menyusul"}`,
    catatan.trim() ? `Catatan: ${catatan.trim()}` : null,
    ``,
    `Cek detail & trailernya di sini:`,
    linkFilm,
  ]
    .filter((line) => line !== null)
    .join("\n");

  const handleShareWhatsApp = () => {
    const url = `https://wa.me/?text=${encodeURIComponent(pesanAjakan)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleCopyText = async () => {
    try {
      await navigator.clipboard.writeText(pesanAjakan);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className="mx-auto max-w-[1280px] space-y-6 px-4 pt-10 sm:px-6 sm:pt-12">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="space-y-1">
          <h2 className="font-display text-xl font-bold text-[#ffffff] sm:text-2xl">
            Simpan &amp; Ajak Nonton
          </h2>
          <p className="text-xs text-[#b3b3b3] sm:text-sm">
            Simpan ke daftar tonton pribadimu atau langsung kirim ajakan ke
            WhatsApp.
          </p>
        </div>

        <button
          type="button"
          onClick={toggleWatchlist}
          className={`w-full shrink-0 rounded-[4px] border px-5 py-2.5 text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:w-auto ${
            isSaved
              ? "border-[#e50914] bg-[#e50914] text-[#ffffff] hover:bg-[#c10710]"
              : "border-[#2d2d2d] bg-[#161616] text-[#ffffff] hover:border-[#e50914] hover:text-[#e50914]"
          }`}
        >
          {isSaved ? "Tersimpan di Watchlist" : "+ Simpan ke Watchlist"}
        </button>
      </div>

      {/* Kartu Builder Ajakan Nonton Bareng */}
      <div className="grid gap-6 rounded-[12px] border border-[#2d2d2d] bg-[#161616] p-4 sm:rounded-[16px] sm:p-6 lg:grid-cols-[1.2fr_1fr]">
        {/* Form Pilihan */}
        <div className="space-y-4">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#b3b3b3]">
              Pilih Hari
            </p>
            <div className="flex flex-wrap gap-2">
              {HARI_OPTIONS.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setHari(item)}
                  className={`rounded-[4px] border px-3.5 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                    hari === item
                      ? "border-[#e50914] bg-[#e50914] text-[#ffffff]"
                      : "border-[#2d2d2d] bg-[#000000] text-[#b3b3b3] hover:border-[#e50914] hover:text-[#ffffff]"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#b3b3b3]">
              Rencana Jam
            </p>
            <div className="flex flex-wrap gap-2">
              {JAM_OPTIONS.map((waktu) => (
                <button
                  key={waktu}
                  type="button"
                  onClick={() => setJam(waktu)}
                  className={`rounded-[4px] border px-3.5 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                    jam === waktu
                      ? "border-[#e50914] bg-[#e50914] text-[#ffffff]"
                      : "border-[#2d2d2d] bg-[#000000] text-[#b3b3b3] hover:border-[#e50914] hover:text-[#ffffff]"
                  }`}
                >
                  {waktu}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label
                htmlFor="lokasi-nonton"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#b3b3b3]"
              >
                Lokasi / Bioskop
              </label>
              <input
                id="lokasi-nonton"
                type="text"
                value={lokasi}
                onChange={(e) => setLokasi(e.target.value)}
                placeholder="Contoh: CGV Pakuwon Mall"
                className="w-full rounded-[4px] border border-[#2d2d2d] bg-[#000000] px-3.5 py-2 text-sm text-[#ffffff] placeholder-[#808080] outline-none transition-colors focus:border-[#e50914]"
              />
            </div>

            <div>
              <label
                htmlFor="catatan-nonton"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#b3b3b3]"
              >
                Catatan (Opsional)
              </label>
              <input
                id="catatan-nonton"
                type="text"
                value={catatan}
                onChange={(e) => setCatatan(e.target.value)}
                placeholder="Contoh: Ngopi dulu sebelumnya"
                className="w-full rounded-[4px] border border-[#2d2d2d] bg-[#000000] px-3.5 py-2 text-sm text-[#ffffff] placeholder-[#808080] outline-none transition-colors focus:border-[#e50914]"
              />
            </div>
          </div>
        </div>

        {/* Preview Pesan + Tombol Share */}
        <div className="flex flex-col justify-between gap-4 rounded-[12px] border border-[#2d2d2d] bg-[#000000] p-4">
          <div className="space-y-2">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#b3b3b3]">
              Pratinjau Pesan
            </p>
            <p className="whitespace-pre-line text-xs leading-relaxed text-[#e5e5e5] sm:text-sm">
              {pesanAjakan}
            </p>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row">
            <button
              type="button"
              onClick={handleShareWhatsApp}
              className="flex-1 rounded-[4px] bg-[#25D366] px-4 py-2.5 text-center text-sm font-bold text-[#000000] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Kirim ke WhatsApp
            </button>
            <button
              type="button"
              onClick={handleCopyText}
              className="rounded-[4px] border border-[#2d2d2d] bg-[#161616] px-4 py-2.5 text-sm font-semibold text-[#ffffff] transition-colors hover:border-[#e50914] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              {copied ? "Tersalin!" : "Salin Teks"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ShowtimeSection;