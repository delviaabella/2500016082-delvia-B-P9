function About() {
  return (
    <div className="mx-auto max-w-[1280px] space-y-12 px-4 py-12 sm:px-6">
      <section className="space-y-4">
        <span className="inline-block rounded-[4px] bg-[#e50914] px-3 py-1 text-xs font-bold uppercase tracking-widest text-[#ffffff]">
          Tentang Cinetix
        </span>
        <h1 className="text-3xl font-bold text-[#ffffff] sm:text-5xl">
          Informasi Website &amp; Pembuat
        </h1>
        <p className="max-w-3xl text-base leading-relaxed text-[#b3b3b3]">
          <strong className="text-[#ffffff]">Cinetix</strong> adalah website
          katalog informasi film yang sedang tayang dan segera tayang di
          bioskop. Aplikasi ini dirancang untuk membantu pengguna menelusuri
          daftar film, mencari judul, menyaring berdasarkan genre maupun status
          penayangan, menonton cuplikan trailer, serta membaca detail lengkap
          setiap film.
        </p>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <article className="bg-feature-card rounded-[16px] p-6">
          <h2 className="text-[24px] font-black text-[#ffffff]">
            Fitur &amp; Teknologi
          </h2>
          <ul className="mt-4 space-y-2.5 text-base text-[#b3b3b3]">
            <li>• Teknologi: React, React Router, Tailwind CSS, dan TMDB API.</li>
            <li>• Routing multi-halaman dengan Layout terpadu dan Outlet.</li>
            <li>• Pencarian judul film, filter genre, dan filter status tayang.</li>
            <li>• Pemutar trailer YouTube di dalam modal yang aman dan responsif.</li>
            <li>• Cadangan data offline otomatis bila koneksi API terganggu.</li>
          </ul>
        </article>

        <article className="bg-feature-card rounded-[16px] p-6">
          <h2 className="text-[24px] font-black text-[#ffffff]">
            Identitas Pembuat
          </h2>
          <dl className="mt-4 space-y-2 text-base text-[#b3b3b3]">
            <div>
              <dt className="inline font-bold text-[#ffffff]">Nama: </dt>
              <dd className="inline">Delvia Thianica Bella</dd>
            </div>
            <div>
              <dt className="inline font-bold text-[#ffffff]">NIM: </dt>
              <dd className="inline">2500016082</dd>
            </div>
            <div>
              <dt className="inline font-bold text-[#ffffff]">Program Studi: </dt>
              <dd className="inline">Sistem Informasi</dd>
            </div>
            <div>
              <dt className="inline font-bold text-[#ffffff]">Fakultas: </dt>
              <dd className="inline">Sains &amp; Teknologi Terapan</dd>
            </div>
            <div>
              <dt className="inline font-bold text-[#ffffff]">Universitas: </dt>
              <dd className="inline">Universitas Ahmad Dahlan</dd>
            </div>
            <div>
              <dt className="inline font-bold text-[#ffffff]">Semester: </dt>
              <dd className="inline">3</dd>
            </div>
          </dl>
        </article>
      </section>

      <section className="space-y-2 rounded-[16px] border border-[#2d2d2d] bg-[#161616] p-6">
        <h2 className="text-lg font-bold text-[#ffffff]">
          Atribusi Sumber Data &amp; Media
        </h2>
        <p className="text-sm leading-relaxed text-[#b3b3b3]">
          Produk ini menggunakan API TMDB tetapi tidak didukung atau
          disertifikasi oleh TMDB. Poster, backdrop, dan data film berasal dari
          TMDB, sedangkan cuplikan trailer disematkan dari YouTube. Gaya
          antarmuka terinspirasi dari referensi desain antarmuka layanan
          streaming untuk keperluan tugas praktikum Teknologi Web.
        </p>
      </section>
    </div>
  );
}

export default About;
