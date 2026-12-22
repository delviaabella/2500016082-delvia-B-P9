import { Link } from "react-router-dom";

function NotFound() {
  return (
    <section className="mx-auto flex max-w-[1280px] flex-col items-center justify-center px-4 py-24 text-center sm:px-6">
      <p className="text-[88px] font-black leading-none text-[#e50914] sm:text-[100px]">
        404
      </p>
      <h1 className="mt-4 text-2xl font-bold text-[#ffffff] sm:text-3xl">
        Halaman tidak ditemukan
      </h1>
      <p className="mt-2 max-w-md text-base text-[#b3b3b3]">
        Maaf, halaman yang Anda tuju tidak tersedia atau alamat URL yang
        dimasukkan salah.
      </p>
      <Link
        to="/"
        className="mt-8 rounded-[4px] bg-[#e50914] px-6 py-3 text-base font-bold text-[#ffffff] transition-colors hover:bg-[#c10710] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        Kembali ke Beranda
      </Link>
    </section>
  );
}

export default NotFound;
