import { Outlet } from "react-router-dom";
import Footer from "./footer";
import Navbar from "./navbar";
import ScrollToTop from "./ScrollToTop";

function Layout() {
  return (
    <div className="flex min-h-screen flex-col bg-[#000000] text-[#ffffff]">
      <ScrollToTop />
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default Layout;
