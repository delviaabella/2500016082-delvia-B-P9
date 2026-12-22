import { useEffect } from "react";

function TrailerModal({ videoKey, judul, onClose }) {
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Trailer ${judul}`}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[960px] overflow-hidden rounded-[16px] border border-[#2d2d2d] bg-[#000000]"
      >
        <div className="flex items-center justify-between gap-4 border-b border-[#2d2d2d] px-5 py-3.5">
          <h2 className="truncate text-base font-bold text-[#ffffff]">
            Trailer &mdash; {judul}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup modal trailer"
            className="rounded-[4px] bg-[#2d2d2d] px-3 py-1 text-sm font-bold text-[#ffffff] transition-colors hover:bg-[#e50914] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            ✕
          </button>
        </div>

        <div className="aspect-video w-full bg-[#000000]">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${videoKey}?autoplay=1&rel=0`}
            title={`Trailer ${judul}`}
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
            className="h-full w-full"
          />
        </div>

        <div className="flex items-center justify-between border-t border-[#2d2d2d] px-5 py-2.5 text-xs text-[#b3b3b3]">
          <span>Jika video tidak dapat diputar di modal, buka langsung di YouTube.</span>
          <a
            href={`https://www.youtube.com/watch?v=${videoKey}`}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 rounded-[4px] font-medium text-[#ffffff] underline decoration-[#e50914] underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Buka di YouTube
          </a>
        </div>
      </div>
    </div>
  );
}

export default TrailerModal;
