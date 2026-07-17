'use client';

import React, { use, useState } from 'react';
import Link from 'next/link';
import Navbar from '../../../components/shared/navbar';
import Footer from '../../../components/shared/footer';
import { useFishDetail } from '../../../hooks/useFishes';
import { useSpots } from '../../../hooks/useSpots';
import { RadialChart } from '../../../components/shared/charts';
import { ArrowLeft, Clock, MapPin, ShieldAlert, Award, Weight, Scaling } from 'lucide-react';

export default function FishDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const { fish, baits, loading, error } = useFishDetail(slug);
  const { spots } = useSpots();

  const [commentText, setCommentText] = useState('');
  const [comments, setComments] = useState<Array<{ id: string; author: string; text: string; date: string }>>([
    { id: '1', author: 'CasterMalang99', text: 'Umpan lumut sawah sangat ampuh di Pemancingan Pak Mul, strike Nila beruntun!', date: '3 jam yang lalu' },
    { id: '2', author: 'MicroAngler', text: 'Perkiraan ukuran sangat pas. Kemarin saya dapat ukuran 2.2 kg di tepian bendungan.', date: '1 hari yang lalu' },
  ]);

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

  if (error || !fish) {
    return (
      <div className="min-h-screen bg-[#000000] text-white flex flex-col justify-between">
        <Navbar />
        <div className="flex flex-col items-center justify-center p-20 gap-4">
          <ShieldAlert className="h-12 w-12 text-[#ffd700] animate-bounce" />
          <h2 className="text-2xl font-bold">Spesies Tidak Ditemukan</h2>
          <p className="text-gray-500">Ikan yang Anda cari tidak terdaftar di direktori kami.</p>
          <Link href="/fishes" className="text-sm font-semibold text-[#ffd700] hover:underline mt-4">
            &larr; Kembali ke Ensiklopedia
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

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

  // Find spots listing this fish
  const relatedSpots = spots.filter((spot) => 
    spot.Slug === 'pemancingan-pak-mul-karangploso' && (fish.Slug === 'nila-merah' || fish.Slug === 'bandeng') ||
    spot.Slug === 'bendungan-karangkates-sutami' && (fish.Slug === 'nila-merah' || fish.Slug === 'toman')
  );

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    setComments([
      ...comments,
      {
        id: Date.now().toString(),
        author: 'Angler Tamu',
        text: commentText,
        date: 'Baru saja'
      }
    ]);
    setCommentText('');
  };

  return (
    <div className="min-h-screen bg-[#000000] text-white flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Back navigation */}
        <Link href="/fishes" className="inline-flex items-center gap-1.5 text-xs text-gray-500 hover:text-[#ffd700] mb-8 transition-colors cursor-pointer">
          <ArrowLeft className="h-3.5 w-3.5" />
          Kembali ke Ensiklopedia
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Main Info Columns */}
          <div className="lg:col-span-8 flex flex-col gap-8">
            <div className="flex flex-col gap-2">
              <span className="text-xs text-[#ffd700] font-mono tracking-widest uppercase font-semibold">
                TELEMETRI SPESIES
              </span>
              <div className="flex items-center gap-3">
                {fish.icon_url || fish.iconUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={fish.icon_url || fish.iconUrl} alt="" className="h-10 w-10 rounded object-contain bg-[#222] border border-[#ffd700]/30 shrink-0" />
                ) : null}
                <h1 className="text-4xl font-extrabold text-white tracking-tight">{fish.Name}</h1>
              </div>
              <p className="text-sm text-gray-500 font-mono italic">{fish.ScientificName}</p>
            </div>

            {/* Main Image Banner */}
            <div className="w-full h-80 rounded-lg overflow-hidden border border-[#222222] relative">
              <img
                src={fish.ImageURL}
                alt={fish.Name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            </div>

            {/* Description & Detail Cards */}
            <div className="flex flex-col gap-4">
              <h3 className="text-lg font-bold text-white border-b border-[#222222] pb-2">Biologi & Habitat</h3>
              <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                {fish.Description || 'Spesies ikan memancing yang ditemukan di kawasan Malang.'}
              </p>
            </div>

            {/* Attributes Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-[#111111] border border-[#333333] p-4 rounded-lg flex flex-col gap-1.5">
                <Clock className="h-4 w-4 text-[#ffd700]" />
                <span className="text-xs text-gray-500 font-semibold uppercase">Waktu Aktif</span>
                <span className="text-sm font-bold text-white">{fish.ActivityTime || 'Pagi / Sore'}</span>
              </div>
              <div className="bg-[#111111] border border-[#333333] p-4 rounded-lg flex flex-col gap-1.5">
                <Award className="h-4 w-4 text-[#ffd700]" />
                <span className="text-xs text-gray-500 font-semibold uppercase">Kesulitan</span>
                <span className="text-sm font-bold text-white">{getDifficultyIndo(fish.Difficulty || 'Easy')}</span>
              </div>
              <div className="bg-[#111111] border border-[#333333] p-4 rounded-lg flex flex-col gap-1.5">
                <Weight className="h-4 w-4 text-[#ffd700]" />
                <span className="text-xs text-gray-500 font-semibold uppercase">Berat Rata-rata</span>
                <span className="text-sm font-bold text-white">{fish.Weight || '0.5 - 3 kg'}</span>
              </div>
              <div className="bg-[#111111] border border-[#333333] p-4 rounded-lg flex flex-col gap-1.5">
                <Scaling className="h-4 w-4 text-[#ffd700]" />
                <span className="text-xs text-gray-500 font-semibold uppercase">Ukuran</span>
                <span className="text-sm font-bold text-white">{fish.Size || '20 - 50 cm'}</span>
              </div>
            </div>

            {/* Comment polymorph section */}
            <div className="mt-8 flex flex-col gap-6">
              <h3 className="text-lg font-bold text-white border-b border-[#222222] pb-2">Diskusi & Komentar</h3>
              
              <form onSubmit={handleCommentSubmit} className="flex flex-col gap-3">
                <textarea
                  rows={3}
                  placeholder="Bagikan hasil tangkapan, ulasan lokasi, atau resep umpan Anda..."
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  className="w-full bg-[#111111] border border-[#333333] rounded p-3 text-sm focus:outline-none focus:border-[#ffd700] text-white"
                />
                <button type="submit" className="self-end px-4 py-2 bg-gradient-to-r from-[#ffd700] to-[#c9a84c] text-black font-bold text-xs rounded hover:brightness-105 active:scale-95 transition-all cursor-pointer">
                  Kirim Komentar
                </button>
              </form>

              <div className="space-y-4 mt-2">
                {comments.map((comment) => (
                  <div key={comment.id} className="bg-[#111111] border border-[#333333] p-4 rounded-lg flex flex-col gap-1">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-semibold text-white">{comment.author}</span>
                      <span className="text-gray-500 font-mono">{comment.date}</span>
                    </div>
                    <p className="text-sm text-gray-300 mt-1">{comment.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Columns: Charts & Relational Maps */}
          <div className="lg:col-span-4 flex flex-col gap-8">
            {/* Custom SVG Radial Metrics */}
            <div className="flex flex-col gap-4">
              <h3 className="text-xs text-gray-500 uppercase font-bold tracking-wider">Metrik</h3>
              <RadialChart value={85} label="Kerapatan Populasi" subtitle="POPULASI" />
            </div>

            {/* Recommended Bait Affinity */}
            <div className="flex flex-col gap-4">
              <h3 className="text-xs text-gray-500 uppercase font-bold tracking-wider">Umpan Paling Ampuh</h3>
              <div className="space-y-3">
                {baits.length > 0 ? (
                  baits.map((bait: any) => (
                    <Link 
                      key={bait.ID} 
                      href={`/baits/${bait.Slug}`} 
                      className="flex items-center gap-3 bg-[#111111] border border-[#333333] hover:border-[#ffd700]/30 rounded-lg p-3 transition-colors cursor-pointer group"
                    >
                      <div className="h-10 w-10 rounded overflow-hidden">
                        <img src={bait.iconUrl || bait.icon_url || bait.ImageURL || bait.image_url || 'https://images.unsplash.com/photo-1605647540924-852290f6b0d5?auto=format&fit=crop&q=80&w=400'} alt={bait.Name} className="h-full w-full object-contain bg-[#222]" />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-white group-hover:text-[#ffd700] transition-colors">{bait.Name}</h4>
                        <span className="text-[10px] text-[#ffd700] uppercase font-semibold">Umpan {bait.Type === 'Live' ? 'Alami' : 'Buatan'}</span>
                      </div>
                    </Link>
                  ))
                ) : (
                  <span className="text-xs text-gray-500 italic">Belum ada data keampuhan umpan.</span>
                )}
              </div>
            </div>

            {/* Related Spots Availability */}
            <div className="flex flex-col gap-4">
              <h3 className="text-xs text-gray-500 uppercase font-bold tracking-wider">Spot Mancing Terkait</h3>
              <div className="space-y-3">
                {relatedSpots.length > 0 ? (
                  relatedSpots.map((spot) => (
                    <Link 
                      key={spot.ID} 
                      href={`/spots/${spot.Slug}`} 
                      className="flex flex-col gap-2 bg-[#111111] border border-[#333333] hover:border-[#ffd700]/30 rounded-lg p-4 transition-colors cursor-pointer group"
                    >
                      <div className="flex justify-between items-start">
                        <h4 className="text-xs font-bold text-white group-hover:text-[#ffd700] transition-colors">{spot.Name}</h4>
                        <span className="text-[10px] text-gray-500 shrink-0 font-mono flex items-center gap-0.5">
                          <MapPin className="h-3 w-3 text-[#ffd700]" />
                          Buka Peta
                        </span>
                      </div>
                    </Link>
                  ))
                ) : (
                  <span className="text-xs text-gray-500 italic">Belum ada spot terdaftar untuk spesies ini.</span>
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
