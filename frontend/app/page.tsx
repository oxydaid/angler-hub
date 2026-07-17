'use client';

import React from 'react';
import Link from 'next/link';
import Navbar from '../components/shared/navbar';
import Footer from '../components/shared/footer';
import { AreaChartMockup } from '../components/shared/charts';
import { useSpots } from '../hooks/useSpots';
import { useFishes } from '../hooks/useFishes';
import { 
  Anchor, 
  MapPin, 
  Compass, 
  Flame, 
  ShieldCheck, 
  Sparkles, 
  ChevronRight, 
  Check, 
  Star,
  Award
} from 'lucide-react';

export default function Home() {
  const { spots, loading: loadingSpots } = useSpots();
  const { fishes, loading: loadingFishes } = useFishes();

  // Get first 2 spots and fishes for showcase
  const activeSpots = spots.slice(0, 2);
  const activeFishes = fishes.slice(0, 3);

  return (
    <div className="min-h-screen bg-[#000000] text-white flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 lg:py-32 px-4 sm:px-6 lg:px-8 border-b border-[#222222]">
        {/* Latar belakang gradasi halus */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-b from-[#ffd700]/5 to-transparent blur-3xl pointer-events-none" />

        <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Konten Kiri Hero */}
          <div className="lg:col-span-7 flex flex-col gap-6 text-center lg:text-left">
            <div className="inline-flex self-center lg:self-start items-center gap-2 rounded-full border border-[#ffd700]/30 bg-[#1a1a1a] px-3.5 py-1 text-xs font-semibold text-[#ffd700] shadow-[0_0_15px_rgba(255,215,0,0.1)]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>DIREKTORI MEMANCING PREMIUM</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight text-white">
              Temukan Spot Mancing <br />
              <span className="gold-gradient-text">Elite di Malang Raya</span>
            </h1>
            <p className="max-w-2xl mx-auto lg:mx-0 text-base sm:text-lg text-gray-400 leading-relaxed">
              Jelajahi ensiklopedia spesies ikan terlengkap. Akses koordinat GPS presisi, telemetri biologis, skor efektivitas umpan, dan gabung komunitas pemancing dalam satu ekosistem premium.
            </p>
            
            {/* Tombol Aksi */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mt-4">
              <Link 
                href="/spots" 
                className="flex h-12 items-center justify-center gap-2 rounded-md bg-gradient-to-r from-[#ffd700] to-[#c9a84c] px-6 text-sm font-bold text-black hover:brightness-105 transition-all duration-300 cursor-pointer shadow-[0_0_15px_rgba(255,215,0,0.25)]"
              >
                <Compass className="h-4 w-4" />
                Jelajahi Peta Spot
              </Link>
              <Link 
                href="/register" 
                className="flex h-12 items-center justify-center gap-2 rounded-md border border-[#333333] hover:border-[#ffd700] bg-[#111111]/70 hover:bg-[#1a1a1a] px-6 text-sm font-semibold text-white transition-all duration-300 cursor-pointer"
              >
                Gabung Kontributor
                <ChevronRight className="h-4 w-4 text-[#ffd700]" />
              </Link>
            </div>

            {/* Statistik */}
            <div className="grid grid-cols-3 gap-4 border-t border-[#222222] pt-8 mt-4 max-w-md mx-auto lg:mx-0">
              <div className="text-center lg:text-left">
                <span className="block text-2xl font-bold text-white tracking-tight animate-counter">120+</span>
                <span className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Spot Aktif</span>
              </div>
              <div className="text-center lg:text-left">
                <span className="block text-2xl font-bold text-white tracking-tight animate-counter">5.2K+</span>
                <span className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Pemancing</span>
              </div>
              <div className="text-center lg:text-left">
                <span className="block text-2xl font-bold text-white tracking-tight animate-counter">35+</span>
                <span className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Spesies Ikan</span>
              </div>
            </div>
          </div>

          {/* Animasi Radar Khas FinTech */}
          <div className="lg:col-span-5 flex justify-center items-center">
            <div className="relative w-80 h-80 sm:w-96 sm:h-96 rounded-full border border-[#ffd700]/10 flex items-center justify-center shadow-[0_0_50px_rgba(0,0,0,0.8)] bg-[#0c0c0c] overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-transparent to-[#ffd700]/10 rounded-full animate-spin duration-[6s] linear" />
              <div className="absolute w-72 h-72 rounded-full border border-[#333333] border-dashed" />
              
              <div className="absolute w-52 h-52 rounded-full border border-[#ffd700]/20 flex items-center justify-center">
                <div className="absolute w-48 h-48 rounded-full border border-[#222222]" />
              </div>

              <div className="absolute w-24 h-24 rounded-full bg-[#111111] border border-[#ffd700]/30 flex flex-col items-center justify-center shadow-[0_0_20px_rgba(255,215,0,0.15)]">
                <Anchor className="h-7 w-7 text-[#ffd700] animate-pulse" />
                <span className="text-[10px] text-gray-400 font-bold uppercase mt-1">RADAR ON</span>
              </div>

              <div className="absolute top-1/4 left-1/3 flex flex-col items-center gap-1">
                <div className="h-3.5 w-3.5 rounded-full bg-[#ffd700] animate-ping absolute" />
                <div className="h-3.5 w-3.5 rounded-full bg-[#ffd700] border border-black relative z-10" />
                <span className="text-[9px] bg-[#1a1a1a]/90 border border-[#333333] px-1.5 py-0.5 rounded text-white font-mono">Spot_Karangkates</span>
              </div>

              <div className="absolute bottom-1/4 right-1/4 flex flex-col items-center gap-1">
                <div className="h-3.5 w-3.5 rounded-full bg-[#c9a84c] animate-ping absolute" />
                <div className="h-3.5 w-3.5 rounded-full bg-[#c9a84c] border border-black relative z-10" />
                <span className="text-[9px] bg-[#1a1a1a]/90 border border-[#333333] px-1.5 py-0.5 rounded text-white font-mono">Spot_Pujon</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Live Showcase: Spot & Fishes dari Backend */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-b border-[#222222]">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">Data Live Ekosistem</h2>
              <p className="text-gray-400 text-xs sm:text-sm mt-1">Informasi aktual yang disinkronkan langsung dari server basis data pusat.</p>
            </div>
            <Link href="/spots" className="text-xs font-semibold text-[#ffd700] hover:underline flex items-center gap-1">
              Lihat Semua Spot <ChevronRight className="h-3 w-3" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {loadingSpots ? (
              <div className="h-44 w-full bg-[#111111] border border-[#333333] rounded animate-pulse" />
            ) : (
              activeSpots.map((spot) => (
                <Link 
                  key={spot.ID} 
                  href={`/spots/${spot.Slug}`} 
                  className="premium-card p-6 flex flex-col sm:flex-row gap-6 hover:border-[#ffd700]/30 transition-all duration-300 group cursor-pointer"
                >
                  <div className="w-full sm:w-36 h-28 bg-[#222222] rounded overflow-hidden shrink-0 border border-[#333333]">
                    <img src={spot.ImageURL || 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=400'} alt={spot.Name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-base font-bold text-white group-hover:text-[#ffd700] transition-colors">{spot.Name}</h3>
                      <p className="text-gray-400 text-xs line-clamp-2 mt-1 leading-relaxed">{spot.Address}</p>
                    </div>
                    <span className="text-[10px] text-gray-500 font-mono mt-3 block">LAT: {spot.Latitude} / LNG: {spot.Longitude}</span>
                  </div>
                </Link>
              ))
            )}
          </div>

          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">Ensiklopedia Biologi</h2>
              <p className="text-gray-400 text-xs sm:text-sm mt-1">Klasifikasi data spesies ikan yang ada di perairan Malang.</p>
            </div>
            <Link href="/fishes" className="text-xs font-semibold text-[#ffd700] hover:underline flex items-center gap-1">
              Lihat Semua Spesies <ChevronRight className="h-3 w-3" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {loadingFishes ? (
              <div className="h-44 w-full bg-[#111111] border border-[#333333] rounded animate-pulse" />
            ) : (
              activeFishes.map((fish) => (
                <Link 
                  key={fish.ID}
                  href={`/fishes/${fish.Slug}`}
                  className="premium-card p-5 flex flex-col justify-between hover:border-[#ffd700]/30 transition-all duration-300 group cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <div className="h-12 w-12 bg-[#222222] rounded overflow-hidden border border-[#333333]">
                      <img src={fish.ImageURL} alt={fish.Name} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <h3 className="text-xs font-bold text-white group-hover:text-[#ffd700] transition-colors">{fish.Name}</h3>
                      <span className="text-[10px] text-gray-500 italic block mt-0.5">{fish.ScientificName}</span>
                    </div>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#222222] flex justify-between items-center text-[10px]">
                    <span className="bg-[#1a1a1a] border border-[#333333] px-2 py-0.5 rounded text-gray-300">{fish.WaterType}</span>
                    <span className="text-[#ffd700] font-bold">Lihat Detail &rarr;</span>
                  </div>
                </Link>
              ))
            )}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-b border-[#222222] bg-[#080808]">
        <div className="mx-auto max-w-7xl">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-white mb-4">
              Didesain Untuk Keakuratan Informasi
            </h2>
            <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
              Kami menyelaraskan penanda lokasi, parameter biologi, dan data efektivitas umpan untuk memberikan panduan mancing terlengkap.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-8 premium-card p-8 flex flex-col justify-between hover:border-[#ffd700]/40 transition-colors duration-300">
              <div className="flex flex-col gap-4">
                <div className="h-10 w-10 bg-[#ffd700]/10 border border-[#ffd700]/30 rounded-md flex items-center justify-center text-[#ffd700]">
                  <Compass className="h-5 w-5" />
                </div>
                <h3 className="text-xl font-bold text-white">Sistem Pencatatan Spot Lanjutan</h3>
                <p className="text-gray-400 text-sm leading-relaxed max-w-2xl">
                  Cari spot memancing berdasarkan jenis air, koordinat GPS, dan kisaran harga tiket masuk. Halaman detail menyajikan data statistik populasi ikan dominan serta umpan paling efektif di kolam tersebut.
                </p>
              </div>
              <div className="mt-8 pt-6 border-t border-[#222222] flex justify-between items-center">
                <span className="text-xs text-gray-500 uppercase tracking-widest font-mono">MODUL GEOSPASIAL</span>
                <Link href="/spots" className="text-xs font-semibold text-[#ffd700] hover:underline flex items-center gap-1 cursor-pointer">
                  Buka Peta Spot Mancing <ChevronRight className="h-3 w-3" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-4 premium-card p-8 flex flex-col justify-between hover:border-[#ffd700]/40 transition-colors duration-300">
              <div className="flex flex-col gap-4">
                <div className="h-10 w-10 bg-[#ffd700]/10 border border-[#ffd700]/30 rounded-md flex items-center justify-center text-[#ffd700]">
                  <Flame className="h-5 w-5" />
                </div>
                <h3 className="text-xl font-bold text-white">Efektivitas Umpan</h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Ketahui jenis umpan (alami/buatan) yang paling efektif menyerang spesies tertentu. Data dinilai berdasarkan laporan empiris pemancing di lapangan.
                </p>
              </div>
              <div className="mt-8 pt-6 border-t border-[#222222] flex justify-between items-center">
                <span className="text-xs text-gray-500 uppercase tracking-widest font-mono">PANDUAN UMPAN</span>
                <Link href="/baits" className="text-xs font-semibold text-[#ffd700] hover:underline flex items-center gap-1 cursor-pointer">
                  Lihat Jenis Umpan <ChevronRight className="h-3 w-3" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Metrics / Security Section with Chart */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-b border-[#222222]">
        <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <AreaChartMockup title="Pertumbuhan Pengguna Aktif Bulanan" />
          </div>
          
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="inline-flex self-start items-center gap-2 rounded-full border border-[#ffd700]/30 bg-[#1a1a1a] px-3.5 py-1 text-xs font-semibold text-[#ffd700]">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>KUALITAS DATA TERJAMIN</span>
            </div>
            <h2 className="text-3xl font-bold text-white tracking-tight">
              Data Terverifikasi & Kontrol Kualitas
            </h2>
            <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
              Setiap koordinat spot memancing dan data biologi ikan yang dikirim oleh komunitas akan melewati proses review moderator sebelum dipublikasikan demi menghindari data palsu.
            </p>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-gray-300">
                <Check className="h-5 w-5 text-[#ffd700] shrink-0 mt-0.5" />
                <span>Validasi lokasi geografis spot berbasis peta satelit.</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-gray-300">
                <Check className="h-5 w-5 text-[#ffd700] shrink-0 mt-0.5" />
                <span>Pencatatan riwayat audit untuk setiap aksi perubahan data.</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-gray-300">
                <Check className="h-5 w-5 text-[#ffd700] shrink-0 mt-0.5" />
                <span>Moderasi berlapis terhadap ulasan dan komentar spam.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Pricing / Membership Plans */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-b border-[#222222] bg-[#080808]">
        <div className="mx-auto max-w-7xl">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-white mb-4">
              Tingkatan Akun AnglerHub
            </h2>
            <p className="text-gray-400 text-sm">
              Buat akun secara gratis untuk berkontribusi data spot baru dan kumpulkan reputasi points.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch max-w-5xl mx-auto">
            {/* Mode Tamu */}
            <div className="premium-card p-8 flex flex-col justify-between hover:border-gray-500/30 transition-colors duration-200">
              <div>
                <h3 className="text-gray-400 font-semibold text-lg">Mode Tamu</h3>
                <p className="text-xs text-gray-500 mt-1">Membaca informasi dasar tanpa pendaftaran.</p>
                <div className="mt-6 flex items-baseline">
                  <span className="text-4xl font-extrabold text-white">Gratis</span>
                  <span className="text-gray-500 text-sm ml-2">/ tanpa akun</span>
                </div>
                <ul className="mt-8 space-y-4 text-sm text-gray-400">
                  <li className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 text-[#ffd700]" />
                    Baca Ensiklopedia Ikan
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 text-[#ffd700]" />
                    Melihat Direktori Spot Mancing
                  </li>
                  <li className="flex items-center gap-2.5 text-gray-600 line-through">
                    Kirim ulasan / komentar
                  </li>
                </ul>
              </div>
              <Link href="/spots" className="mt-8 block w-full py-2.5 rounded text-center text-xs font-semibold border border-[#333333] hover:border-[#ffd700] text-white transition-all duration-200 cursor-pointer">
                Mulai Jelajah
              </Link>
            </div>

            {/* Member Terdaftar (Highlight) */}
            <div className="premium-card p-8 flex flex-col justify-between border-[#ffd700] relative shadow-[0_0_25px_rgba(255,215,0,0.15)] bg-[#0d0d0d]">
              <div className="absolute top-0 right-6 -translate-y-1/2 bg-gradient-to-r from-[#ffd700] to-[#c9a84c] text-black text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                DIREKOMENDASIKAN
              </div>
              <div>
                <h3 className="text-[#ffd700] font-bold text-lg flex items-center gap-1.5">
                  Anggota Terdaftar
                </h3>
                <p className="text-xs text-gray-400 mt-1">Gabung komunitas pemancing aktif.</p>
                <div className="mt-6 flex items-baseline">
                  <span className="text-4xl font-extrabold text-white">Gratis</span>
                  <span className="text-gray-500 text-sm ml-2">/ verifikasi email</span>
                </div>
                <ul className="mt-8 space-y-4 text-sm text-gray-300">
                  <li className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 text-[#ffd700]" />
                    Review spot & umpan
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 text-[#ffd700]" />
                    Kirim usulan spot memancing baru
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 text-[#ffd700]" />
                    Dapatkan poin kontributor & badges
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 text-[#ffd700]" />
                    Simpan spot & ikan favorit
                  </li>
                </ul>
              </div>
              <Link href="/register" className="mt-8 block w-full py-2.5 rounded text-center text-xs font-bold bg-gradient-to-r from-[#ffd700] to-[#c9a84c] text-black shadow-[0_0_12px_rgba(255,215,0,0.2)] hover:brightness-105 transition-all duration-200 cursor-pointer">
                Buat Akun
              </Link>
            </div>

            {/* Pemancing Pro */}
            <div className="premium-card p-8 flex flex-col justify-between hover:border-gray-500/30 transition-colors duration-200">
              <div>
                <h3 className="text-gray-400 font-semibold text-lg">Angler Pro</h3>
                <p className="text-xs text-gray-500 mt-1">Akses telemetri pasang surut air detail.</p>
                <div className="mt-6 flex items-baseline">
                  <span className="text-4xl font-extrabold text-white">Rp 50K</span>
                  <span className="text-gray-500 text-sm ml-2">/ bulan</span>
                </div>
                <ul className="mt-8 space-y-4 text-sm text-gray-400">
                  <li className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 text-[#ffd700]" />
                    Semua keuntungan Anggota Terdaftar
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 text-[#ffd700]" />
                    Telemetri pasang air laut & cuaca detail
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 text-[#ffd700]" />
                    Diskon tiket event kemitraan
                  </li>
                </ul>
              </div>
              <button disabled className="mt-8 block w-full py-2.5 rounded text-center text-xs font-semibold bg-[#222222] text-gray-500 cursor-not-allowed">
                Segera Hadir
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl rounded-2xl bg-gradient-to-r from-[#ffd700] to-[#c9a84c] p-8 sm:p-12 md:p-16 relative overflow-hidden shadow-[0_0_40px_rgba(255,215,0,0.15)] flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="absolute top-0 right-0 w-80 h-80 bg-white/5 rounded-full blur-2xl pointer-events-none -translate-y-12 translate-x-12" />
          
          <div className="flex flex-col gap-4 text-center md:text-left">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-black tracking-tight leading-tight">
              Siap Bergabung dengan <br className="hidden sm:inline" />
              Komunitas Mancing Malang?
            </h2>
            <p className="text-black/80 text-sm max-w-md">
              Daftarkan diri Anda hari ini. Nikmati kemudahan bertukar informasi dan telemetri lokasi memancing secara gratis.
            </p>
          </div>

          <div className="shrink-0 flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            <Link 
              href="/register" 
              className="flex h-12 items-center justify-center rounded-md bg-black px-6 text-sm font-bold text-white hover:bg-[#111111] transition-all duration-200 cursor-pointer text-center"
            >
              Daftar Sekarang
            </Link>
            <Link 
              href="/login" 
              className="flex h-12 items-center justify-center rounded-md border border-black/20 hover:border-black bg-transparent px-6 text-sm font-bold text-black transition-all duration-200 cursor-pointer text-center"
            >
              Masuk
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
