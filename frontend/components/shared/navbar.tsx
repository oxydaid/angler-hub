'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ShieldAlert, User, Anchor, Compass } from 'lucide-react';

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { href: '/fishes', label: 'Ensiklopedia Ikan' },
    { href: '/baits', label: 'Umpan' },
    { href: '/spots', label: 'Spot Mancing' },
  ];

  const isActive = (path: string) => pathname === path || pathname.startsWith(`${path}/`);

  return (
    <nav className="sticky top-0 z-[100] w-full border-b border-[#333333] bg-[#000000]/85 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#ffd700] bg-[#1a1a1a] shadow-[0_0_10px_rgba(255,215,0,0.15)] transition-transform group-hover:scale-105 duration-300">
                <Anchor className="h-5 w-5 text-[#ffd700]" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white group-hover:text-[#ffd700] transition-colors duration-300">
                ANGLER<span className="text-[#ffd700]">HUB</span>
                <span className="text-xs block font-normal text-gray-400 -mt-1 tracking-widest">MALANG</span>
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="flex items-center gap-6">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-medium transition-colors duration-200 cursor-pointer ${
                    isActive(link.href)
                      ? 'text-[#ffd700] border-b-2 border-[#ffd700] pb-1'
                      : 'text-gray-300 hover:text-[#ffd700]'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* User Controls */}
          <div className="hidden md:flex items-center gap-4">
            <Link
              href="/admin"
              className="flex items-center gap-1.5 rounded-md px-3.5 py-1.5 text-xs font-semibold text-[#ffd700] border border-[#ffd700]/30 hover:border-[#ffd700] bg-[#1a1a1a]/50 hover:bg-[#1a1a1a] transition-all duration-300 cursor-pointer"
            >
              <ShieldAlert className="h-3.5 w-3.5" />
              Area Admin
            </Link>
            <Link
              href="/profile"
              className="flex items-center gap-1.5 rounded-md bg-gradient-to-r from-[#ffd700] to-[#c9a84c] px-3.5 py-1.5 text-xs font-semibold text-black hover:brightness-105 hover:-translate-y-[1px] active:translate-y-0 shadow-[0_0_12px_rgba(255,215,0,0.2)] transition-all duration-200 cursor-pointer"
            >
              <User className="h-3.5 w-3.5" />
              Profil Saya
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center rounded-md p-2 text-gray-400 hover:bg-[#1a1a1a] hover:text-[#ffd700] focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden border-t border-[#333333] bg-[#000000]">
          <div className="space-y-1 px-2 pb-3 pt-2">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`block rounded-md px-3 py-2 text-base font-medium ${
                  isActive(link.href)
                    ? 'bg-[#1a1a1a] text-[#ffd700]'
                    : 'text-gray-300 hover:bg-[#1a1a1a] hover:text-[#ffd700]'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="border-t border-[#333333] my-2 pt-2 flex flex-col gap-2 px-3">
              <Link
                href="/admin"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center gap-2 rounded-md border border-[#ffd700]/30 py-2 text-sm font-semibold text-[#ffd700] bg-[#1a1a1a]"
              >
                <ShieldAlert className="h-4 w-4" />
                Area Admin
              </Link>
              <Link
                href="/profile"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center gap-2 rounded-md bg-gradient-to-r from-[#ffd700] to-[#c9a84c] py-2 text-sm font-semibold text-black"
              >
                <User className="h-4 w-4" />
                Profil Saya
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
