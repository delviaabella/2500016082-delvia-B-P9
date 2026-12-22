import { Outlet } from "react-router-dom";
import Navbar from "../components/navbar";
import Footer from "../components/footer"; // Hapus baris ini jika belum punya Footer

function MainLayout() {
  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden bg-[#000000] text-[#ffffff]">
      {/* Header / Navbar selalu di atas */}
      <Navbar />

      {/* Area isi halaman yang berubah-ubah sesuai route */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer selalu menempel di bawah */}
      <Footer />
    </div>
  );
}

export default MainLayout;