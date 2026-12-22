import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function navLinkClass({ isActive }) {
  return `min-h-[44px] inline-flex items-center rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
    isActive
      ? 'bg-blue-700 text-white'
      : 'text-slate-700 hover:bg-blue-50 hover:text-blue-800'
  }`;
}

export default function Navbar() {
  const { isAuthenticated, user, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    navigate('/login', { replace: true });
  };

  return (
    <header className="sticky top-0 z-30 border-b border-blue-100 bg-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex h-16 items-center justify-between gap-4">
          <Link
            to={isAuthenticated ? '/' : '/login'}
            className="flex items-center gap-2 text-lg font-bold tracking-tight text-blue-900 whitespace-nowrap"
          >
            <span
              aria-hidden="true"
              className="inline-block h-2.5 w-2.5 rounded-sm bg-blue-700"
            />
            Galeri Karya
          </Link>

          <nav
            aria-label="Navigasi utama"
            className="hidden items-center gap-1 md:flex"
          >
            {isAuthenticated ? (
              <>
                <NavLink to="/" end className={navLinkClass}>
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
                <NavLink to="/login" className={navLinkClass}>
                  Masuk
                </NavLink>
                <Link
                  to="/register"
                  className="ml-1 min-h-[44px] inline-flex items-center rounded-lg bg-blue-700 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-800"
                >
                  Daftar
                </Link>
              </>
            )}
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-label="Buka atau tutup menu navigasi"
            className="min-h-[44px] rounded-lg border border-blue-200 px-3.5 text-sm font-medium text-blue-800 hover:bg-blue-50 md:hidden"
          >
            {menuOpen ? 'Tutup' : 'Menu'}
          </button>
        </div>

        {menuOpen && (
          <nav
            aria-label="Navigasi mobile"
            className="flex flex-col gap-1 border-t border-blue-100 py-3 md:hidden"
          >
            {isAuthenticated ? (
              <>
                <NavLink
                  to="/"
                  end
                  className={navLinkClass}
                  onClick={() => setMenuOpen(false)}
                >
                  Galeri
                </NavLink>
                <NavLink
                  to="/my-posts"
                  className={navLinkClass}
                  onClick={() => setMenuOpen(false)}
                >
                  Karya Saya
                </NavLink>
                <NavLink
                  to="/upload"
                  className={navLinkClass}
                  onClick={() => setMenuOpen(false)}
                >
                  Unggah Karya
                </NavLink>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="min-h-[44px] rounded-lg border border-blue-200 px-3.5 py-2 text-left text-sm font-medium text-blue-800 hover:bg-blue-50"
                >
                  Keluar ({user?.username})
                </button>
              </>
            ) : (
              <>
                <NavLink
                  to="/login"
                  className={navLinkClass}
                  onClick={() => setMenuOpen(false)}
                >
                  Masuk
                </NavLink>
                <NavLink
                  to="/register"
                  className={navLinkClass}
                  onClick={() => setMenuOpen(false)}
                >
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
