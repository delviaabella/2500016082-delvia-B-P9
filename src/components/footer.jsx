import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="border-t border-[#2d2d2d] bg-[#000000] py-10">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-6 px-4 sm:px-6">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-2">
            <Link
              to="/"
              className="inline-block rounded-[4px] text-lg font-black tracking-wider text-[#e50914] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              CINETIX
            </Link>
            <p className="text-[14px] text-[#b3b3b3]">
              &copy; {new Date().getFullYear()} Cinetix. Informasi film yang sedang dan akan tayang di bioskop.
            </p>
          </div>

          <nav aria-label="Navigasi Footer" className="flex flex-wrap items-center gap-6">
            <Link
              to="/"
              className="rounded-[4px] text-[14px] text-[#b3b3b3] transition-colors hover:text-[#ffffff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Home
            </Link>
            <Link
              to="/film"
              className="rounded-[4px] text-[14px] text-[#b3b3b3] transition-colors hover:text-[#ffffff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Film
            </Link>
            <Link
              to="/tentang"
              className="rounded-[4px] text-[14px] text-[#b3b3b3] transition-colors hover:text-[#ffffff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Tentang
            </Link>
          </nav>
        </div>

        <div className="space-y-1 border-t border-[#2d2d2d] pt-6 text-xs text-[#808080]">
          <p>Data dan gambar didukung oleh TMDB untuk keperluan tugas praktikum.</p>
          <p>
            Produk ini menggunakan API TMDB tetapi tidak didukung atau
            disertifikasi oleh TMDB.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
