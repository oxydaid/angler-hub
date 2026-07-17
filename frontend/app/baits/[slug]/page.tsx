'use client';

import React, { use } from 'react';
import Link from 'next/link';
import Navbar from '../../../components/shared/navbar';
import Footer from '../../../components/shared/footer';
import { useBaitDetail } from '../../../hooks/useBaits';
import { useFishes } from '../../../hooks/useFishes';
import { useSpots } from '../../../hooks/useSpots';
import { Flame, ArrowLeft, ShieldAlert, Clipboard } from 'lucide-react';

export default function BaitDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const { bait, loading, error } = useBaitDetail(slug);
  const { fishes } = useFishes();
  const { spots } = useSpots();

  if (loading) {
    return (
      <div className="min-h-screen bg-[#000000] text-white flex flex-col justify-between">
        <Navbar />
        <div className="flex-1 flex items-center justify-center p-20">
          <div className="h-12 w-12 rounded-full border-t-2 border-[#ffd700] animate-spin" />
        </div>
        <Footer />
      </div>
    );
  }

  if (error || !bait) {
    return (
      <div className="min-h-screen bg-[#000000] text-white flex flex-col justify-between">
        <Navbar />
        <div className="flex flex-col items-center justify-center p-20 gap-4">
          <ShieldAlert className="h-12 w-12 text-[#ffd700] animate-bounce" />
          <h2 className="text-2xl font-bold">Umpan Tidak Ditemukan</h2>
          <p className="text-gray-500">Data umpan memancing yang Anda cari tidak tersedia.</p>
          <Link href="/baits" className="text-sm font-semibold text-[#ffd700] hover:underline mt-4">
            &larr; Kembali ke Panduan Umpan
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const getBaitTypeIndo = (type: string) => {
    switch (type) {
      case 'Live': return 'Umpan Alami';
      case 'Artificial': return 'Umpan Lure / Buatan';
      case 'Groundbait': return 'Umpan Racikan';
      default: return type;
    }
  };

  // Find fishes linked to this bait
  const relatedFishes = fishes.filter((f) => 
    bait.Slug === 'lumut-sawah' ? f.Slug === 'nila-merah' || f.Slug === 'bandeng' :
    bait.Slug === 'cacing-tanah' ? f.Slug === 'nila-merah' :
    f.Slug === 'toman' || f.Slug === 'kakap-putih'
  );

  // Find spots where this bait is highly effective
  const effectiveSpots = spots.filter((spot) => 
    spot.Slug === 'pemancingan-pak-mul-karangploso' && (bait.Slug === 'lumut-sawah' || bait.Slug === 'cacing-tanah') ||
    spot.Slug === 'bendungan-karangkates-sutami' && (bait.Slug === 'minnow-lure' || bait.Slug === 'cacing-tanah')
  );

  return (
    <div className="min-h-screen bg-[#000000] text-white flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Back link */}
        <Link href="/baits" className="inline-flex items-center gap-1.5 text-xs text-gray-500 hover:text-[#ffd700] mb-8 transition-colors cursor-pointer">
          <ArrowLeft className="h-3.5 w-3.5" />
          Kembali ke Panduan Umpan
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Main Content */}
          <div className="lg:col-span-8 flex flex-col gap-8">
            <div className="flex flex-col gap-2">
              <span className="text-xs text-[#ffd700] font-mono tracking-widest uppercase font-semibold">
                SPESIFIKASI & METRIK UMPAN
              </span>
              <div className="flex items-center gap-3">
                {bait.icon_url || bait.iconUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={bait.icon_url || bait.iconUrl} alt="" className="h-10 w-10 rounded object-contain bg-[#222] border border-[#ffd700]/30 shrink-0" />
                ) : null}
                <h1 className="text-4xl font-extrabold text-white tracking-tight">{bait.Name}</h1>
              </div>
              <span className="text-xs self-start bg-[#ffd700]/10 border border-[#ffd700]/30 rounded px-2.5 py-0.5 text-[#ffd700] uppercase font-bold tracking-wider mt-1">
                Kategori {getBaitTypeIndo(bait.Type)}
              </span>
            </div>

            {/* Banner Image */}
            <div className="w-full h-80 rounded-lg overflow-hidden border border-[#222222]">
              <img
                src={bait.ImageURL}
                alt={bait.Name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Description */}
            <div className="flex flex-col gap-4">
              <h3 className="text-lg font-bold text-white border-b border-[#222222] pb-2">Deskripsi</h3>
              <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                {bait.Description || 'Umpan memancing yang terbukti meningkatkan potensi sambaran di kolam atau alam liar.'}
              </p>
            </div>

            {/* Rigging & Usage instructions */}
            <div className="bg-[#111111] border border-[#333333] rounded-lg p-6 flex flex-col gap-4">
              <div className="flex items-center gap-2 text-[#ffd700]">
                <Clipboard className="h-5 w-5" />
                <h3 className="text-base font-bold text-white">Panduan Pemasangan & Aplikasi Kail</h3>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                {bait.UsageMethod || 'Lilitkan atau tusuk umpan pada mata kail secara perlahan. Jaga kesegaran jika menggunakan umpan alami.'}
              </p>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="lg:col-span-4 flex flex-col gap-8">
            {/* Target Fish Species */}
            <div className="flex flex-col gap-4">
              <h3 className="text-xs text-gray-500 uppercase font-bold tracking-wider">Target Spesies Ikan</h3>
              <div className="space-y-3">
                {relatedFishes.map((fish) => (
                  <Link 
                    key={fish.ID} 
                    href={`/fishes/${fish.Slug}`}
                    className="flex items-center gap-3 bg-[#111111] border border-[#333333] hover:border-[#ffd700]/30 rounded-lg p-3 transition-colors cursor-pointer group"
                  >
                    <div className="h-10 w-10 rounded overflow-hidden">
                      <img src={fish.iconUrl || fish.icon_url || fish.ImageURL || fish.image_url} alt={fish.Name} className="h-full w-full object-contain bg-[#222]" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white group-hover:text-[#ffd700] transition-colors">{fish.Name}</h4>
                      <span className="text-[10px] text-gray-500 font-mono italic">{fish.ScientificName}</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Effective Spots */}
            <div className="flex flex-col gap-4">
              <h3 className="text-xs text-gray-500 uppercase font-bold tracking-wider">Spot Mancing Efektif</h3>
              <div className="space-y-3">
                {effectiveSpots.length > 0 ? (
                  effectiveSpots.map((spot) => (
                    <Link 
                      key={spot.ID} 
                      href={`/spots/${spot.Slug}`}
                      className="flex flex-col gap-2 bg-[#111111] border border-[#333333] hover:border-[#ffd700]/30 rounded-lg p-4 transition-colors cursor-pointer group"
                    >
                      <h4 className="text-xs font-bold text-white group-hover:text-[#ffd700] transition-colors">{spot.Name}</h4>
                      <p className="text-[10px] text-gray-500 leading-relaxed border-t border-[#222222] pt-1.5 mt-1">
                        Sangat direkomendasikan untuk spot pemancingan ini.
                      </p>
                    </Link>
                  ))
                ) : (
                  <span className="text-xs text-gray-500 italic">Belum ada spot yang terdaftar dengan umpan ini.</span>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
