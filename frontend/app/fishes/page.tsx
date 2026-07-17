'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Navbar from '../../components/shared/navbar';
import Footer from '../../components/shared/footer';
import { useFishes } from '../../hooks/useFishes';
import { ListSkeleton } from '../../components/shared/skeleton';
import { Search, Anchor, Award } from 'lucide-react';

export default function FishesDirectory() {
  const { fishes, loading, error } = useFishes();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedWaterType, setSelectedWaterType] = useState<string>('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('all');

  const getDifficultyIndo = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'Mudah';
      case 'Medium': return 'Sedang';
      case 'Hard': return 'Sulit';
      case 'Expert': return 'Sangat Sulit';
      default: return difficulty;
    }
  };

  const getWaterTypeIndo = (water: string) => {
    switch (water) {
      case 'Freshwater': return 'Air Tawar';
      case 'Saltwater': return 'Air Laut';
      case 'Brackish': return 'Air Payau';
      default: return water;
    }
  };

  const filteredFishes = fishes.filter((fish) => {
    const matchesSearch = fish.Name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          fish.ScientificName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesWater = selectedWaterType === 'all' || fish.WaterType === selectedWaterType;
    const matchesDifficulty = selectedDifficulty === 'all' || fish.Difficulty === selectedDifficulty;
    
    return matchesSearch && matchesWater && matchesDifficulty;
  });

  return (
    <div className="min-h-screen bg-[#000000] text-white flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-[#222222] pb-8 mb-10">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-white flex items-center gap-2">
              <Anchor className="h-7 w-7 text-[#ffd700]" />
              Ensiklopedia Ikan
            </h1>
            <p className="text-gray-400 text-sm mt-1.5">
              Jelajahi data biologi, habitat, telemetri aktivitas, dan umpan rekomendasi spesies ikan di Malang.
            </p>
          </div>
        </div>

        {/* Search & Filter Bar */}
        <div className="bg-[#111111] border border-[#333333] rounded-lg p-4 mb-8 flex flex-col md:flex-row gap-4 items-center">
          <div className="relative w-full md:flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-gray-500" />
            <input
              type="text"
              placeholder="Cari nama ikan atau nama ilmiah..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-[#1a1a1a] border border-[#333333] focus:border-[#ffd700] rounded text-sm text-white focus:outline-none transition-colors"
            />
          </div>

          <div className="flex flex-wrap gap-3 w-full md:w-auto">
            {/* Water Type Filter */}
            <select
              value={selectedWaterType}
              onChange={(e) => setSelectedWaterType(e.target.value)}
              className="bg-[#1a1a1a] border border-[#333333] focus:border-[#ffd700] text-sm text-gray-300 py-2 px-3 rounded focus:outline-none cursor-pointer"
            >
              <option value="all">Semua Jenis Air</option>
              <option value="Freshwater">Air Tawar</option>
              <option value="Saltwater">Air Laut</option>
              <option value="Brackish">Air Payau</option>
            </select>

            {/* Difficulty Filter */}
            <select
              value={selectedDifficulty}
              onChange={(e) => setSelectedDifficulty(e.target.value)}
              className="bg-[#1a1a1a] border border-[#333333] focus:border-[#ffd700] text-sm text-gray-300 py-2 px-3 rounded focus:outline-none cursor-pointer"
            >
              <option value="all">Semua Kesulitan</option>
              <option value="Easy">Mudah</option>
              <option value="Medium">Sedang</option>
              <option value="Hard">Sulit</option>
              <option value="Expert">Sangat Sulit</option>
            </select>
          </div>
        </div>

        {/* Results Grid */}
        {loading ? (
          <ListSkeleton />
        ) : error ? (
          <div className="premium-card p-12 text-center text-red-500">{error}</div>
        ) : filteredFishes.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredFishes.map((fish) => (
              <div 
                key={fish.ID} 
                className="premium-card flex flex-col justify-between overflow-hidden group hover:border-[#ffd700]/30 transition-all duration-300"
              >
                {/* Image */}
                <div className="h-48 w-full overflow-hidden relative border-b border-[#222222]">
                  <img
                    src={fish.ImageURL}
                    alt={fish.Name}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 right-3 bg-[#000000]/85 border border-[#333333] rounded px-2 py-0.5 text-[10px] font-semibold text-white">
                    {getWaterTypeIndo(fish.WaterType)}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div className="flex flex-col gap-2">
                    <span className="text-xs text-gray-500 font-mono italic">{fish.ScientificName}</span>
                    <h3 className="text-lg font-bold text-white group-hover:text-[#ffd700] transition-colors duration-200">
                      {fish.Name}
                    </h3>
                    <p className="text-gray-400 text-xs leading-relaxed line-clamp-3 mt-1">
                      {fish.Description || 'Spesies ikan yang populer di perairan Malang.'}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#222222] flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-xs text-gray-400">
                      <Award className="h-4 w-4 text-[#ffd700]" />
                      <span>{getDifficultyIndo(fish.Difficulty || 'Easy')}</span>
                    </div>
                    <Link 
                      href={`/fishes/${fish.Slug}`}
                      className="text-xs font-semibold text-[#ffd700] flex items-center gap-0.5 group-hover:translate-x-1 transition-transform duration-200 cursor-pointer"
                    >
                      Lihat Detail &rarr;
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="premium-card p-12 text-center flex flex-col items-center justify-center gap-4">
            <Anchor className="h-10 w-10 text-gray-600 animate-pulse" />
            <div>
              <h3 className="text-lg font-bold text-white">Spesies Ikan Tidak Ditemukan</h3>
              <p className="text-gray-500 text-sm mt-1">Coba ubah kata kunci pencarian atau filter Anda.</p>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
