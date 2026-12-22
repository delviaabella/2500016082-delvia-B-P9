import { Link, NavLink } from "react-router-dom";

function Navbar() {
  const navLinkClass = ({ isActive }) =>
    `px-2 py-1 text-[11px] font-semibold whitespace-nowrap transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-[4px] sm:px-3 sm:py-1.5 sm:text-sm ${
      isActive
        ? "bg-[#e50914] text-[#ffffff]"
        : "text-[#e5e5e5] hover:text-[#e50914]"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-[#2d2d2d] bg-[#000000]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-[1280px] items-center justify-between gap-2 px-3 sm:h-16 sm:gap-3 sm:px-6">
        <Link
          to="/"
          className="font-display shrink-0 rounded-[4px] text-lg tracking-wider text-[#e50914] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:text-3xl lg:text-4xl"
        >
          CINETIX
        </Link>

        <nav
          className="flex items-center gap-0.5 sm:gap-3"
          aria-label="Navigasi Utama"
        >
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to="/film" className={navLinkClass}>
            Film
          </NavLink>
          <NavLink to="/watchlist" className={navLinkClass}>
            Watchlist
          </NavLink>
          <NavLink to="/tentang" className={navLinkClass}>
            Tentang
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;