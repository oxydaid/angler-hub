import React from 'react';
import Link from 'next/link';
import { Anchor, Mail, MapPin, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="w-full border-t border-[#333333] bg-[#000000] text-gray-400 py-12 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Logo & Description */}
          <div className="flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#ffd700] bg-[#1a1a1a] shadow-[0_0_10px_rgba(255,215,0,0.15)]">
                <Anchor className="h-5 w-5 text-[#ffd700]" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                ANGLER<span className="text-[#ffd700]">HUB</span>
              </span>
            </Link>
            <p className="text-sm text-gray-500 max-w-xs leading-relaxed">
              Platform informasi terkemuka untuk mengetahui spesies ikan, pemetaan spot liar, keampuhan umpan, dan ekosistem pemancing di Malang Raya.
            </p>
          </div>

          {/* Quick Directory Links */}
          <div className="flex flex-col gap-3">
            <h4 className="text-white font-semibold text-sm tracking-wider uppercase">Direktori</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/fishes" className="hover:text-[#ffd700] transition-colors duration-200 cursor-pointer">Ensiklopedia Ikan</Link>
              </li>
              <li>
                <Link href="/baits" className="hover:text-[#ffd700] transition-colors duration-200 cursor-pointer">Panduan Umpan</Link>
              </li>
              <li>
                <Link href="/spots" className="hover:text-[#ffd700] transition-colors duration-200 cursor-pointer">Daftar Spot Mancing</Link>
              </li>
            </ul>
          </div>

          {/* Legal and Support */}
          <div className="flex flex-col gap-3">
            <h4 className="text-white font-semibold text-sm tracking-wider uppercase">Dukungan</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/privacy" className="hover:text-[#ffd700] transition-colors duration-200 cursor-pointer">Kebijakan Privasi</Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-[#ffd700] transition-colors duration-200 cursor-pointer">Syarat Ketentuan</Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#ffd700] transition-colors duration-200 cursor-pointer">Hubungi Layanan</Link>
              </li>
              <li>
                <Link href="/sitemap.xml" className="hover:text-[#ffd700] transition-colors duration-200 cursor-pointer">Peta Situs</Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="flex flex-col gap-3">
            <h4 className="text-white font-semibold text-sm tracking-wider uppercase">Hubungi Kami</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[#ffd700] shrink-0" />
                <span>Malang, Jawa Timur, Indonesia</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-[#ffd700] shrink-0" />
                <span>+62 812-3456-7890</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-[#ffd700] shrink-0" />
                <span>support@anglerhub.my.id</span>
              </li>
            </ul>
            <div className="flex items-center gap-4 mt-2">
              <a href="#" className="h-8 w-8 rounded-md bg-[#1a1a1a] hover:bg-[#262626] border border-[#333333] flex items-center justify-center text-white hover:text-[#ffd700] transition-colors duration-200">
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051C.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
              </a>
              <a href="#" className="h-8 w-8 rounded-md bg-[#1a1a1a] hover:bg-[#262626] border border-[#333333] flex items-center justify-center text-white hover:text-[#ffd700] transition-colors duration-200">
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                  <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.85z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-[#333333] pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-600 gap-4">
          <p>&copy; 2026 AnglerHub Malang. Hak Cipta Dilindungi. Ekosistem Premium Mancing Malang.</p>
          <div className="flex items-center gap-4">
            <span className="text-gray-500">Desain: Tema FinTech Plataforma Financeira</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
