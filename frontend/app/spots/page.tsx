'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import Navbar from '../../components/shared/navbar';
import Footer from '../../components/shared/footer';
import { useSpots } from '../../hooks/useSpots';
import { ListSkeleton } from '../../components/shared/skeleton';
import { Search, MapPin, Compass, Star, Navigation } from 'lucide-react';

const SpotMap = dynamic(() => import('../../components/features/SpotMap'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-80 bg-[#111111] border border-[#333333] rounded-lg flex items-center justify-center">
      <div className="flex flex-col items-center gap-3">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#ffd700] border-t-transparent"></div>
        <span className="text-xs text-gray-500 font-medium">Memuat Peta Interaktif...</span>
      </div>
    </div>
  ),
});

export default function SpotsDirectory() {
  const { spots, loading, error, refetch } = useSpots();
  const [searchQuery, setSearchQuery] = useState('');
  const [feeFilter, setFeeFilter] = useState('all'); // all, free, paid
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  // Initial fetch with large limit for client-side map & filter
  useEffect(() => {
    refetch(1, 1000);
  }, []);

  const filteredSpots = spots.filter((spot) => {
    const matchSearch = spot.Name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                        spot.Address.toLowerCase().includes(searchQuery.toLowerCase());
    
    let matchFee = true;
    const fee = spot.EntryFee || spot.entry_fee || 0;
    if (feeFilter === 'free') matchFee = fee === 0;
    if (feeFilter === 'paid') matchFee = fee > 0;

    return matchSearch && matchFee;
  });

  const totalPages = Math.ceil(filteredSpots.length / itemsPerPage);
  const paginatedSpots = filteredSpots.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="min-h-screen bg-[#000000] text-white flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-[#222222] pb-8 mb-10">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-white flex items-center gap-2">
              <MapPin className="h-7 w-7 text-[#ffd700]" />
              Direktori Spot Mancing
            </h1>
            <p className="text-gray-400 text-sm mt-1.5">
              Cari kolam pemancingan berbayar dan spot liar di Malang Raya. Pantau peta koordinat, telemetri, dan lokasi memancing.
            </p>
          </div>
        </div>

        {/* Layout split: Left search/list, Right interactive map */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left search & list panel */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            {/* Filter Card */}
            <div className="bg-[#111111] border border-[#333333] rounded-lg p-5 flex flex-col sm:flex-row gap-4">
              <div className="relative w-full sm:w-2/3">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-gray-500" />
                <input
                  type="text"
                  placeholder="Cari nama spot mancing atau alamat..."
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="w-full pl-10 pr-4 py-2 bg-[#1a1a1a] border border-[#333333] focus:border-[#ffd700] rounded text-sm text-white focus:outline-none transition-colors"
                />
              </div>
              <div className="w-full sm:w-1/3">
                <select
                  value={feeFilter}
                  onChange={(e) => {
                    setFeeFilter(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="w-full px-4 py-2 bg-[#1a1a1a] border border-[#333333] focus:border-[#ffd700] rounded text-sm text-white focus:outline-none transition-colors appearance-none"
                >
                  <option value="all">Semua Biaya</option>
                  <option value="free">Gratis / Liar</option>
                  <option value="paid">Berbayar</option>
                </select>
              </div>
            </div>

            {/* Spots cards list */}
            {loading ? (
              <ListSkeleton />
            ) : error ? (
              <div className="premium-card p-12 text-center text-red-500">{error}</div>
            ) : filteredSpots.length > 0 ? (
              <>
                <div className="flex flex-col gap-4">
                  {paginatedSpots.map((spot) => (
                    <div 
                      key={spot.ID} 
                      className="premium-card p-6 flex flex-col md:flex-row gap-6 hover:border-[#ffd700]/30 transition-all duration-300 group"
                    >
                      {/* Cover image */}
                      <div className="w-full md:w-44 h-32 rounded overflow-hidden border border-[#222222] shrink-0 bg-[#222222]">
                        <img 
                          src={spot.ImageURL || 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=400'} 
                          alt={spot.Name} 
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                        />
                      </div>

                      {/* Content details */}
                      <div className="flex-1 flex flex-col justify-between">
                        <div className="flex flex-col gap-1.5">
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] text-gray-500 font-mono tracking-wider flex items-center gap-1">
                              <Navigation className="h-3 w-3 text-[#ffd700]" />
                              LAT: {spot.Latitude} / LNG: {spot.Longitude}
                            </span>
                            <span className="text-xs text-[#ffd700] font-bold flex items-center gap-0.5">
                              <Star className="h-3.5 w-3.5 fill-[#ffd700] stroke-[#ffd700]" />
                              {spot.Rating || spot.rating || 4.7}
                            </span>
                          </div>
                          <h3 className="text-lg font-bold text-white group-hover:text-[#ffd700] transition-colors">{spot.Name}</h3>
                          <p className="text-gray-400 text-xs line-clamp-2 leading-relaxed">{spot.Description || 'Kolam pemancingan yang nyaman dengan berbagai macam ikan.'}</p>
                        </div>

                        <div className="mt-4 pt-3 border-t border-[#222222] flex items-center justify-between text-xs text-gray-400">
                          <span>Tiket Masuk: <strong className="text-white">{(spot.EntryFee || spot.entry_fee) ? `Rp ${(spot.EntryFee || spot.entry_fee).toLocaleString()}` : 'Gratis / Liar'}</strong></span>
                          <Link 
                            href={`/spots/${spot.Slug}`} 
                            className="font-bold text-[#ffd700] flex items-center gap-0.5 group-hover:translate-x-1 transition-transform cursor-pointer"
                          >
                            Lihat Telemetri &rarr;
                          </Link>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                
                {/* Pagination Controls */}
                {totalPages > 1 && (
                  <div className="flex items-center justify-center gap-2 mt-6">
                    <button
                      onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                      disabled={currentPage === 1}
                      className="px-3 py-1.5 rounded bg-[#111] border border-[#333] text-sm text-white disabled:opacity-50 hover:bg-[#222] transition-colors"
                    >
                      Mundur
                    </button>
                    <span className="text-sm text-gray-400">
                      Halaman {currentPage} dari {totalPages}
                    </span>
                    <button
                      onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                      disabled={currentPage === totalPages}
                      className="px-3 py-1.5 rounded bg-[#111] border border-[#333] text-sm text-white disabled:opacity-50 hover:bg-[#222] transition-colors"
                    >
                      Maju
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="premium-card p-12 text-center flex flex-col items-center justify-center gap-4">
                <Compass className="h-10 w-10 text-gray-600 animate-pulse" />
                <div>
                  <h3 className="text-lg font-bold text-white">Spot Mancing Tidak Ditemukan</h3>
                  <p className="text-gray-500 text-sm mt-1">Coba sesuaikan filter kata kunci pencarian Anda.</p>
                </div>
              </div>
            )}
          </div>

          {/* Right interactive Leaflet map */}
          <div className="lg:col-span-5 sticky top-24">
            <div className="bg-[#111111] border border-[#333333] rounded-lg p-5 flex flex-col gap-4">
              <div className="flex justify-between items-center">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <Compass className="h-4.5 w-4.5 text-[#ffd700]" />
                  Peta Lokasi Spot Mancing
                </h3>
                <span className="text-[10px] text-emerald-500 font-bold bg-emerald-500/10 border border-emerald-500/30 px-2 py-0.5 rounded">GPS AKTIF</span>
              </div>

              <div className="relative w-full h-80">
                <SpotMap 
                  spots={filteredSpots.map((spot) => ({
                    name: spot.Name,
                    latitude: spot.Latitude,
                    longitude: spot.Longitude,
                    address: spot.Address,
                    slug: spot.Slug,
                  }))} 
                />
              </div>
              <p className="text-[10px] text-gray-500 leading-relaxed text-center font-mono">
                Peta interaktif Leaflet Malang Raya. Klik penanda (marker) emas untuk melihat informasi cepat dan akses jalan ke spot.
              </p>
            </div>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
