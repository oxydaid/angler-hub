'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Navbar from '../../components/shared/navbar';
import Footer from '../../components/shared/footer';
import { useBaits } from '../../hooks/useBaits';
import { ListSkeleton } from '../../components/shared/skeleton';
import { Search, Flame, CircleDot } from 'lucide-react';

export default function BaitsDirectory() {
  const { baits, loading, error } = useBaits();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<string>('all');

  const getBaitTypeIndo = (type: string) => {
    switch (type) {
      case 'Live': return 'Umpan Alami';
      case 'Artificial': return 'Umpan Tiruan / Lure';
      case 'Groundbait': return 'Umpan Racikan';
      default: return type;
    }
  };

  const filteredBaits = baits.filter((bait) => {
    const matchesSearch = bait.Name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          bait.Type.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = selectedType === 'all' || bait.Type === selectedType;
    return matchesSearch && matchesType;
  });

  return (
    <div className="min-h-screen bg-[#000000] text-white flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-[#222222] pb-8 mb-10">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-white flex items-center gap-2">
              <Flame className="h-7 w-7 text-[#ffd700]" />
              Panduan & Direktori Umpan
            </h1>
            <p className="text-gray-400 text-sm mt-1.5">
              Temukan informasi umpan hidup, umpan tiruan (lure), dan racikan beserta panduan pemasangan kail.
            </p>
          </div>
        </div>

        {/* Search & Filter Bar */}
        <div className="bg-[#111111] border border-[#333333] rounded-lg p-4 mb-8 flex flex-col md:flex-row gap-4 items-center">
          <div className="relative w-full md:flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-gray-500" />
            <input
              type="text"
              placeholder="Cari nama umpan..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-[#1a1a1a] border border-[#333333] focus:border-[#ffd700] rounded text-sm text-white focus:outline-none transition-colors"
            />
          </div>

          <div className="w-full md:w-auto">
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="bg-[#1a1a1a] border border-[#333333] focus:border-[#ffd700] text-sm text-gray-300 py-2 px-3 rounded focus:outline-none cursor-pointer w-full md:w-auto"
            >
              <option value="all">Semua Tipe Umpan</option>
              <option value="Live">Umpan Alami</option>
              <option value="Artificial">Umpan Buatan (Lure)</option>
              <option value="Groundbait">Racikan / Pelet</option>
            </select>
          </div>
        </div>

        {/* Results Grid */}
        {loading ? (
          <ListSkeleton />
        ) : error ? (
          <div className="premium-card p-12 text-center text-red-500">{error}</div>
        ) : filteredBaits.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredBaits.map((bait) => (
              <div 
                key={bait.ID} 
                className="premium-card flex flex-col justify-between overflow-hidden group hover:border-[#ffd700]/30 transition-all duration-300"
              >
                {/* Image */}
                <div className="h-48 w-full overflow-hidden relative border-b border-[#222222]">
                  <img
                    src={bait.ImageURL}
                    alt={bait.Name}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div className="flex flex-col gap-2">
                    <h3 className="text-lg font-bold text-white group-hover:text-[#ffd700] transition-colors duration-200">
                      {bait.Name}
                    </h3>
                    <p className="text-gray-400 text-xs leading-relaxed line-clamp-3 mt-1">
                      {bait.Description || 'Jenis umpan memancing yang umum digunakan di perairan Malang.'}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#222222] flex items-center justify-between">
                    <div className="flex items-center gap-1 text-xs text-[#ffd700]">
                      <CircleDot className="h-3.5 w-3.5" />
                      <span>{getBaitTypeIndo(bait.Type)}</span>
                    </div>
                    <Link 
                      href={`/baits/${bait.Slug}`}
                      className="text-xs font-semibold text-[#ffd700] flex items-center gap-0.5 group-hover:translate-x-1 transition-transform duration-200 cursor-pointer"
                    >
                      Lihat Cara Pakai &rarr;
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="premium-card p-12 text-center flex flex-col items-center justify-center gap-4">
            <Flame className="h-10 w-10 text-gray-600 animate-pulse" />
            <div>
              <h3 className="text-lg font-bold text-white">Umpan Tidak Ditemukan</h3>
              <p className="text-gray-500 text-sm mt-1">Coba ubah kata kunci atau jenis filter Anda.</p>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
