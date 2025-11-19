import React, { useState } from "react";
import Logo from "../assets/logo.png";
import DropdownMenu from "./DropdownMenu";
function Layout({ children }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* HEADER */}
      <header className="sticky top-0 z-50 bg-gradient-to-r from-red-600 via-red-700 to-red-700 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-2">
            {/* Logo Section */}
            <div className="flex items-center gap-3">
              <div className="bg-white/20 backdrop-blur-lg p-3 rounded-xl">
                <img src={Logo} alt="Logo" className="w-10 h-15" />
              </div>
              <div>
                <h1 className="text-xl sm:text-2xl font-bold">
                  {process.env.REACT_APP_NAMA_PESERTA || 'Nama Peserta'}
                </h1>
                <p className="text-xs text-purple-100">SMK Telkom Makassar</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-6">
              <a
                href="/"
                className="px-4 py-2 rounded-lg bg-white/20 backdrop-blur-lg hover:bg-white/30 transition-all font-medium"
              >
                Data Siswa
              </a>
              <a
                href="#"
                className="px-4 py-2 rounded-lg hover:bg-white/20 backdrop-blur-lg transition-all font-medium"
              >
                Upload
              </a>
              <a
                href="#"
                className="px-4 py-2 rounded-lg hover:bg-white/20 backdrop-blur-lg transition-all font-medium"
              >
                import data
              </a>
              <a
                href="#"
                className="px-4 py-2 rounded-lg hover:bg-white/20 backdrop-blur-lg transition-all font-medium"
              >
                Login
              </a>
              <a
                href="#"
                className="px-4 py-2 rounded-lg hover:bg-white/20 backdrop-blur-lg transition-all font-medium"
              >
                Chat
              </a>
              <div className="text-black">
                <DropdownMenu
                  label="UUK"
                  items={[
                    { href: "/uuk/ganjil", label: "Ganjil" },
                    { href: "/uuk/genap", label: "Genap" },
                  ]}
                />
              </div>
            </nav>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden flex flex-col gap-1.5 p-2"
            >
              <span
                className={`w-6 h-0.5 bg-white transition-all ${
                  isMenuOpen ? "rotate-45 translate-y-2" : ""
                }`}
              ></span>
              <span
                className={`w-6 h-0.5 bg-white transition-all ${
                  isMenuOpen ? "opacity-0" : ""
                }`}
              ></span>
              <span
                className={`w-6 h-0.5 bg-white transition-all ${
                  isMenuOpen ? "-rotate-45 -translate-y-2" : ""
                }`}
              ></span>
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <nav className="md:hidden pb-4 space-y-2">
              <a
                href="/"
                className="block px-4 py-2 rounded-lg bg-white/20 backdrop-blur-lg hover:bg-white/30 transition-all text-white font-medium"
              >
                Beranda
              </a>
              <a
                href="/tentang"
                className="block px-4 py-2 rounded-lg hover:bg-white/20 backdrop-blur-lg transition-all text-white font-medium"
              >
                Tentang
              </a>
              <a
                href="/jurusan"
                className="block px-4 py-2 rounded-lg hover:bg-white/20 backdrop-blur-lg transition-all text-white font-medium"
              >
                Jurusan
              </a>
              <a
                href="/galeri"
                className="block px-4 py-2 rounded-lg hover:bg-white/20 backdrop-blur-lg transition-all text-white font-medium"
              >
                Galeri
              </a>
              <a
                href="/kontak"
                className="block px-4 py-2 rounded-lg hover:bg-white/20 backdrop-blur-lg transition-all text-white font-medium"
              >
                Kontak
              </a>
            </nav>
          )}
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>

      {/* FOOTER */}
      <footer className="bg-gray-600 text-white mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Footer Bottom */}
          <div className="border-t border-white/10 py-4 text-center">
            <p className="text-blue-200 text-sm mb-1">
              © 2025 SMK Telkom Makassar. All Rights Reserved.
            </p>
            <p className="text-blue-300 text-xs">Made with by labstelk-fasil</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Layout;
