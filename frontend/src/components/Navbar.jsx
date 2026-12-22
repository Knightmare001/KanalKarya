import { useState } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function navLinkClass({ isActive }) {
  return `min-h-[44px] inline-flex items-center rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
    isActive ? 'bg-blue-700 text-white' : 'text-slate-700 hover:bg-blue-50 hover:text-blue-800'
  }`;
}

export default function Navbar() {
  const { isAuthenticated, user, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const closeMenu = () => setMenuOpen(false);

  const handleLogout = () => {
    logout();
    closeMenu();
    navigate('/', { replace: true });
  };

  return (
    <header className="sticky top-0 z-30 border-b border-blue-100 bg-white/95 backdrop-blur">
      <div className="w-full px-4 sm:px-6 lg:px-10">
        <div className="flex h-16 items-center justify-between gap-4">
          <Link
            to="/"
            onClick={closeMenu}
            className="flex items-center gap-2 whitespace-nowrap text-lg font-bold tracking-tight text-blue-900"
          >
            <span aria-hidden="true" className="inline-block h-2.5 w-2.5 rounded-sm bg-blue-700" />
            KanalKarya
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Navigasi utama" className="hidden items-center gap-1 md:flex">
            {isAuthenticated ? (
              <>
                <NavLink to="/gallery" className={navLinkClass}>
                  Galeri
                </NavLink>
                <NavLink to="/my-posts" className={navLinkClass}>
                  Karya Saya
                </NavLink>
                <NavLink to="/upload" className={navLinkClass}>
                  Unggah Karya
                </NavLink>
                <span className="ml-3 rounded-md bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-900">
                  {user?.username}
                </span>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="ml-1 min-h-[44px] rounded-lg border border-blue-200 px-3.5 py-2 text-sm font-medium text-blue-800 transition-colors hover:bg-blue-50"
                >
                  Keluar
                </button>
              </>
            ) : (
              <>
                <NavLink to="/" end className={navLinkClass}>
                  Beranda
                </NavLink>
                <NavLink to="/gallery" className={navLinkClass}>
                  Galeri
                </NavLink>
                <NavLink to="/login" className={navLinkClass}>
                  Masuk
                </NavLink>
                <NavLink
                  to="/register"
                  className={({ isActive }) =>
                    `ml-1 min-h-[44px] inline-flex items-center rounded-lg border px-4 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? 'border-blue-700 bg-blue-700 text-white'
                        : 'border-blue-700 bg-white text-blue-700 hover:bg-blue-50 hover:text-blue-800'
                    }`
                  }
                >
                  Daftar
                </NavLink>
              </>
            )}
          </nav>

          {/* Mobile Toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-label="Buka atau tutup menu navigasi"
            className="min-h-[44px] rounded-lg border border-blue-200 px-3.5 text-sm font-medium text-blue-800 transition-colors hover:bg-blue-50 md:hidden"
          >
            {menuOpen ? 'Tutup' : 'Menu'}
          </button>
        </div>

        {/* Mobile Navigation */}
        {menuOpen && (
          <nav aria-label="Navigasi mobile" className="flex flex-col gap-1 border-t border-blue-100 py-3 md:hidden">
            {isAuthenticated ? (
              <>
                <NavLink to="/gallery" className={navLinkClass} onClick={closeMenu}>
                  Galeri
                </NavLink>
                <NavLink to="/my-posts" className={navLinkClass} onClick={closeMenu}>
                  Karya Saya
                </NavLink>
                <NavLink to="/upload" className={navLinkClass} onClick={closeMenu}>
                  Unggah Karya
                </NavLink>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="min-h-[44px] rounded-lg border border-blue-200 px-3.5 py-2 text-left text-sm font-medium text-blue-800 transition-colors hover:bg-blue-50"
                >
                  Keluar ({user?.username})
                </button>
              </>
            ) : (
              <>
                <NavLink to="/" end className={navLinkClass} onClick={closeMenu}>
                  Beranda
                </NavLink>
                <NavLink to="/gallery" className={navLinkClass} onClick={closeMenu}>
                  Galeri
                </NavLink>
                <NavLink to="/login" className={navLinkClass} onClick={closeMenu}>
                  Masuk
                </NavLink>
                <NavLink to="/register" className={navLinkClass} onClick={closeMenu}>
                  Daftar
                </NavLink>
              </>
            )}
          </nav>
        )}
      </div>
    </header>
  );
}
